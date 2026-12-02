import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient({
  // tomar ager options thakle rekhe dao
});

export const { signIn, signUp, signOut, useSession } = authClient;