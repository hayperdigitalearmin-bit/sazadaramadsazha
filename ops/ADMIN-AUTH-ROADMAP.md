# Admin Authentication Roadmap

## Current state
The repository contains a visual login placeholder at `app/admin/page.tsx`. It explicitly says Google sign-in is not configured. This is not a working authentication system and must not be treated as one.

## Recommended implementation
1. Confirm the production domain and the exact admin email address(es).
2. Connect an identity provider (recommended: Supabase Auth with Google OAuth) and configure redirect URLs for local, preview and production environments.
3. Store provider secrets only in Vercel Environment Variables.
4. Implement server-side session verification and an admin allowlist; do not rely on hiding client-side buttons.
5. Protect every admin route and API handler, not just the page.
6. Add audit logging for sign-ins, role changes, payment actions and collaborator access.
7. Test unauthorized access, expired sessions, CSRF, rate limiting and logout before production deployment.

## ChatGPT sign-in
A normal website cannot authenticate a visitor using their ChatGPT account merely because they have ChatGPT. Use Google OAuth or another supported identity provider. Do not invent a ChatGPT OAuth flow.

## Current blockers
- No Supabase project is currently visible in the connected Supabase account.
- The owner must connect/create a Supabase project and configure Google OAuth.
- The Vercel project currently has SSO protection enabled for non-custom domains; confirm intended public access and custom-domain protection before publishing an admin route.
- The production domain and administrator allowlist must be confirmed.
