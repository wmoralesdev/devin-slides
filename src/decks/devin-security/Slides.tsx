import { Accent, Bot, Cards, Checks, Chip, Columns, d, Eyebrow, SlideFrame, Steps, Terminal, Timeline } from "../kit/layouts";
import "./devin-security.css";

/* Charla «Devin Security». Prefijo CSS: ds- */

export function ElProblemaSlide() {
  return (
    <SlideFrame className="ds-problema">
      <Eyebrow n="03">El problema · 1:00</Eyebrow>
      <h2 className="dv-display ds-problema-title">
        Encontrar vulnerabilidades es fácil. <Accent color="coral">Cerrarlas, no.</Accent>
      </h2>
      <Cards
        start={3}
        items={[
          { title: "La lista crece", body: "Cada escaneo suma hallazgos y el backlog de seguridad nunca baja.", tag: "backlog", bot: "chamfered-drop" },
          { title: "Mucho ruido", body: "Falsos positivos que alguien tiene que revisar uno por uno.", tag: "triaje", bot: "dog-bone" },
          { title: "Nadie es dueño", body: "El hallazgo queda entre el equipo de seguridad y el de desarrollo.", tag: "ownership", bot: "notched-plate" },
        ]}
      />
    </SlideFrame>
  );
}

export function DevSecOpsSlide() {
  return (
    <SlideFrame className="ds-devsecops" tone="dark">
      <Eyebrow n="04">DevSecOps · 1:30</Eyebrow>
      <h2 className="dv-heading">
        Seguridad en cada paso, <Accent color="gradient">no al final.</Accent>
      </h2>
      <p className="dv-lead ds-lead">DevSecOps: desarrollo, seguridad y operaciones en el mismo ciclo. Cuanto antes aparece un fallo, más barato es corregirlo.</p>
      <Timeline
        start={3}
        items={[
          { bot: "cloud", label: "planificar", title: "Modelo de amenazas" },
          { bot: "gear", label: "programar", title: "Código y dependencias" },
          { bot: "cross", label: "revisar", title: "Review en cada PR" },
          { bot: "four-lobe", label: "integrar", title: "Checks en CI" },
          { bot: "hexagon", label: "operar", title: "Escaneo continuo" },
        ]}
      />
    </SlideFrame>
  );
}

export function ComoEscaneaSlide() {
  return (
    <SlideFrame className="ds-escaneo">
      <Eyebrow n="05">Devin Security · 1:30</Eyebrow>
      <h2 className="dv-heading">
        Cómo Devin <Accent>analiza un repositorio.</Accent>
      </h2>
      <Steps
        start={3}
        items={[
          { title: "Modelo de amenazas", body: "Entiende qué hace la app, qué datos maneja y por dónde la pueden atacar." },
          { title: "Investigación", body: "Sesiones en paralelo revisan cada área sospechosa del código." },
          { title: "Validación", body: "Descarta lo que no puede sustentar con evidencia." },
          { title: "Informe", body: "Hallazgos ordenados por severidad, listos para triar." },
        ]}
      />
      <div className="ds-escaneo-modes dv-in" style={d(8)}>
        <Chip tone="soft" color="blue">
          escaneo normal
        </Chip>
        <Chip tone="soft" color="lavender">
          escaneo profundo
        </Chip>
        <span>Fuente: docs.devin.ai · Devin Security</span>
      </div>
    </SlideFrame>
  );
}

export function DelHallazgoSlide() {
  return (
    <SlideFrame className="ds-fix" tone="glow">
      <div className="ds-fix-text">
        <Eyebrow n="07">Del hallazgo al PR · 2:00</Eyebrow>
        <h2 className="dv-heading">
          Del hallazgo al <Accent>pull request.</Accent>
        </h2>
        <p className="dv-lead">Elegís uno o varios hallazgos y pulsás «Fix with Devin». Devin abre una sesión, corrige, prueba y deja un PR para revisar.</p>
        <div className="ds-fix-chips dv-in" style={d(3)}>
          <Chip tone="soft" color="coral">
            hallazgo
          </Chip>
          <Chip tone="soft" color="orange">
            fix + test
          </Chip>
          <Chip tone="soft" color="green">
            PR
          </Chip>
        </div>
        <p className="ds-note dv-in" style={d(4)}>
          Sesión recreada como ejemplo.
        </p>
      </div>
      <div className="ds-fix-session">
        <Bot bot="hexagon" size={8.4} d={3} mood="boot" motion="sway" className="ds-fix-bot" rotate={-8} />
        <Terminal
          title="Devin · remediación"
          start={4}
          lines={[
            { role: "note", text: "Alta · inyección SQL en /api/orders?status=" },
            { role: "devin", text: "El parámetro se concatena en la consulta. Lo paso a una consulta parametrizada." },
            { role: "tool", text: "git diff src/orders/repository.ts" },
            { role: "tool", text: "npm test -- orders" },
            { role: "done", text: "Test de regresión con el payload del hallazgo: pasa." },
            { role: "done", text: "PR abierto para el equipo dueño del servicio." },
          ]}
        />
      </div>
    </SlideFrame>
  );
}

