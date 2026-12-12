import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  GearSix,
  Broadcast,
  Cube,
  QrCode,
  DeviceMobile,
  ArrowRight,
  GitPullRequest,
  FolderSimplePlus,
  Robot,
  UploadSimple,
} from "@phosphor-icons/react";
import { DevinSymbol } from "../brand/Hex";
import { EVENT } from "../brand/event";
import { Modal } from "./Modal";
import { useLive } from "../live/LiveProvider";

export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" className="brand" aria-label="Devin Slides, inicio">
      <DevinSymbol className="brand-symbol" />
      <span>
        Devin<span className="brand-light"> Slides</span>
      </span>
      {!compact && <span className="beta-label">{EVENT.city}</span>}
    </Link>
  );
}

export function ConfigContent() {
  const live = useLive();
  return (
    <>
      <div className="config-status">
        <span
          className={`status-dot ${live.mode === "convex" ? "green" : ""}`}
        />
        <strong>
          {live.mode === "local"
            ? "Sincronización en vivo sin configurar"
            : "Sincronización en vivo activa"}
        </strong>
      </div>
      <p className="muted">
        {live.mode === "local"
          ? "Puedes presentar, entrar como visitante y responder desde otras pestañas de este navegador."
          : "Las sesiones se sincronizan entre el presentador, la proyección y los teléfonos del público."}
      </p>
      {live.mode === "local" && (
        <div className="notice">
          El modo local no conecta otros teléfonos. Para una presentación con
          público, configurá la sincronización en vivo y publicá esta app.
        </div>
      )}
      <p className="small muted">
        Cómo configurarla: sección «Sincronización en vivo» del README del
        proyecto.
      </p>
    </>
  );
}

/** How a speaker gets their slides into the library. Shared by the header and the library. */
export function UploadContent({ onClose }: { onClose: () => void }) {
  return (
    <>
      <p className="muted">
        Cada charla es una carpeta en el repositorio. Entra con un pull request
        y aparece en la biblioteca y en la agenda cuando se integra.
      </p>
      <div className="how-step">
        <FolderSimplePlus />
        <div>
          <h3>Copiá la charla de ejemplo</h3>
          <p>
            Duplicá <code>src/decks/tu-charla/</code> con el slug de tu charla
            y elegí tu bot de Devin en <code>src/brand/speakers.ts</code>.
          </p>
        </div>
      </div>
      <div className="how-step">
        <UploadSimple />
        <div>
          <h3>Armá tus slides</h3>
          <p>
            Con el kit de Devin Slides, o exportá tu presentación a
            imágenes en <code>public/talks/&lt;slug&gt;/</code> y listalas con{" "}
            <code>imageSlides()</code>.
          </p>
        </div>
      </div>
      <div className="how-step">
        <Robot />
        <div>
          <h3>O pedíselo a Devin</h3>
          <p>
            La skill <code>devin-slides</code> le explica el repositorio. Vos
            revisás el resultado.
          </p>
        </div>
      </div>
      <div className="how-step">
        <GitPullRequest />
        <div>
          <h3>Abrí el pull request</h3>
          <p>
            Importá tu deck en <code>src/decks/talks.ts</code>. CI corre
            typecheck, tests y build; la vista previa muestra tu deck.
          </p>
        </div>
      </div>
      {EVENT.repo ? (
        <a
          className="button primary full-width"
          href={`${EVENT.repo.replace(/\/$/, "")}/blob/main/CONTRIBUTING.md`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Abrir la guía completa <ArrowUpRight />
        </a>
      ) : (
        <button className="button primary full-width" onClick={onClose}>
          Entendido <ArrowRight />
        </button>
      )}
      <Link
        className="button secondary full-width"
        to="/slides/$deckSlug"
        params={{ deckSlug: "tu-charla" }}
        search={{ slide: undefined }}
        onClick={onClose}
      >
        Ver la charla de ejemplo <ArrowRight />
      </Link>
      <p className="small muted">La guía completa está en CONTRIBUTING.md.</p>
    </>
  );
}

export function ShellHeader() {
  const [modal, setModal] = useState<"config" | "help" | "upload" | null>(null);
  const { mode } = useLive();
  return (
    <>
      <header className="app-header">
        <Brand />
        <nav className="main-nav" aria-label="Navegación principal">
          <Link to="/" className="nav-active">
            Decks
          </Link>
          <button onClick={() => setModal("help")}>
            Cómo funciona <ArrowUpRight size={14} />
          </button>
          <button onClick={() => setModal("upload")}>
            Subí tu charla <ArrowUpRight size={14} />
          </button>
        </nav>
        <button
          className="connection-button"
          onClick={() => setModal("config")}
        >
          <span className={`status-dot ${mode === "convex" ? "green" : ""}`} />
          <span>{mode === "local" ? "Modo local" : "En vivo"}</span>
          <GearSix size={17} />
        </button>
      </header>
      {modal && (
        <Modal
          title={
            modal === "config"
              ? "Conexión en vivo"
              : modal === "upload"
                ? "Subí tu charla"
                : "Una presentación compartida"
          }
          onClose={() => setModal(null)}
        >
          {modal === "config" ? (
            <ConfigContent />
          ) : modal === "upload" ? (
            <UploadContent onClose={() => setModal(null)} />
          ) : (
            <>
              <p className="muted">
                Tú llevas el ritmo. El público forma parte de la conversación.
              </p>
              <div className="how-step">
                <Cube />
                <div>
                  <h3>Elige tu deck</h3>
                  <p>
                    Cada charla de la comunidad vive en el repositorio, con la
                    línea gráfica de Devin.
                  </p>
                </div>
              </div>
              <div className="how-step">
                <QrCode />
                <div>
                  <h3>Comparte un solo QR</h3>
                  <p>
                    Al iniciar, cada sesión recibe su propio enlace. Sin
                    registro ni contraseñas para el público.
                  </p>
                </div>
              </div>
              <div className="how-step">
                <DeviceMobile />
                <div>
                  <h3>Una guía en cada teléfono</h3>
                  <p>
                    El público explora a su ritmo y puede volver a tu slide en
                    vivo. Tú decides qué pregunta se puede responder.
                  </p>
                </div>
              </div>
              <button
                className="button primary full-width"
                onClick={() => setModal(null)}
              >
                Explorar los decks <ArrowRight />
              </button>
            </>
          )}
        </Modal>
      )}
    </>
  );
}

export function ConnectionNotice() {
  const { mode, configurationMessage } = useLive();
  if (mode === "convex") return null;
  return (
    <div className="connection-notice">
      <Broadcast size={17} />
      <span>
        <strong>Sincronización en vivo sin configurar</strong>
        <span className="notice-detail">
          {" "}
          · Estás explorando en modo local. La sincronización funciona entre
          pestañas de este navegador.
        </span>
        {configurationMessage &&
          configurationMessage !== "Sincronización en vivo sin configurar" && (
            <span> {configurationMessage}</span>
          )}
      </span>
    </div>
  );
}
