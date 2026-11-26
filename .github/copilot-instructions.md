# RateSphere workspace instructions

- This repository is a TypeScript monorepo with a Vite/React frontend and Express/Prisma backend.
- Keep role authorization on the server; supported roles are `ADMIN`, `USER`, and `STORE_OWNER`.
- Validate all untrusted request data with Zod; never return password hashes.
- Prisma schema is the source of truth for PostgreSQL data and relationships.
- Run `npm run build` at the repository root to verify backend and frontend builds.
- Do not commit `.env` files, secrets, or real user data.
