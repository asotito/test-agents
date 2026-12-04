# Plan futuro de despliegue en GitHub Pages

**Estado:** propuesta informativa; no habilitada ni ejecutada.  
**Responsable propuesto:** DevOps Engineer, con aprobación del responsable del proyecto antes de publicar.  
**Aplicación:** landing estática generada con Astro.

## Estado observado

- El proyecto usa Astro (`astro` ^5.2.0), Tailwind CSS y TypeScript. `package.json` ya define `npm run build`; no define pruebas automatizadas.
- `astro.config.mjs` configura Tailwind, pero todavía no define `site` ni `base`.
- La página enlaza materiales bajo `public/materiales/` usando rutas absolutas que empiezan con `/materiales/`.
- No se observó carpeta `.github/workflows/` ni remoto Git en el directorio inspeccionado; el directorio de trabajo tampoco se reconoció como repositorio Git. Owner, nombre/URL del repositorio y rama de publicación no se pueden confirmar aquí.
- El alcance documentado hasta ahora describe consulta local y no contempla hosting ni publicación. Este documento plantea trabajo futuro, no cambia ese alcance por sí solo.

## Decisiones requeridas antes de implementar

1. Confirmar repositorio GitHub, owner, rama de producción y que la landing puede hacerse pública. En un repositorio de proyecto, la URL suele tener prefijo `/<nombre-repositorio>/`; un sitio de usuario/organización suele publicarse en la raíz de su dominio. Confirmar URL real antes de elegir la configuración.
2. Confirmar si se usará el dominio `github.io` o un dominio propio. Para dominio propio, acordar quién administra DNS y el archivo CNAME, y verificar HTTPS en Pages.
3. Confirmar que el sitio solo requiere contenido estático. GitHub Pages sirve archivos estáticos; cualquier futura función que necesite servidor, secretos o datos privados requiere otro alojamiento o servicio.
4. Confirmar acceso de mantenimiento al repositorio y permiso para configurar Pages y GitHub Actions. No almacenar secretos para este flujo: el despliegue estándar del artefacto estático no debería necesitarlos.

## Plan de implementación futuro

1. En una rama de trabajo, configurar Astro para GitHub Pages: establecer `site` con el origen final confirmado y `base` según el tipo de sitio. Para project pages, incluir el nombre exacto del repositorio como base; para user/organization pages o dominio propio en la raíz, usar base raíz. Mantener `trailingSlash` coherente con las rutas generadas.
2. Adaptar las referencias públicas para respetar `base`, por ejemplo usando `import.meta.env.BASE_URL` en los enlaces a los materiales. Revisar también imágenes, CSS, favicon, canonical/metadata y cualquier enlace absoluto nuevo. Evitar asumir que `/ruta` apunta a la raíz del dominio en project pages.
3. Crear un workflow bajo `.github/workflows/` disparado por `push` a la rama de publicación y `workflow_dispatch`. Añadir validación de pull requests como trabajo de CI separado si el equipo la requiere; no publicar desde PRs no confiables.
4. En el trabajo de build, usar un runner Linux, checkout oficial, Node.js compatible con Astro, `npm ci` a partir de `package-lock.json` y `npm run build`. Conservar `dist/` como artefacto de Pages mediante la acción oficial de subir artefacto.
5. En el trabajo de publicación, depender del éxito del build y usar las acciones oficiales de Pages para configurar, desplegar el artefacto y publicar el `page_url` como salida. Otorgar solo permisos necesarios (`contents: read`, `pages: write`, `id-token: write` en el trabajo de deploy); definir `pages: write` e `id-token: write` al nivel más estrecho posible. Usar `actions: read` solo si el mecanismo seleccionado lo exige. Fijar acciones a versiones revisadas y, según política del repositorio, a SHA completo; no copiar versiones sin revisión.
6. Configurar en GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**. Verificar que el environment `github-pages` y las reglas de aprobación disponibles sean compatibles con la política del proyecto. Mantener la aprobación de cambios y la revisión de PR antes de la rama de publicación.
7. Hacer el primer despliegue en una ventana acordada después de aprobar el contenido público y el URL. Revisar la ejecución completa de Actions y la URL resultante antes de anunciarla.

## Esquema de workflow (referencial, no ejecutable)