export function DevinReviewSlide() {
  return (
    <SlideFrame className="ds-review">
      <div className="ds-review-text">
        <Eyebrow n="09">Devin Review · 1:30</Eyebrow>
        <h2 className="dv-heading">
          Un revisor de seguridad <Accent>en cada PR.</Accent>
        </h2>
        <p className="dv-lead">
          Comentá <code className="ds-code">/devin review</code> en el pull request. Las reglas del equipo van en <code className="ds-code">REVIEW.md</code> o{" "}
          <code className="ds-code">AGENTS.md</code>.
        </p>
        <p className="ds-note dv-in" style={d(3)}>
          Con Auto-Fix, Devin puede corregir lo que encontró en el mismo PR.
        </p>
      </div>
      <Checks
        start={3}
        className="ds-review-checks"
        items={[
          { label: "Inyección", detail: "SQL, comandos" },
          { label: "Control de acceso", detail: "quién puede qué" },
          { label: "Secretos expuestos", detail: "tokens en el código" },
          { label: "SSRF", detail: "pedidos a URLs internas" },
          { label: "Criptografía débil", detail: "algoritmos viejos" },
        ]}
      />
    </SlideFrame>
  );
}

export function ElEntornoSlide() {
  return (
    <SlideFrame className="ds-entorno" tone="dark">
      <Eyebrow n="12">El agente también se asegura · 1:30</Eyebrow>
      <h2 className="dv-heading">
        Un agente con llaves, <Accent color="gradient">pero no con todas.</Accent>
      </h2>
      <Columns
        start={3}
        items={[
          {
            bot: "oval",
            title: "Secretos",
            body: "Cifrados en reposo y disponibles solo donde hacen falta, no en cada terminal.",
            meta: ["organización · repo · sesión", "aprobación antes de cada uso"],
          },
          {
            bot: "wide-hexagon",
            title: "Security Profiles",
            body: "Limitan a qué red, herramientas y repositorios puede llegar Devin.",
            meta: ["allowlist de red", "git solo lectura", "recomendado u obligatorio"],
          },
          {
            bot: "rhombus",
            title: "Aislamiento",
            body: "Cada sesión corre en su propia máquina aislada; en enterprise, también en tu propia nube.",
            meta: ["máquina por sesión", "despliegue dedicado"],
          },
        ]}
      />
    </SlideFrame>
  );
}

export function ImportarSlide() {
  return (
    <SlideFrame className="ds-importar">
      <Eyebrow n="06">Importar hallazgos · 1:30</Eyebrow>
      <h2 className="dv-heading">
        Tus escáneres ya encontraron cosas. <Accent>Devin las trabaja.</Accent>
      </h2>
      <Cards
        start={3}
        columns={4}
        items={[
          { title: "Dependencias", body: "Paquetes con vulnerabilidades conocidas.", tag: "SCA" },
          { title: "Código y apps", body: "Análisis estático y dinámico de tu aplicación.", tag: "SAST · DAST" },
          { title: "Nube", body: "Configuraciones riesgosas en tu infraestructura.", tag: "cloud" },
          { title: "Tickets", body: "Hallazgos que ya viven en tu gestor de tareas.", tag: "ALM" },
        ]}
      />
      <div className="ds-escaneo-modes dv-in" style={d(8)}>
        <Chip tone="soft" color="blue">
          CSV
        </Chip>
        <Chip tone="soft" color="lavender">
          SARIF
        </Chip>
        <span>El triaje vuelve a la herramienta de origen: descartar, cerrar, reabrir, prioridad.</span>
      </div>
    </SlideFrame>
  );
}

