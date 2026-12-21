// Drizzle schema entry point (used by Drizzle Kit and the Better Auth adapter).
//
// Better Auth's tables (user, session, account, verification) can be generated with:
//   npm run auth:generate
// then re-exported from here:
//   export * from "./auth-schema";

export * from "./catalog-schema";
