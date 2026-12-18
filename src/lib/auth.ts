import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { jwtVerify, SignJWT } from "jose";

import Admin from "@/models/Admin";
import { connectDB } from "@/lib/mongodb";

const COOKIE_NAME = "restaurantos_session";

export type AdminSession = {
  adminId: string;
  role: "admin" | "manager";
};

function getAuthSecret() {
  const secret = process.env.AUTH_SECRET;

  if (!secret || secret.length < 32) {
    throw new Error("AUTH_SECRET must contain at least 32 characters.");
  }

  return new TextEncoder().encode(secret);
}

export async function createAdminSession(
  adminId: string,
  role: "admin" | "manager",
) {
  const token = await new SignJWT({
    adminId,
    role,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(getAuthSecret());

  const cookieStore = await cookies();

  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function getAdminSession(): Promise<AdminSession | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;

  if (!token) return null;

  try {
    const { payload } = await jwtVerify(token, getAuthSecret(), {
      algorithms: ["HS256"],
    });

    if (
      typeof payload.adminId !== "string" ||
      (payload.role !== "admin" && payload.role !== "manager")
    ) {
      return null;
    }

    await connectDB();

    const admin = await Admin.findOne({
      _id: payload.adminId,
      isActive: true,
      role: payload.role,
    })
      .select("_id role")
      .lean();

    if (!admin) return null;

    return {
      adminId: admin._id.toString(),
      role: admin.role,
    };
  } catch {
    return null;
  }
}

export async function requireAdmin() {
  const session = await getAdminSession();

  if (!session) {
    redirect("/admin/login");
  }

  return session;
}

export async function requireSuperAdmin() {
  const session = await requireAdmin();

  if (session.role !== "admin") {
    redirect("/admin/dashboard");
  }

  return session;
}

export async function logoutAdmin() {
  const cookieStore = await cookies();

  cookieStore.set(COOKIE_NAME, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
}
