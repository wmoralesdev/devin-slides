import { speakers } from "../../brand/speakers";
import { defineTalk } from "../kit/talk";
import {
  ComoEscaneaSlide,
  DelHallazgoSlide,
  DevinReviewSlide,
  DevSecOpsSlide,
  ElEntornoSlide,
  ElProblemaSlide,
  EnTuNubeSlide,
  ImportarSlide,
  RedTeamingSlide,
  SecurityBotSlide,
  AutomatizarSlide,
} from "./Slides";

/**
 * «Devin Security»: análisis de repositorios para encontrar vulnerabilidades,
 * remediación con pull requests y DevSecOps con un agente.
 * Fuentes (verificadas en docs.devin.ai, diciembre de 2026):
 * - work-with-devin/security-2-0 (escaneo, modos, Fix with Devin)
 * - work-with-devin/devin-review (/devin review, Auto-Fix, REVIEW.md)
 * - product-guides/secrets y product-guides/security-profiles
 * - enterprise/deployment/overview y enterprise/security-access/security/enterprise-security
 * - security/connections, security/security-bot, security/red-teaming (+ safety-and-guardrails)
 * - api-reference/v3/code-scans/triggering-code-scans, product-guides/automations
 * - enterprise/security-access/security/customer-managed-keys
 */
