# Community 360

Dashboard de actividad de comunidad con React, TanStack Start, Neon Postgres y Neon Auth.

## Desarrollo local

1. Instala dependencias con `npm ci`.
2. Copia `.env.example` a `.env` y configura `DATABASE_URL`, `VITE_NEON_AUTH_URL` y `NEON_AUTH_JWKS_URL`.
3. Aplica el esquema inicial con `npm run db:migrate`.
4. Inicia la app con `npm run dev` y abre `http://localhost:9090`.

`DATABASE_URL` es exclusivamente del servidor. No uses el prefijo `VITE_` para esa variable ni la subas al repositorio.

## Cargar el conjunto depurado

El proceso `ETL/etl.py` limpia los CSV de `DATA/RAW`, elimina las ubicaciones de miembros sin consentimiento y genera archivos en `DATA/CLEAN`. Ejecuta `python ETL/etl.py` para regenerarlos.

Después de iniciar sesión con Neon Auth, pasa el token temporal de la sesión como `TOKEN` al cargador `ETL/load.py`. Este usa el endpoint autenticado de la app; el trigger de Neon vuelve a aplicar la política de privacidad en cada inserción o actualización.

## Estructura

- `src/db/schema.ts`: esquema PostgreSQL usado por Drizzle.
- `drizzle/migrations/`: migraciones de Neon.
- `src/routes/API/PUBLIC/`: API autenticada para consultas, interacciones y ETL.
- `src/lib/analytics.ts`: funciones puras para indicadores históricos y en vivo.
# COMMUNITY-360
