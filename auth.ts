import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";

export const { handlers, auth, signIn, signOut } = NextAuth({
  // NextAuth defaults a JWT session to 30 days, which is a long window for
  // a single admin account that controls the whole site if a session
  // cookie were ever stolen (XSS, a shared/public machine, etc). 24h strikes
  // a balance: short enough to matter, long enough that a daily content
  // update doesn't force a re-login mid-session. updateAge re-issues the
  // cookie on activity, so an admin actively working doesn't get logged out
  // mid-task - the 24h only bites after a full day of no activity.
  session: { strategy: "jwt", maxAge: 24 * 60 * 60, updateAge: 60 * 60 },
  pages: { signIn: "/admin/login" },
  providers: [
    Credentials({
      credentials: {
        email: {},
        password: {},
      },
      async authorize(credentials) {
        const email = credentials?.email;
        const password = credentials?.password;
        if (typeof email !== "string" || typeof password !== "string") {
          return null;
        }

        const user = await prisma.user.findUnique({ where: { email } });
        if (!user) return null;

        const valid = await bcrypt.compare(password, user.passwordHash);
        if (!valid) return null;

        return { id: user.id, email: user.email, name: user.name };
      },
    }),
  ],
});
