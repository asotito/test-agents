# Vistas C4 — mini landing del equipo de agentes

**Estado:** vistas actualizadas contra la implementación local y el roster aprobado de 13 agentes.  
**Fuentes:** `Historias_de_usuario_mini_landing.docx`, `src/`, `public/materiales/`.  
**Alcance confirmado:** página informativa estática, implementada con Astro, Tailwind CSS y TypeScript, consultada en local. No se contempla despliegue ni publicación.  
**Notación:** Mermaid C4, editable como texto.

## C1 — Contexto del sistema

Muestra quién consulta y quién mantiene el contenido. La validación de perfiles sucede antes de que el responsable los incorpore a los archivos del proyecto; la landing no ofrece una función de edición.

```mermaid
C4Context
    title C1 — Contexto de la mini landing

    Person(visitor, "Visitante", "Consulta el propósito y la información aprobada del equipo.")
    Person(member, "Integrante del equipo", "Aporta o valida su propio perfil antes de su incorporación.")
    Person(owner, "Responsable del proyecto", "Mantiene los archivos locales y consolida el contenido aprobado.")
    System(landing, "Mini landing del equipo de agentes", "Sitio informativo estático consultado localmente.")

    Rel(visitor, landing, "Consulta en un navegador local")
    Rel(member, owner, "Aporta o valida información de perfil")
    Rel(owner, landing, "Incorpora contenido aprobado en los archivos del proyecto")
```

**Límite del sistema:** visitantes solo leen la información. No hay autenticación, escritura de perfiles desde la página ni servicio externo.

## C2 — Contenedores lógicos

No existe un despliegue en este alcance. Este C2 representa el artefacto estático y el navegador usados en la consulta local; el servidor local de desarrollo es el medio de ejecución indicado por el alcance, no infraestructura de producción.

```mermaid
C4Container
    title C2 — Contenedores lógicos para consulta local

    Person(visitor, "Visitante", "Lee la información de la landing.")
    System_Boundary(landing, "Mini landing del equipo de agentes") {
        Container(site, "Sitio estático", "Astro + Tailwind CSS + TypeScript", "Presenta el contenido informativo; Astro estructura y genera la página, Tailwind CSS aporta estilos y TypeScript tipa la lógica que se requiera.")
        Container(localserver, "Servidor local de consulta", "Astro", "Permite consultar la landing en el entorno local; no representa un servidor de producción.")
    }
    System_Ext(browser, "Navegador local", "Muestra la página durante la consulta local.")

    Rel(visitor, browser, "Abre y consulta")
    Rel(browser, localserver, "Solicita la página en local")
    Rel(localserver, site, "Sirve la página para consulta")
```

**Interpretación tecnológica:** Astro, Tailwind CSS y TypeScript son las tecnologías indicadas en los requisitos. Se muestran como stack de desarrollo/generación del sitio, no como tres servicios desplegados. El artefacto final es informativo y estático. La historia solicita consulta local, por lo que la relación no presupone un dominio público ni un proveedor de hosting.

## C3 — Componentes lógicos de la página

Esta vista corresponde a archivos existentes. La página se compone en un solo archivo Astro; el dataset tipado provee los perfiles aprobados, la hoja global define los estilos y los artefactos de `public/materiales/` se sirven como recursos estáticos.

