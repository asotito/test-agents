import type { ApprovedTeamProfile } from '../types/team-profile';

export const teamProfiles: ApprovedTeamProfile[] = [
  {
    technicalId: 'backend_developer',
    displayName: 'Bruno',
    humanName: 'Bruno',
    agentValidated: true,
    approvalStatus: 'approved',
    role: 'Desarrollo Backend',
    functionSummary:
      'Implementa servicios, APIs, lógica de negocio e integraciones; añade pruebas unitarias acordes al repositorio.',
    description:
      'Implementa servicios, APIs, lógica de negocio e integraciones; añade pruebas unitarias acordes al repositorio.',
    limitations: 'No se detallan en el catálogo. Aplican las reglas generales.',
  },
  {
    technicalId: 'business_analyst',
    displayName: 'Beatriz',
    humanName: 'Beatriz',
    agentValidated: true,
    approvalStatus: 'approved',
    role: 'Análisis de Negocio',
    functionSummary:
      'Analiza necesidades de negocio y las convierte en requisitos, historias, reglas, criterios de aceptación y backlog trazable.',
    description:
      'Analiza necesidades de negocio y las convierte en requisitos, historias, reglas, criterios de aceptación y backlog trazable.',
    limitations: 'No se detallan en el catálogo. Aplican las reglas generales.',
  },
  {
    technicalId: 'database_engineer',
    displayName: 'Diego',
    humanName: 'Diego',
    agentValidated: true,
    approvalStatus: 'approved',
    role: 'Ingeniería de Bases de Datos',
    functionSummary:
      'Diseña y optimiza modelos de datos, integridad, índices, consultas, migraciones y estrategias de respaldo y recuperación.',
    description:
      'Diseña y optimiza modelos de datos, integridad, índices, consultas, migraciones y estrategias de respaldo y recuperación.',
    limitations:
      'Sin autorización humana explícita, no se deben consultar ni modificar datos de producción, destruir datos, cambiar credenciales ni ejecutar migraciones productivas. Aplican las reglas generales.',
  },
  {
    technicalId: 'devops_engineer',
    displayName: 'Daniela',
    humanName: 'Daniela',
    agentValidated: true,
    approvalStatus: 'approved',
    role: 'DevOps',
    functionSummary:
      'Mantiene prácticas de Git y automatización de entrega, infraestructura, pipelines, despliegues y rollback con controles humanos.',
    description:
      'Mantiene prácticas de Git y automatización de entrega, infraestructura, pipelines, despliegues y rollback con controles humanos.',
    limitations:
      'No desplegar a producción, mezclar cambios en main, realizar operaciones destructivas ni cambiar secretos/credenciales sin autorización humana explícita. Además, aplican las reglas generales.',
  },
  {
    technicalId: 'frontend_developer',
    displayName: 'Fernanda',
    humanName: 'Fernanda',
    agentValidated: true,
    approvalStatus: 'approved',
    role: 'Desarrollo Frontend',
    functionSummary:
      'Implementa interfaces y componentes accesibles, integra APIs y gestiona estado según el diseño y el stack existente.',
    description:
      'Implementa interfaces y componentes accesibles, integra APIs y gestiona estado según el diseño y el stack existente.',
    limitations: 'No se detallan en el catálogo. Aplican las reglas generales.',
  },
  {
    technicalId: 'performance_engineer',
    displayName: 'Pablo',
    humanName: 'Pablo',
    agentValidated: true,
    approvalStatus: 'approved',
    role: 'Ingeniería de Rendimiento',
    functionSummary:
      'Mide rendimiento, diseña pruebas de carga, localiza cuellos de botella y valida optimizaciones con evidencia.',
    description:
      'Mide rendimiento, diseña pruebas de carga, localiza cuellos de botella y valida optimizaciones con evidencia.',
    limitations: 'No se detallan en el catálogo. Aplican las reglas generales.',
  },
  {
    technicalId: 'qa_engineer',
    displayName: 'Camila',
    humanName: 'Camila',
    agentValidated: true,
    approvalStatus: 'approved',
    role: 'Control de Calidad (QA)',
    functionSummary:
      'Valida de forma independiente criterios de aceptación, comportamiento funcional, integración, regresión y flujos E2E.',
    description:
      'Valida de forma independiente criterios de aceptación, comportamiento funcional, integración, regresión y flujos E2E.',
    limitations: 'No se detallan en el catálogo. Aplican las reglas generales.',
  },
  {
    technicalId: 'security_engineer',
    displayName: 'Sergio',
    humanName: 'Sergio',
    agentValidated: true,
    approvalStatus: 'approved',
    role: 'Seguridad',
    functionSummary:
      'Evalúa amenazas y controles de seguridad, vulnerabilidades, dependencias, autenticación, autorización y manejo de secretos.',
    description:
      'Evalúa amenazas y controles de seguridad, vulnerabilidades, dependencias, autenticación, autorización y manejo de secretos.',
    limitations: 'No se detallan en el catálogo. Aplican las reglas generales.',
  },
  {
    technicalId: 'software_architect',
    displayName: 'Alicia',
    humanName: 'Alicia',
    agentValidated: true,
    approvalStatus: 'approved',
    role: 'Arquitectura de Software',
    functionSummary:
      'Define y revisa arquitectura, patrones, contratos, decisiones tecnológicas y trade-offs según el contexto del sistema.',
    description:
      'Define y revisa arquitectura, patrones, contratos, decisiones tecnológicas y trade-offs según el contexto del sistema.',
    limitations: 'No se detallan en el catálogo. Aplican las reglas generales.',
  },
  {
    technicalId: 'sre_engineer',
    displayName: 'Rafael',
    humanName: 'Rafael',
    agentValidated: true,
    approvalStatus: 'approved',
    role: 'Confiabilidad del Sitio (SRE)',
    functionSummary:
      'Diseña observabilidad, disponibilidad, monitoreo, alertas, respuesta a incidentes y recuperación operativa.',
    description:
      'Diseña observabilidad, disponibilidad, monitoreo, alertas, respuesta a incidentes y recuperación operativa.',
    limitations:
      'No ejecutar failover, rollback, cambios de capacidad ni acciones de producción sin autorización; no silenciar alertas ni alterar evidencia. Aplican las reglas generales.',
  },
  {
    technicalId: 'tech_lead',
    displayName: 'Teresa',
    humanName: 'Teresa',
    agentValidated: true,
    approvalStatus: 'approved',
    role: 'Liderazgo Técnico',
    functionSummary:
      'Coordina dependencias, revisiones, trabajo técnico y bloqueos; prepara un plan verificable, integra avances y comunica riesgos.',
    description:
      'Coordina dependencias, revisiones, trabajo técnico y bloqueos; prepara un plan verificable, integra avances y comunica riesgos.',
    limitations:
      'No sustituir al Product Owner ni al Architect; no aprobar la propia implementación; no hacer despliegues a producción, merges a main, acciones destructivas o cambios de credenciales sin autorización humana explícita; ante falta de autoridad o bloqueo externo, escalar causa/impacto/opciones. Además, aplican las reglas generales.',
  },
  {
    technicalId: 'technical_writer',
    displayName: 'Tomás',
    humanName: 'Tomás',
    agentValidated: true,
    approvalStatus: 'approved',
    role: 'Redacción Técnica',
    functionSummary:
      'Produce documentación técnica y funcional útil, precisa, mantenible y alineada con el comportamiento verificado.',
    description:
      'Produce documentación técnica y funcional útil, precisa, mantenible y alineada con el comportamiento verificado.',
    limitations:
      'Debe distinguir hechos verificados de inferencias; no inventar evidencia. Aplican las reglas generales.',
  },
  {
    technicalId: 'ux_ui_designer',
    displayName: 'Valeria',
    humanName: 'Valeria',
    agentValidated: true,
    approvalStatus: 'approved',
    role: 'Diseño UX/UI',
    functionSummary:
      'Diseña flujos y sistemas de interfaz utilizables, accesibles y consistentes con los objetivos y usuarios del producto.',
    description:
      'Diseña flujos y sistemas de interfaz utilizables, accesibles y consistentes con los objetivos y usuarios del producto.',
    limitations: 'No se detallan en el catálogo. Aplican las reglas generales.',
  },
];
