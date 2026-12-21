import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";

// Not a real account's hash - just a fixed bcrypt hash to compare against
// when no user matches, so that path costs the same ~100ms as a real
// comparison (see the timing note in authorize() below).
const DUMMY_HASH = "$2b$10$H86AkrAi4Qv5rOuQjW/HJuNaDnjXIRrzlKt4EWTdl2CCt/wkDLZ8i";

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
        // Always run bcrypt.compare, even for a non-existent user (against
        // a dummy hash), so the response takes the same ~100ms either way -
        // otherwise an unknown email returns instantly while a known one
        // with a wrong password takes measurably longer, letting an
        // attacker enumerate valid admin emails by timing alone.
        const valid = await bcrypt.compare(password, user?.passwordHash ?? DUMMY_HASH);
        if (!user || !valid) return null;

        return { id: user.id, email: user.email, name: user.name };
      },
    }),
  ],
});