```mermaid
C4Component
    title C3 — Componentes lógicos de la landing

    Container_Boundary(site, "Sitio estático Astro") {
        Component(page, "Página principal", "src/pages/index.astro", "Compone introducción, roster de 13 perfiles aprobados, materiales y pie; importa el dataset y los estilos.")
        Component(profileData, "Dataset del roster", "src/data/team-profiles.ts", "Provee los 13 perfiles con estado aprobado, nombres, roles, descripciones y limitaciones validados.")
        Component(profileTypes, "Tipos de perfil", "src/types/team-profile.ts", "Define las formas tipadas para los perfiles draft y approved.")
        Component(styles, "Estilos globales", "src/styles/global.css", "Importa Tailwind CSS y contiene los estilos base y la ilustración CSS del hero.")
        Component(materialFiles, "Materiales locales", "public/materiales/", "Contiene copias estáticas de las historias, el mockup y los diagramas enlazados desde la página.")
    }

    Rel(page, profileData, "Importa perfiles aprobados")
    Rel(profileData, profileTypes, "Usa el modelo")
    Rel(page, styles, "Importa estilos")
    Rel(page, materialFiles, "Enlaza los recursos locales")
```

Los tipos TypeScript apoyan el dataset estático; no representan un servicio. Tailwind se aplica dentro de la hoja global y no es un componente o servicio desplegado por separado.

## C4 — Archivos y consulta local

La vista muestra los archivos que participan en la consulta local. Astro sirve la página y los archivos de `public/` desde el servidor de desarrollo; el navegador no llama a una API.

```mermaid
flowchart LR
    Visitor[Visitante] --> Browser[Navegador local]
    Browser -->|solicita página y recursos| DevServer[Servidor de desarrollo Astro<br/>npm run dev]
    DevServer --> Page[src/pages/index.astro]
    Page --> ProfileData[src/data/team-profiles.ts<br/>13 perfiles aprobados]
    ProfileData --> ProfileTypes[src/types/team-profile.ts]
    Page --> Styles[src/styles/global.css]
    DevServer --> Materials[public/materiales/<br/>historias-de-usuario-mini-landing.docx<br/>wireframes-mini-landing.html<br/>diagramas-arquitectura.md]
    Materials -->|contenido servido en local| Browser
```

Esta vista describe la ejecución local. No implica hosting, dominio, publicación ni un entorno de producción.

## Decisiones, supuestos y pendientes

- **Decisión — página estática consultada localmente.** Alineada al requisito transversal y al alcance explícito; no se añaden backend, API, base de datos, autenticación, analítica, hosting ni publicación en GitHub.
- **Decisión — usar únicamente el stack declarado.** Astro, Tailwind CSS y TypeScript aparecen en las historias. No se fijan versiones, adaptadores ni herramientas adicionales.
- **Decisión — roster aprobado.** El usuario confirmó los 13 agentes y sus nombres; cada agente validó su función, descripción y limitaciones. Los 13 registros usan `approvalStatus: approved` y la landing presenta esos datos.
- **Decisión — materiales accesibles en local.** Los originales se conservan y las copias se sirven desde `public/materiales/` mediante enlaces de descarga al DOCX/MD y apertura local del mockup HTML.
- **Decisión — contenido mantenido en archivos del proyecto.** No existe administración dinámica; los perfiles se mantienen en un dataset TypeScript estático y los materiales en archivos locales.
- **Idioma — español.** La landing y las historias usan español.
- **Interacción y accesibilidad.** La página usa navegación por anclas y enlaces de materiales con foco visible y se puede operar con teclado; no incorpora formularios ni controles dinámicos.
- **Pendientes de HU-02/HU-03:** ninguno para el roster y los artefactos incluidos. El alcance sigue sin backend y sin publicación.

## Trazabilidad

| Vista | Historias y restricciones representadas |
| --- | --- |
| C1 — Contexto | HU-01 y HU-02; actores, validación de perfiles y responsabilidad de consolidación. |
| C2 — Contenedores | HU-03 y requisitos transversales de sitio estático, stack declarado y consulta local. |
| C3 — Componentes | HU-01: página Astro; HU-02: dataset y tipos TS de los 13 perfiles aprobados; HU-03: materiales bajo `public/materiales/`; estilos globales Tailwind/CSS. |
| C4 — Archivos y consulta local | Archivos reales del sitio, imports, recursos estáticos, servidor de desarrollo Astro y navegador local; no incluye infraestructura de publicación. |

