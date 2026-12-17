"use server";

import { AuthError } from "next-auth";
import { signIn } from "@/auth";
import { isRateLimited } from "@/lib/rate-limit";

export async function loginAction(
  _prevState: { error?: string } | undefined,
  formData: FormData
): Promise<{ error?: string }> {
  const email = formData.get("email");
  const password = formData.get("password");

  // 8 attempts per IP per 15 minutes - generous enough that a real admin
  // mistyping their password a few times never gets locked out, but it
  // blunts a scripted brute force against the single admin account.
  if (await isRateLimited("admin-login", { max: 8, windowMs: 15 * 60 * 1000 })) {
    return { error: "Trop de tentatives. Réessayez dans quelques minutes." };
  }

  try {
    await signIn("credentials", {
      email,
      password,
      redirectTo: "/admin/",
    });
    return {};
  } catch (err) {
    if (err instanceof AuthError) {
      return { error: "Identifiants incorrects." };
    }
    throw err;
  }
}
