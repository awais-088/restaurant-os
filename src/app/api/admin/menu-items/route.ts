import { NextResponse } from "next/server";
import mongoose from "mongoose";

import { requireAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import MenuItem from "@/models/MenuItem";
import MenuCategory from "@/models/MenuCategory";

function createSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function validateVariations(value: unknown) {
  if (value === undefined) {
    return {
      valid: true,
      variations: [] as {
        name: string;
        price: number;
        sortOrder: number;
      }[],
    };
  }

  if (!Array.isArray(value)) {
    return { valid: false, message: "Invalid variations." };
  }

  const names = new Set<string>();

  const variations = [];

  for (let index = 0; index < value.length; index++) {
    const variation = value[index];

    const name =
      typeof variation?.name === "string" ? variation.name.trim() : "";

    const price = Number(variation?.price);

    if (!name || !Number.isFinite(price) || price < 0) {
      return {
        valid: false,
        message: `Please enter a valid name and price for variation ${index + 1}.`,
      };
    }

    const normalizedName = name.toLowerCase();

    if (names.has(normalizedName)) {
      return {
        valid: false,
        message: `Duplicate variation name: ${name}.`,
      };
    }

    names.add(normalizedName);

    variations.push({
      name,
      price,
      sortOrder: index + 1,
    });
  }

  return { valid: true, variations };
}

export async function GET() {
  try {
    await requireAdmin();
    await connectDB();

    const items = await MenuItem.find()
      .populate("category", "name slug")
      .sort({ sortOrder: 1, createdAt: -1 })
      .lean();

    return NextResponse.json({
      success: true,
      data: items,
    });
  } catch (error) {
    console.error("Admin menu items GET error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to fetch menu items." },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  try {
    await requireAdmin();
    await connectDB();

    const body = await request.json();

    const {
      name,
      categoryId,
      price,
      description,
      image,
      isAvailable,
      isFeatured,
      variations: rawVariations,
    } = body;

    if (
      typeof name !== "string" ||
      !name.trim() ||
      !categoryId ||
      price === undefined
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Name, category and price are required.",
        },
        { status: 400 },
      );
    }

    if (!mongoose.Types.ObjectId.isValid(categoryId)) {
      return NextResponse.json(
        { success: false, message: "Invalid category." },
        { status: 400 },
      );
    }

    const numericPrice = Number(price);

    if (!Number.isFinite(numericPrice) || numericPrice < 0) {
      return NextResponse.json(
        { success: false, message: "Please enter a valid base price." },
        { status: 400 },
      );
    }

    const validation = validateVariations(rawVariations);

    if (!validation.valid) {
      return NextResponse.json(
        { success: false, message: validation.message },
        { status: 400 },
      );
    }

    const category = await MenuCategory.findById(categoryId);

    if (!category) {
      return NextResponse.json(
        { success: false, message: "Selected category was not found." },
        { status: 404 },
      );
    }

    const slug = createSlug(name);

    if (!slug) {
      return NextResponse.json(
        { success: false, message: "Please provide a valid item name." },
        { status: 400 },
      );
    }

    const existingItem = await MenuItem.findOne({ slug });

    if (existingItem) {
      return NextResponse.json(
        {
          success: false,
          message: "A menu item with this name already exists.",
        },
        { status: 409 },
      );
    }

    const lastItem = await MenuItem.findOne()
      .sort({ sortOrder: -1 })
      .select("sortOrder")
      .lean();

    const sortOrder = lastItem ? lastItem.sortOrder + 1 : 1;

    const item = await MenuItem.create({
      name: name.trim(),
      slug,
      category: category._id,
      description: typeof description === "string" ? description.trim() : "",
      price: numericPrice,
      variations: validation.variations,
      image: typeof image === "string" ? image.trim() : "",
      isAvailable: isAvailable !== false,
      isFeatured: isFeatured === true,
      sortOrder,
    });

    const populatedItem = await MenuItem.findById(item._id)
      .populate("category", "name slug")
      .lean();

    return NextResponse.json(
      {
        success: true,
        message: "Menu item created successfully.",
        data: populatedItem,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Admin menu items POST error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to create menu item." },
      { status: 500 },
    );
  }
}