export function SecurityBotSlide() {
  return (
    <SlideFrame className="ds-bot" tone="dark">
      <Eyebrow n="08">Security Bot · 2:00</Eyebrow>
      <h2 className="dv-heading">
        Security Bot: <Accent color="gradient">cada hallazgo con dueño.</Accent>
      </h2>
      <p className="dv-lead ds-lead">Planifica la remediación con los equipos dueños del código y le da seguimiento a cada PR hasta que se integra.</p>
      <Timeline
        start={3}
        items={[
          { bot: "cloud", label: "alcance", title: "Acordar qué se arregla" },
          { bot: "dog-bone", label: "depurar", title: "Fuera duplicados" },
          { bot: "gear", label: "triar", title: "Severidad real" },
          { bot: "split-disc", label: "agrupar", title: "Misma causa raíz" },
          { bot: "hexagon", label: "PR", title: "Al equipo dueño" },
        ]}
      />
    </SlideFrame>
  );
}

export function AutomatizarSlide() {
  return (
    <SlideFrame className="ds-fix ds-auto">
      <div className="ds-fix-text">
        <Eyebrow n="10">Automatizar · 2:00</Eyebrow>
        <h2 className="dv-heading">
          Seguridad que corre <Accent>sola.</Accent>
        </h2>
        <p className="dv-lead">Lanzá escaneos desde tu pipeline con la API, o dejá que una automatización revise el repo cada día.</p>
        <div className="ds-fix-chips dv-in" style={d(3)}>
          <Chip tone="soft" color="blue">
            programado
          </Chip>
          <Chip tone="soft" color="coral">
            CI que falla
          </Chip>
          <Chip tone="soft" color="lavender">
            webhook
          </Chip>
        </div>
        <ul className="ds-templates dv-in" style={d(4)}>
          <li>Dependency Vulnerability Scanner</li>
          <li>Secret Scanner</li>
          <li>OWASP Security Hardening</li>
        </ul>
        <p className="ds-note dv-in" style={d(5)}>
          Plantillas de Automations · sesión recreada como ejemplo.
        </p>
      </div>
      <div className="ds-fix-session">
        <Terminal
          title="API v3 · code scans"
          start={4}
          status="ejemplo"
          lines={[
            { role: "tool", text: 'POST /v3/organizations/$ORG/code-scans {"repo_name": "acme/payments"}' },
            { role: "done", text: "201 · escaneo creado" },
            { role: "tool", text: "GET /v3/organizations/$ORG/code-scans → status: completed" },
            { role: "devin", text: "Hallazgos validados. Lanzo la remediación del más grave." },
            { role: "done", text: "Sesión de remediación: PR abierto." },
          ]}
        />
      </div>
    </SlideFrame>
  );
}

export function RedTeamingSlide() {
  return (
    <SlideFrame className="ds-rt">
      <Eyebrow n="11">Red Teaming · 2:00</Eyebrow>
      <h2 className="dv-heading">
        Atacá tu app <Accent color="coral">antes que otro.</Accent>
      </h2>
      <p className="dv-lead ds-rt-lead">Devin prueba tu aplicación desplegada como lo haría un atacante externo, y reporta solo lo que puede reproducir.</p>
      <Steps
        start={3}
        items={[
          { title: "Reconocimiento", body: "Mapea hosts y endpoints." },
          { title: "Host → repo", body: "Une cada servicio con su código." },
          { title: "Pruebas", body: "Prueba endpoints con la evidencia mínima." },
          { title: "Informe", body: "Hallazgos con pasos para reproducir." },
        ]}
      />
      <div className="ds-rt-guard">
        <span className="ds-rt-label dv-in" style={d(7)}>
          Guardrails
        </span>
        <Checks
          start={7}
          className="ds-rt-checks"
          items={[{ label: "allowlist de hosts" }, { label: "2 a 1.000 req/s" }, { label: "X-Devin-Red-Team" }, { label: "pausar o terminar" }]}
        />
      </div>
    </SlideFrame>
  );
}

export function EnTuNubeSlide() {
  return (
    <SlideFrame className="ds-nube" tone="glow">
      <Eyebrow n="13">Enterprise · 1:30</Eyebrow>
      <h2 className="dv-heading">
        Tu nube, <Accent>tus llaves.</Accent>
      </h2>
      <Cards
        start={3}
        columns={4}
        items={[
          { title: "Despliegue dedicado", body: "Las máquinas de Devin corren en una red privada del cliente.", tag: "VPC" },
          { title: "Llaves propias", body: "Cifrado con tu clave. Si la revocás, los datos quedan ilegibles.", tag: "CMK" },
          { title: "Outposts", body: "Sesiones en tu propia infraestructura.", tag: "self-hosted" },
          { title: "Cumplimiento", body: "SOC 2 Type II desde 2024. Por defecto no entrena con tu código.", tag: "compliance" },
        ]}
      />
    </SlideFrame>
  );
}
