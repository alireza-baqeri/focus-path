import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import prisma from "@/lib/prisma";
import { DEFAULT_ACTIVITY_CATEGORIES } from "@/lib/timetable-defaults";

const googleClientId = process.env.AUTH_GOOGLE_ID || process.env.GOOGLE_CLIENT_ID;
const googleClientSecret = process.env.AUTH_GOOGLE_SECRET || process.env.GOOGLE_CLIENT_SECRET;

export const { handlers, auth, signIn, signOut } = NextAuth({
  secret: process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET,
  trustHost: true,
  providers: [
    Google({
      clientId: googleClientId,
      clientSecret: googleClientSecret,
    }),
  ],
  session: {
    strategy: "jwt",
  },
  callbacks: {
    async signIn({ user, account, profile }) {
      if (account?.provider !== "google") {
        return false;
      }

      const email =
        typeof user.email === "string" ? user.email.trim().toLowerCase() : "";

      if (!email || profile?.email_verified !== true) {
        return false;
      }

      try {
        const existingUser = await prisma.user.findFirst({
          where: {
            email: {
              equals: email,
              mode: "insensitive",
            },
          },
          select: {
            id: true,
            name: true,
            email: true,
            image: true,
            settings: {
              select: { id: true },
            },
          },
        });

        const googleName =
          typeof user.name === "string" && user.name.trim()
            ? user.name.trim()
            : email.split("@")[0];
        const googleImage =
          typeof user.image === "string" && user.image.trim()
            ? user.image.trim()
            : null;

        if (existingUser) {
          const updatedUser = await prisma.user.update({
            where: { id: existingUser.id },
            data: {
              name: existingUser.name || googleName,
              image: googleImage || existingUser.image,
              ...(!existingUser.settings
                ? {
                    settings: {
                      create: {
                        quoteCategory: "motivational",
                        newsCountry: "us",
                        weatherCity: "Tehran",
                      },
                    },
                  }
                : {}),
            },
            select: {
              id: true,
              name: true,
              email: true,
              image: true,
            },
          });

          user.id = updatedUser.id;
          user.name = updatedUser.name;
          user.email = updatedUser.email;
          user.image = updatedUser.image;
        } else {
          const createdUser = await prisma.user.create({
            data: {
              email,
              name: googleName,
              image: googleImage,
              settings: {
                create: {
                  quoteCategory: "motivational",
                  newsCountry: "us",
                  weatherCity: "Tehran",
                },
              },
              activityCategories: {
                create: DEFAULT_ACTIVITY_CATEGORIES.map((cat) => ({ ...cat })),
              },
            },
            select: {
              id: true,
              name: true,
              email: true,
              image: true,
            },
          });

          user.id = createdUser.id;
          user.name = createdUser.name;
          user.email = createdUser.email;
          user.image = createdUser.image;
        }

        return true;
      } catch (error) {
        console.error("Google sign-in error:", error);
        return false;
      }
    },
    async jwt({ token, user, trigger, session }) {
      if (user) {
        token.sub = user.id;
        token.name = user.name;
        token.picture = user.image;
      }
      if (trigger === "update" && typeof session?.name === "string") {
        token.name = session.name;
      }
      return token;
    },
    async session({ session, token }) {
      if (token && session.user) {
        session.user.id = token.sub as string;
        if (typeof token.name === "string") {
          session.user.name = token.name;
        }
        if (typeof token.picture === "string") {
          session.user.image = token.picture;
        }
      }
      return session;
    },
  },
  pages: {
    signIn: "/login",
  },
});
