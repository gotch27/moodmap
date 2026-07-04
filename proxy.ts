import { authkitProxy } from "@workos-inc/authkit-nextjs";

const workosRedirectUri =
  process.env.NEXT_PUBLIC_WORKOS_REDIRECT_URI ??
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}/callback` : "http://localhost:3000/callback");

export default authkitProxy({
  redirectUri: workosRedirectUri,
  middlewareAuth: {
    enabled: true,
    unauthenticatedPaths: ["/", "/login", "/callback", "/api/health"]
  }
});

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"]
};
