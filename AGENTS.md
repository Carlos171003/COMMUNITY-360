## Project rules
- Keep `DATABASE_URL` server-only. Browser requests go through the authenticated routes in `src/routes/API/PUBLIC/`.
- Verify Neon Auth bearer tokens with the configured JWKS before database access.
- Preserve the `interacciones_privacidad` database trigger and the location scrubbing in `ETL/etl.py`; never bypass either.
- Keep live analytics as pure functions in `src/lib/analytics.ts` so update and delete behavior stays deterministic.
- Do not add dashboard write forms; interaction writes stay behind authenticated API routes.
