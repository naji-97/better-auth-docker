"use server";
import { RegisterFormValues } from "@/components/auth/Signup";
import { auth } from "@/utils/auth";
import { APIError } from "better-auth/api";
export async function registerUser(data: RegisterFormValues) {
  try {
      const {email,password,firstName,lastName} = data;
     await auth.api.signUpEmail({
	// returnHeaders: true,
	body: {
		email,
		password,
		name: `${firstName} ${lastName}`,
    firstName,
    lastName,
	},
});

    return {
        success: true,
        message: "User registered successfully",
        data,
        error: null

    }
  } catch (error) {
    if (error instanceof APIError) {
      // console.log(error.message, error.status);
      return {
          success: false,
          message: error.message,
          data: null,
          status: error.status,
          error: error
      }
    }

  }

}

export async function loginUser(data: {email: string; password: string}) {
    try {
        const {email,password} = data;
       const response = await auth.api.signInEmail({
    // returnHeaders: true,
    body: {
        email,
        password,
    },
  });

        return {
            success: true,
            message: "User logged in successfully",
            data: response,
            error: null
        }
    } catch (error) {
      if (error instanceof APIError) {
        // console.log(error.message, error.status);
        return {
            success: false,
            message: error.message,
            data: null,
            status: error.status,
            error: error
        }
      }
    }
}

export async function forgotPassword(email: string) {
  try {
    await auth.api.requestPasswordReset({
      body: {
        email,
        redirectTo: `${process.env.NEXT_PUBLIC_BASE_URL}/reset-password`,
      },
    });
    return {
      success: true,
      message: "If that email is registered, a reset link has been sent.",
      error: null,
    };
  } catch (error) {
    if (error instanceof APIError) {
      return {
        success: false,
        message: error.message,
        error,
      };
    }
    return {
      success: false,
      message: "Unknown error",
      error,
    };
  }
}