export const devinSecurityDeck = defineTalk({
  slug: "devin-security",
  title: "Devin Security: del hallazgo al pull request",
  description:
    "Cómo usar Devin para analizar repositorios en busca de vulnerabilidades, corregirlas con pull requests y llevar la seguridad a cada paso del desarrollo (DevSecOps).",
  topic: "Ciberseguridad y DevSecOps",
  duration: "20 min",
  speaker: speakers.seguridad,
  cover: "peek",
  highlight: "Devin Security",
  subtitle: "Encontrar vulnerabilidades, corregirlas y cuidar al propio agente.",
  about:
    "Soy software engineer y me enfoco en que las aplicaciones sean escalables y seguras desde el diseño.",
  openingQuestion: {
    id: "devin-security-cuando",
    prompt: "¿Cuándo revisa seguridad tu equipo?",
    type: "single",
    options: [
      { id: "cada-pr", label: "En cada pull request" },
      { id: "antes-release", label: "Antes de cada release" },
      { id: "auditoria", label: "Cuando hay una auditoría" },
      { id: "nunca", label: "Cuando algo se rompe" },
    ],
  },
  outline: [
    {
      slug: "el-problema",
      title: "Encontrar vulnerabilidades es fácil. Cerrarlas, no.",
      kicker: "El problema · 1:00",
      component: ElProblemaSlide,
      guide: {
        intro: "Los escáneres encuentran muchos problemas, pero el trabajo difícil es decidir cuáles son reales, quién los arregla y cerrarlos.",
        sections: [
          { title: "La lista crece", body: "Cada escaneo suma hallazgos y el backlog de seguridad no baja." },
          { title: "Mucho ruido", body: "Los falsos positivos consumen el tiempo de quien hace el triaje." },
          { title: "Nadie es dueño", body: "El hallazgo queda entre el equipo de seguridad y el de desarrollo." },
        ],
      },
      speakerNotes: {
        script: "Contá un caso propio de análisis de repos: cuántos hallazgos aparecen y cuántos terminan corregidos. No des cifras que no puedas respaldar.",
        timing: "1:00",
      },
    },
    {
      slug: "devsecops",
      title: "Seguridad en cada paso, no al final",
      kicker: "DevSecOps · 1:30",
      component: DevSecOpsSlide,
      guide: {
        intro: "DevSecOps junta desarrollo, seguridad y operaciones en el mismo ciclo: la seguridad entra desde el diseño y no solo antes de salir a producción.",
        sections: [
          { title: "Planificar", body: "Modelo de amenazas: qué protegemos y de quién." },
          { title: "Programar", body: "Prácticas seguras y dependencias al día." },
          { title: "Revisar", body: "Review de seguridad en cada pull request." },
          { title: "Integrar", body: "Checks automáticos en CI (integración continua)." },
          { title: "Operar", body: "Escaneos periódicos y respuesta a incidentes." },
        ],
        takeaway: "Cuanto antes aparece un fallo, más barato es corregirlo.",
      },
      speakerNotes: { script: "Explicá «shift left»: mover la seguridad hacia el inicio del ciclo. Devin puede aparecer en varias de estas etapas.", timing: "1:30" },
    },
    {
      slug: "como-escanea",
      title: "Cómo Devin analiza un repositorio",
      kicker: "Devin Security · 1:30",
      component: ComoEscaneaSlide,
      guide: {
        intro: "Devin Security escanea un repositorio en cuatro pasos y entrega un informe de hallazgos ordenados por severidad.",
        sections: [
          { title: "1. Modelo de amenazas", body: "Entiende qué hace la aplicación y por dónde la pueden atacar." },
          { title: "2. Investigación", body: "Sesiones en paralelo revisan cada área sospechosa." },
          { title: "3. Validación", body: "Descarta lo que no puede sustentar con evidencia." },
          { title: "4. Informe", body: "Hallazgos ranqueados, listos para el triaje." },
        ],
        takeaway: "Hay un escaneo normal y uno profundo, que se activa con el equipo de cuenta de Devin.",
      },
      speakerNotes: {
        script: "Fuente: docs.devin.ai/work-with-devin/security-2-0. El escaneo profundo requiere activación comercial; confirmá antes de presentarlo si sigue igual.",
        timing: "1:30",
      },
    },
    {
      slug: "importar-hallazgos",
      title: "Tus escáneres ya encontraron cosas. Devin las trabaja.",
      kicker: "Importar hallazgos · 1:30",
      component: ImportarSlide,
      guide: {
        intro: "Devin Security puede importar hallazgos de las herramientas que ya usás y devolverles el resultado del triaje.",
        sections: [
          { title: "SCA", body: "Análisis de composición de software: vulnerabilidades en dependencias y paquetes." },
          { title: "SAST y DAST", body: "Análisis estático (el código) y dinámico (la app corriendo)." },
          { title: "Nube y tickets", body: "Hallazgos de configuración de infraestructura y los que ya están en tu gestor de tareas." },
          { title: "CSV y SARIF", body: "Para cualquier otra herramienta, un archivo CSV o SARIF (formato estándar de resultados de análisis)." },
        ],
        takeaway: "Según la herramienta, Devin puede escribir de vuelta el triaje: descartar, cerrar, reabrir o cambiar la prioridad.",
      },
      speakerNotes: {
        script: "Fuente: docs.devin.ai/security/connections. La tabla de conexiones dice qué herramientas aceptan escritura; algunas son solo lectura. En la slide no se nombran productos de terceros.",
        timing: "1:30",
      },
    },
    {
      slug: "del-hallazgo-al-pr",
      title: "Del hallazgo al pull request",
      kicker: "Del hallazgo al PR · 2:00",
      component: DelHallazgoSlide,
      guide: {
        intro: "Con «Fix with Devin» elegís uno o varios hallazgos y Devin abre sesiones de remediación que terminan en pull requests.",
        sections: [
          { title: "Corrige la causa", body: "En el ejemplo, una consulta SQL armada con texto pasa a ser parametrizada." },
          { title: "Prueba el arreglo", body: "Un test de regresión reproduce el ataque y confirma que ya no funciona." },
          { title: "Lo lleva al dueño", body: "El PR llega al equipo responsable de ese código." },
        ],
        takeaway: "La sesión de la slide es un ejemplo recreado, no una ejecución real.",
      },
      speakerNotes: {
        script: "Si tenés conexión y un repo de práctica, mostrá un hallazgo real y su PR. Si no, recorré la sesión de ejemplo línea por línea.",
        timing: "2:00",
        cues: ["Aclarar que la sesión es recreada."],
      },
    },
    {
      slug: "security-bot",
      title: "Security Bot: cada hallazgo con dueño",
      kicker: "Security Bot · 2:00",
      component: SecurityBotSlide,
      guide: {
        intro: "Security Bot planifica la remediación con los equipos dueños del código y sigue cada pull request hasta que se integra.",
        sections: [
          { title: "1. Alcance", body: "Acuerda contigo qué se arregla y con qué política de remediación." },
          { title: "2. Depurar", body: "Cierra duplicados y lo que ya está corregido en la rama principal." },
          { title: "3. Triar", body: "Asigna la severidad real a cada hallazgo." },
          { title: "4. Agrupar", body: "Junta los hallazgos que comparten causa raíz en un solo arreglo." },
          { title: "5. PR al dueño", body: "Abre el PR, lo envía al equipo responsable por chat o ticket y resuelve conflictos o checks fallidos." },
        ],
        takeaway: "Puede correr cada día con una automatización.",
      },
      speakerNotes: { script: "Fuente: docs.devin.ai/security/security-bot. Ordena los PRs del más fácil al más difícil.", timing: "2:00" },
    },
    {
      slug: "devin-review",
      title: "Un revisor de seguridad en cada PR",
      kicker: "Devin Review · 1:30",
      component: DevinReviewSlide,
      guide: {
        intro: "Comentando /devin review en un pull request, Devin lo revisa y busca problemas de seguridad comunes.",
        sections: [
          { title: "Qué busca", body: "Inyección, control de acceso, secretos expuestos, SSRF (pedidos del servidor a URLs internas) y criptografía débil, entre otros." },
          { title: "Tus reglas", body: "Las instrucciones del equipo van en REVIEW.md o AGENTS.md." },
          { title: "Auto-Fix", body: "Devin puede intentar corregir lo que encontró en su propio PR." },
        ],
      },
      speakerNotes: { script: "Fuente: docs.devin.ai/work-with-devin/devin-review. Explicá SSRF con un ejemplo corto.", timing: "1:30" },
    },
    {
      slug: "automatizar",
      title: "Seguridad que corre sola",
      kicker: "Automatizar · 2:00",
      component: AutomatizarSlide,
      guide: {
        intro: "Con la API v3 de code scans podés lanzar escaneos desde tu pipeline, y con Automations podés programar revisiones o dispararlas ante eventos.",
        sections: [
          { title: "API de code scans", body: "Crear un escaneo, consultar su estado, leer los hallazgos y lanzar una remediación que abre un PR." },
          { title: "Disparadores", body: "Un horario (cron), un check de CI que falla, un PR, un push o un webhook." },
          { title: "Plantillas", body: "Dependency Vulnerability Scanner, Secret Scanner y OWASP Security Hardening." },
        ],
        takeaway: "Las automatizaciones tienen tope de gasto por sesión y límite de ejecuciones por hora.",
      },
      speakerNotes: {
        script: "Fuentes: docs.devin.ai/api-reference/v3/code-scans/triggering-code-scans y product-guides/automations. La sesión de la slide es un ejemplo recreado. No hay un trigger nativo de «escaneo de seguridad»: desde CI se llama a la API.",
        timing: "2:00",
        cues: ["Aclarar que la sesión es recreada."],
      },
    },
    {
      slug: "red-teaming",
      title: "Atacá tu app antes que otro",
      kicker: "Red Teaming · 2:00",
      component: RedTeamingSlide,
      guide: {
        intro: "Red Teaming prueba tu aplicación desplegada como lo haría un atacante externo y reporta hallazgos confirmados con pasos para reproducirlos.",
        sections: [
          { title: "Fases", body: "Reconocimiento, mapa de cada host con su repositorio, pruebas de endpoints e informe." },
          { title: "Guardrails", body: "Allowlist de hosts, límite de 2 a 1.000 pedidos por segundo, la cabecera X-Devin-Red-Team en todo el tráfico y botones para pausar o terminar." },
          { title: "Lo que no hace", body: "No es un escáner pasivo, ni DoS (ataques de denegación de servicio), ni ingeniería social." },
        ],
        takeaway: "Solo sobre sistemas propios o que tengas autorización para probar.",
      },
      speakerNotes: {
        script: "Fuentes: docs.devin.ai/security/red-teaming y safety-and-guardrails. Regla de la doc: verificar, no explotar. La propia doc aclara que los guardrails no técnicos no son una garantía absoluta.",
        timing: "2:00",
      },
    },
    {
      slug: "el-entorno",
      title: "Un agente con llaves, pero no con todas",
      kicker: "El agente también se asegura · 1:30",
      component: ElEntornoSlide,
      guide: {
        intro: "Un agente que toca tu código también es una superficie de ataque. Devin limita qué secretos, redes y repositorios puede usar.",
        sections: [
          { title: "Secretos", body: "Cifrados en reposo, con alcance de organización, repositorio o sesión, y la opción de pedir aprobación antes de cada uso." },
          { title: "Security Profiles", body: "Allowlist de red, acceso git de solo lectura y límites a herramientas; pueden ser recomendados u obligatorios." },
          { title: "Aislamiento", body: "Cada sesión corre en su propia máquina aislada. En enterprise existe el despliegue en una nube dedicada del cliente." },
        ],
        takeaway: "Principio de mínimo privilegio: dale a Devin solo el acceso que la tarea necesita.",
      },
      speakerNotes: {
        script: "Fuentes: docs.devin.ai/product-guides/secrets, security-profiles y enterprise/deployment/overview. Recomendación de la doc: una cuenta dedicada para Devin en cada servicio.",
        timing: "1:30",
      },
    },
    {
      slug: "en-tu-nube",
      title: "Tu nube, tus llaves",
      kicker: "Enterprise · 1:30",
      component: EnTuNubeSlide,
      guide: {
        intro: "Para empresas con requisitos estrictos, Devin ofrece despliegues dedicados, llaves de cifrado propias y sesiones en infraestructura del cliente.",
        sections: [
          { title: "Despliegue dedicado", body: "Las máquinas de Devin corren en una VPC (red privada en la nube) del cliente; el razonamiento del agente sigue en la nube de Cognition." },
          { title: "Llaves propias (CMK)", body: "Customer Managed Keys: tus datos se cifran con tu clave. Solo en Enterprise Assured; si la revocás, los datos quedan ilegibles." },
          { title: "Outposts", body: "Sesiones en tu infraestructura; la política de red la aplicás vos." },
          { title: "Cumplimiento", body: "Cognition tiene SOC 2 Type II desde septiembre de 2024 y, por defecto, no entrena sus modelos con datos o código de clientes." },
        ],
      },
      speakerNotes: {
        script: "Fuentes: docs.devin.ai/enterprise/deployment/overview, customer-managed-keys, enterprise-security y cloud/outposts. La CMK se fija al crear el tenant y no se puede cambiar.",
        timing: "1:30",
      },
    },
  ],
});
