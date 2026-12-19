"use client";

import { useEffect, useState } from "react";

import { useLocalStorageState } from "@/hooks/useLocalStorageState";

import MenuGrid from "./MenuGrid";
import OrderCart from "./OrderCart";

import type {
  CartItem,
  MenuCategory,
  MenuItem,
  MenuVariation,
} from "@/types/content";

type MenuExperienceProps = {
  whatsapp?: string;
};

type MenuApiCategory = {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  sortOrder: number;
  isActive: boolean;
};

type MenuApiVariation = {
  name: string;
  price: number;
  sortOrder?: number;
};

type MenuApiItem = {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  price: number;
  variations?: MenuApiVariation[];
  image?: string;
  isAvailable: boolean;
  isFeatured: boolean;
  sortOrder: number;
  category: {
    _id: string;
    name: string;
    slug: string;
  };
};

type MenuApiResponse = {
  success: boolean;
  data?: {
    categories: MenuApiCategory[];
    items: MenuApiItem[];
  };
  message?: string;
};

function getCartKey(itemId: string, variation?: MenuVariation) {
  if (!variation) return itemId;

  return `${itemId}::${variation.name.trim().toLowerCase()}`;
}

export default function MenuExperience({ whatsapp }: MenuExperienceProps) {
  const [categories, setCategories] = useState<MenuCategory[]>([]);
  const [items, setItems] = useState<MenuItem[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [cart, setCart] = useLocalStorageState<CartItem[]>(
    "musa-shopping-cart-v1",
    [],
  );

  useEffect(() => {
    let cancelled = false;

    async function loadMenu() {
      try {
        const response = await fetch("/api/menu", {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Failed to fetch menu.");
        }

        const result: MenuApiResponse = await response.json();

        if (!result.success || !result.data) {
          throw new Error(result.message || "Failed to fetch menu.");
        }

        const mappedCategories: MenuCategory[] = result.data.categories.map(
          (category) => ({
            id: category._id,
            name: category.name,
            slug: category.slug,
            description: category.description,
            order: category.sortOrder,
          }),
        );

        const mappedItems: MenuItem[] = result.data.items
          .filter((item) => item.category?._id)
          .map((item) => ({
            id: item._id,
            categoryId: item.category._id,
            name: item.name,
            description: item.description,
            price: item.price,
            variations: (item.variations || []).map((variation) => ({
              name: variation.name,
              price: variation.price,
              sortOrder: variation.sortOrder ?? 0,
            })),
            image: item.image,
            featured: item.isFeatured,
            available: item.isAvailable,
          }));

        if (!cancelled) {
          setCategories(mappedCategories);
          setItems(mappedItems);
        }
      } catch (error) {
        console.error("Menu loading error:", error);

        if (!cancelled) {
          setError(
            error instanceof Error ? error.message : "Unable to load menu.",
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadMenu();

    return () => {
      cancelled = true;
    };
  }, []);

  // Add a dish and its selected variation to the cart.
  const addToCart = (item: MenuItem, variation?: MenuVariation) => {
    const cartKey = getCartKey(item.id, variation);

    const selectedItem: CartItem = {
      ...item,
      price: variation?.price ?? item.price,
      quantity: 1,
      cartKey,
      selectedVariation: variation,
    };

    setCart((current) => {
      const existing = current.find(
        (cartItem) => (cartItem.cartKey || cartItem.id) === cartKey,
      );

      if (existing) {
        return current.map((cartItem) =>
          (cartItem.cartKey || cartItem.id) === cartKey
            ? {
                ...cartItem,
                quantity: cartItem.quantity + 1,
              }
            : cartItem,
        );
      }

      return [...current, selectedItem];
    });
  };

  // Increase quantity by cart line key.
  const increaseQuantity = (cartKey: string) => {
    setCart((current) =>
      current.map((item) =>
        (item.cartKey || item.id) === cartKey
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item,
      ),
    );
  };

  // Decrease quantity by cart line key.
  const decreaseQuantity = (cartKey: string) => {
    setCart((current) =>
      current.flatMap((item) => {
        if ((item.cartKey || item.id) !== cartKey) {
          return [item];
        }

        if (item.quantity <= 1) {
          return [];
        }

        return [
          {
            ...item,
            quantity: item.quantity - 1,
          },
        ];
      }),
    );
  };

  // Remove one cart line.
  const removeItem = (cartKey: string) => {
    setCart((current) =>
      current.filter((item) => (item.cartKey || item.id) !== cartKey),
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  if (loading) {
    return (
      <div className="py-20">
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="h-[430px] animate-pulse rounded-2xl border border-white/5 bg-brand-surface"
            />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-red-500/20 bg-brand-surface px-6 py-16 text-center">
        <p className="font-display text-3xl text-brand-ivory">
          Menu unavailable
        </p>

        <p className="mt-3 text-sm text-brand-muted">
          We could not load the menu right now. Please try again.
        </p>

        <button
          type="button"
          onClick={() => window.location.reload()}
          className="mt-6 rounded-full bg-brand-gold px-6 py-3 text-xs font-bold uppercase tracking-wider text-brand-bg"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="pb-28 sm:pb-10">
      <MenuGrid categories={categories} items={items} onAdd={addToCart} />

      <OrderCart
        items={cart}
        whatsapp={whatsapp}
        onIncrease={increaseQuantity}
        onDecrease={decreaseQuantity}
        onRemove={removeItem}
        onClear={clearCart}
      />
    </div>
  );
}
