import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
// If your Prisma file is located elsewhere, you can change the path
import { prisma } from "@/prisma/prisma";
import { nextCookies } from "better-auth/next-js";
import ForgotPasswordEmail from "@/components/ForgotPswdEwmail";

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql", // or "mysql", "postgresql", ...etc
  }),
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
    autoSignIn: true, // Automatically sign in the user after they register
    sendResetPassword: async ({ user, url, }, request) => {
      if (process.env.NODE_ENV === "development") {
        console.log(`Password reset link for ${user.email}: ${url}`);
        return;
      }
      const { Resend } = await import("resend");
      const resend = new Resend(process.env.RESEND_API_KEY?? "");

      resend.emails.send({
        from: 'onboarding@resend.dev', // Replace with a verified domain
        to: user.email,
        subject: 'Reset your password',
        react: ForgotPasswordEmail({ userName: user.name, userEmail: user.email, resetUrl: url, }),
      });
    },

  },
  account: {
    accountLinking: {
      enabled: true, //
    },
  },
  socialProviders: {
    github: {
      clientId: process.env.GITHUB_CLIENT_ID as string,
      clientSecret: process.env.GITHUB_CLIENT_SECRET as string,
      mapProfileToUser: (profile) => {
        return {
          firstName: profile.name.split(" ")[0],
          lastName: profile.name.split(" ")[1],
        };
      },
    },
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
      mapProfileToUser: (profile) => {
        return {
          firstName: profile.given_name,
          lastName: profile.family_name,
        };
      },
    },
  },
  user: {
    additionalFields: {
      role: {
        type: "string",
        required: false,
        defaultValue: "USER",
        input: false, // don't allow user to set role
      },
      firstName: {
        type: "string",
        required: false, // Set as per your requirements

      },
      lastName: {
        type: "string",
        required: false, // Set as per your requirements
      },

    },
  },


  plugins: [nextCookies()] // This plugin is required for Next.js, it automatically handles cookies for you
});

