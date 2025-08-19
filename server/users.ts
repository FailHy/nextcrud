"use server";

import { db } from "@/db/drizzle";
import { eq } from "drizzle-orm";
import { User, users } from "@/db/schema";

// fungsi untuk dapatin user
export async function getUser() {
  try {
    return await db.select().from(users);
  } catch (error) {
    console.error("Error fetching users:", error);
    throw error;
  }
}

// fungsi untuk membuat user (C)
export async function createUser(user: Omit<User, "id" | "createdAt" | "updatedAt">) {
  try {
    const newUser = await db.insert(users).values(user).returning();
    return newUser[0]; // return user yang baru dibuat
  } catch (error) {
    console.error("Error creating user:", error);
    throw error;
  }
}

// fungsi untuk memperbarui user (U)
export async function updateUser(user: Partial<Omit<User, "createdAt" | "updatedAt">> & { id: string }) {
  try {
    // hapus field yang undefined agar tidak overwrite
    const { id, ...rest } = user;
    const cleanData = Object.fromEntries(
      Object.entries(rest).filter(([_, v]) => v !== undefined)
    );

    const updated = await db.update(users).set(cleanData).where(eq(users.id, id)).returning();
    return updated[0];
  } catch (error) {
    console.error("Error updating user:", error);
    throw error;
  }
}

// fungsi untuk menghapus user (D)
export async function deleteUser(id: string) {
  try {
    const deleted = await db.delete(users).where(eq(users.id, id)).returning();
    return deleted[0];
  } catch (error) {
    console.error("Error deleting user:", error);
    throw error;
  }
}
