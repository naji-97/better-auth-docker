


// @types/better-auth.d.ts
import "better-auth/types";

declare module "better-auth/types" {
  interface User {
    firstName?: string;
    lastName?: string;
    role?: string;
  }
  
  interface Session {
    user: User & {
      firstName?: string;
      lastName?: string;
      role?: string;
    };
  }
  interface SignUpEmailBody {
    firstName?: string;
    lastName?: string;
  }
}