```yaml
name: Deploy Astro to GitHub Pages
on:
  push:
    branches: [<rama-confirmada>]
  workflow_dispatch:

permissions:
  contents: read

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - checkout del repositorio
      - configurar Node.js compatible y cache npm
      - ejecutar npm ci
      - ejecutar npm run build
      - subir dist/ como artefacto de GitHub Pages

  deploy:
    needs: build
    permissions:
      pages: write
      id-token: write
    environment:
      name: github-pages
      url: <URL-publicada>
    steps:
      - desplegar el artefacto con la acción oficial de GitHub Pages
```

Los pasos son intencionalmente descriptivos, no sintaxis válida para copiar directamente. Antes de convertirlo en YAML se deben elegir y revisar las versiones/SHA vigentes de las acciones oficiales y sustituir los marcadores por valores confirmados.

## Validación antes y después del primer despliegue

- En una copia de trabajo limpia: `npm ci` y `npm run build`; comprobar que `dist/index.html` y `dist/materiales/` contienen la página y los tres materiales esperados.
- Servir localmente el build y revisar navegación, enlaces de descarga, mockup, consola del navegador, carga de CSS/JS y errores 404. Astro preview ayuda a inspeccionar el build, aunque no siempre reproduce el prefijo de Pages; validar rutas incluyendo el `base` elegido.
- En el PR: revisar diff de configuración y workflow, permisos mínimos, triggers, rama, artifact path y ausencia de secretos. Confirmar que el job de deploy no se ejecuta en PRs de forks.
- Tras publicar: abrir URL raíz y cada enlace a material en ventana privada; revisar consola/Network, CSS, recursos, URL base y códigos 404. Registrar URL, SHA desplegado y resultado de Actions en el registro del proyecto.
- Si se usa dominio propio: comprobar DNS según la guía actual de GitHub, certificado HTTPS, redirección HTTPS y que el dominio configurado no esté duplicado en otros repositorios.

## Rollback y recuperación

1. Si falla el build, Pages mantiene el último despliegue válido; corregir el cambio en una rama, volver a ejecutar CI y publicar solo tras el review.
2. Si un despliegue exitoso presenta errores, revertir el commit responsable mediante un nuevo PR hacia la rama de publicación y esperar que Actions complete el build y redeploy del contenido anterior.
3. Si la configuración de Pages o dominio causa indisponibilidad, restaurar los valores registrados antes del cambio y volver a desplegar desde el último commit bueno. No borrar artefactos ni cambiar DNS de manera improvisada.
4. Verificar de nuevo la página y los materiales, registrar incidente, SHA revertido, causa y recuperación. Los cambios de DNS pueden tardar en propagarse y requieren al administrador del dominio.

## Riesgos y mitigaciones

| Riesgo | Mitigación propuesta |
| --- | --- |
| Rutas que empiezan con `/` rompen bajo `/<repo>/` | Confirmar `base` y adaptar enlaces internos/recursos a la URL base; comprobar específicamente `public/materiales/`. |
| Diferencia entre project pages, user pages y dominio propio | No fijar `site`/`base` hasta conocer owner, repo y URL final; probar en una rama. |
| Rutas profundas dan 404 | El sitio actual es una sola página; para futuras rutas estáticas, generar HTML por ruta y revisar política de 404 de Pages. No depender de rewrite server-side para SPA. |
| El workflow publica contenido no aprobado o desde rama equivocada | Restringir el trigger a la rama confirmada, exigir review por PR y limitar `workflow_dispatch` a usuarios autorizados por el repositorio. |
| Acción externa comprometida o permisos excesivos | Usar acciones oficiales revisadas y fijadas, permisos mínimos por job y actualizaciones controladas. |
| Pérdida de capacidades al agregar lógica dinámica | Mantener Pages para el output estático; reevaluar hosting si surge backend, autenticación o información privada. |

## Pendientes de cierre antes de habilitar Pages

- Confirmar owner, URL/nombre del repositorio y rama de publicación; el remoto no está disponible en el estado inspeccionado.
- Aprobar que el contenido se publique públicamente y confirmar el dominio.
- Implementar `site`/`base`, normalizar rutas, añadir workflow y revisar permisos.
- Ejecutar la validación local y revisión por PR; aprobar el primer despliegue.

**Criterio de listo:** solo considerar la publicación habilitada después de resolver los pendientes, revisar el workflow y verificar la URL pública y todos los materiales.
