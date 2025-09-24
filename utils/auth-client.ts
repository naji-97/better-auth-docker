import { createAuthClient } from "better-auth/react" // make sure to import from better-auth/react
import { inferAdditionalFields  } from "better-auth/client/plugins"

// you can also export the auth client instance if needed
export const authClient = createAuthClient({
    plugins: [
        inferAdditionalFields ({
            user:{
                firstName: { type: "string" },
                lastName: { type: "string" },
                role: { type: "string" },
            }
        }),
  ]
})

export const {signIn,signUp, useSession, signOut,} =  authClient;