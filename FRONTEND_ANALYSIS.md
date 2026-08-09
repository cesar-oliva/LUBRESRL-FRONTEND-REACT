Fecha: 2026-08-08

Resumen breve
Stack: Vite + React 19 + TypeScript. Routing con `react-router-dom`, estado/auth por providers, comunicación por Axios (REST) y Apollo (GraphQL). Tests con Vitest + Testing Library.

Archivos clave
- Entrada: `src/index.tsx`
- Router: `src/routers/router.tsx`
- Axios instance: `src/services/axios_instance_service.ts`
- GraphQL client: `src/services/graphql_client_service.ts`
- Auth service: `src/features/auths/services/auth_service.ts`
- Tests: `src/features/**/tests/*` y `src/tests/setup_tests.js`

Hallazgos y riesgos
- Tokens en `localStorage` (riesgo XSS). Refresh/token flow centralizado pero con redirecciones forzadas y manipulaciones de `window.location`.
- Dependencias mezcladas: Bootstrap (CSS+JS), MUI, FontAwesome y jQuery — posible aumento innecesario del bundle.
- Dev proxy en Vite; falta pipeline y nginx/servir estáticos en producción.
- Bundles potencialmente grandes; falta análisis de bundle.
- Multi-tenant: se calcula tenant por host en runtime, configuración embedida en build para `DEV`, pero podría necesitar configuración runtime para cada tenant.

Recomendaciones priorizadas
1) Seguridad (Alto)
  - Mover tokens a httpOnly cookies con refresh rotation (mitigar XSS). Si no es posible ahora, endurecer CSP, sanitizar entradas y usar `sameSite`/secure flags.
  - Evitar `window.location.href` desde interceptors; usar navegación react-router central.

2) Producción (Alto)
  - Añadir `Dockerfile.prod` que haga `npm run build` y sirva `dist/` con `nginx` (o desplegar a S3/CDN). No usar Vite dev server en prod.
  - Pipeline CI ya agregado: asegurar que incluya `npm run build` y publique artefactos.

3) Performance (Medio)
  - Remover jQuery si no es necesario y eliminar bootstrap JS si se usan solo estilos.
  - Hacer code-splitting por rutas (`React.lazy` + `Suspense`) y lazy-load de componentes pesados.
  - Añadir `vite-plugin-visualizer` o `rollup-plugin-visualizer` para analizar bundle en CI.

4) UX / Resiliencia (Medio)
  - Mejorar `ProtectedLayout` y el flow de refresh para evitar condiciones de carrera y mostrar loaders/errores coherentes.
  - Centralizar manejo de errores con toasts/global error boundary y logging (Sentry).

5) Calidad (Medio)
  - Incrementar `tsconfig` strictness gradualmente; asegurar tipos en `import.meta.env`.
  - Añadir E2E (Playwright/Cypress) en CI para flujos críticos.

Acciones que puedo implementar ahora
- Crear `Dockerfile.prod` para frontend y `nginx.conf` ejemplo.  
- Refactor ligero del `auth_service` + axios interceptor para eliminar `window.location.href` y usar navegación basada en router.  
- Añadir plugin de análisis de bundle y job CI que suba el reporte.

Notas
Este documento se creó para quedar junto al código y servir de contexto en futuras consultas y cambios. Mantenerlo actualizado cuando se hagan cambios de arquitectura o despliegue.
