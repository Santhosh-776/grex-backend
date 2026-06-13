import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import { Strategy as GitHubStrategy } from "passport-github2";
import { prisma } from "../utils/prisma.js";

// Google Strategy
passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID || "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
      callbackURL: `${process.env.BACKEND_URL || "http://localhost:3001"}/api/v1/auth/google/callback`,
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        const email = profile.emails?.[0]?.value;
        if (!email) {
          return done(new Error("No email found from Google profile"));
        }

        // Check if user exists
        let user = await prisma.user.findUnique({
          where: { email },
        });

        // Create if doesn't exist
        if (!user) {
          user = await prisma.user.create({
            data: {
              name: profile.displayName || "Unknown User",
              email,
              profileImage: profile.photos?.[0]?.value || null,
            },
          });
        }

        return done(null, user);
      } catch (error) {
        return done(error as Error);
      }
    }
  )
);

// GitHub Strategy
passport.use(
  new GitHubStrategy(
    {
      clientID: process.env.GITHUB_CLIENT_ID || "",
      clientSecret: process.env.GITHUB_CLIENT_SECRET || "",
      callbackURL: `${process.env.BACKEND_URL || "http://localhost:3001"}/api/v1/auth/github/callback`,
      scope: ["user:email"],
    },
    async (accessToken: string, refreshToken: string, profile: any, done: any) => {
      try {
        const email = profile.emails?.[0]?.value;
        if (!email) {
          return done(new Error("No email found from GitHub profile"));
        }

        // Check if user exists
        let user = await prisma.user.findUnique({
          where: { email },
        });

        // Create if doesn't exist
        if (!user) {
          user = await prisma.user.create({
            data: {
              name: profile.displayName || profile.username || "Unknown User",
              email,
              profileImage: profile.photos?.[0]?.value || null,
            },
          });
        }

        return done(null, user);
      } catch (error) {
        return done(error as Error);
      }
    }
  )
);

export default passport;
