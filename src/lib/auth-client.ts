import { createAuthClient } from "better-auth/react";

// No baseURL needed: it uses the current origin, and Next.js proxies /api/auth/* to Express.
export const authClient = createAuthClient();
