import { speakers } from "../../brand/speakers";
import { DevinBot } from "../../brand/DevinBot";
import { EVENT } from "../../brand/event";
import { Accent, Bot, d, Eyebrow, SlideFrame } from "../kit/layouts";
import "./flappy-cat.css";

const ASSETS = "/talks/flappy-cat-con-devin";

export function AsiArrancaSlide() {
  return (
    <SlideFrame className="fc-arranca">
      <Eyebrow n="01">Así arranca · 1:45</Eyebrow>
      <h2 className="dv-heading">
        macOS + el <Accent>prompt.</Accent>
      </h2>
      <p className="dv-lead">Un Flappy Cat nativo en SwiftUI + SpriteKit, pedido a Devin.</p>
      <div className="fc-hero-shot dv-in-zoom" style={d(2)}>
        <img
          src={`${ASSETS}/01-session-fit.png`}
          alt="Sesión Devin: prompt pegado, logo de Apple de macOS y panel Computer / iOS Simulator / Progress / Files."
        />
        <div className="fc-hl fc-hl--prompt" aria-hidden="true" />
        <div className="fc-hl fc-hl--apple" aria-hidden="true" />
        <div className="fc-hl fc-hl--panel" aria-hidden="true" />
        <div className="fc-callout fc-callout--1 dv-in-pop" style={d(3)}>
          <span className="fc-callout-n">1</span>
          <span className="fc-callout-label">Chat con Devin</span>
        </div>
        <div className="fc-callout fc-callout--2 dv-in-pop" style={d(4)}>
          <span className="fc-callout-n">2</span>
          <span className="fc-callout-label">Sesión macOS</span>
        </div>
        <div className="fc-callout fc-callout--3 dv-in-pop" style={d(5)}>
          <span className="fc-callout-n">3</span>
          <span className="fc-callout-label">Simulador y computadora</span>
        </div>
      </div>
    </SlideFrame>
  );
}

export function TrabajandoSlide() {
  return (
    <SlideFrame className="fc-tight">
      <Eyebrow n="02">Devin trabajando · 2:15</Eyebrow>
      <h2 className="dv-heading">
        Del entorno al juego en <Accent>~9m25s.</Accent>
      </h2>
      <div className="fc-stats-mini dv-in" style={d(2)}>
        <div className="fc-stat-pill">
          <strong>~9m25s</strong>
          <span>sesión</span>
        </div>
        <div className="fc-stat-pill">
          <strong>+1822</strong>
          <span>líneas</span>
        </div>
        <div className="fc-stat-pill">
          <strong>0 deps</strong>
          <span>terceros</span>
        </div>
      </div>
      <div className="fc-seq">
        <figure className="dv-in-zoom" style={d(3)}>
          <img src={`${ASSETS}/02-simulator-boot.png`} alt="Devin verifica el entorno y enciende el iOS Simulator." />
          <figcaption>01 · Entorno + Simulador</figcaption>
        </figure>
        <figure className="dv-in-zoom" style={d(4)}>
          <img src={`${ASSETS}/04-tool-calls.png`} alt="Tool calls: ContentView, xcodebuild, simctl." />
          <figcaption>02 · Tool calls</figcaption>
        </figure>
        <figure className="dv-in-zoom" style={d(5)}>
          <img src={`${ASSETS}/03-game-running.png`} alt="Flappy Cat corriendo: Tap to play." />
          <figcaption>03 · Juego corriendo</figcaption>
        </figure>
      </div>
    </SlideFrame>
  );
}

export function JuegoYPruebasSlide() {
  return (
    <SlideFrame className="fc-tight">
      <Eyebrow n="03">El juego y las pruebas · 2:15</Eyebrow>
      <h2 className="dv-heading">
        Entre postes, Game Over y <Accent>6 passed.</Accent>
      </h2>
      <div className="fc-triple">
        <figure className="fc-triple--phone dv-in-zoom" style={d(2)}>
          <img src={`${ASSETS}/frame-midflight-phone.png`} alt="Gato en pleno vuelo entre scratching posts." />
          <figcaption>Mid-flight</figcaption>
        </figure>
        <figure className="fc-triple--phone dv-in-zoom" style={d(3)}>
          <img src={`${ASSETS}/frame-game-over-phone.png`} alt="Game Over: Score 0, Best 5, Play again." />
          <figcaption>Game Over</figcaption>
        </figure>
        <figure className="fc-triple--panel dv-in-zoom" style={d(4)}>
          <img src={`${ASSETS}/frame-tests-passed.png`} alt="Panel Flappy Cat Gameplay Test: 6 passed, 0 failed." />
          <figcaption>6 passed · 0 failed</figcaption>
        </figure>
      </div>
    </SlideFrame>
  );
}

export function DemoVideoSlide() {
  return (
    <SlideFrame className="fc-tight">
      <Eyebrow n="04">Demo · 2:15</Eyebrow>
      <h2 className="dv-heading">
        Dos clips: proceso y <Accent>gameplay.</Accent>
      </h2>
      <div className="fc-demo">
        <figure className="dv-in-zoom" style={d(2)}>
          <video src={`${ASSETS}/05-proceso.mp4`} muted loop autoPlay playsInline />
          <figcaption className="fc-demo-caption">Proceso · ~33 s</figcaption>
        </figure>
        <figure className="dv-in-zoom" style={d(3)}>
          <video src={`${ASSETS}/06-gameplay.mp4`} muted loop autoPlay playsInline />
          <figcaption className="fc-demo-caption">Gameplay · ~35 s</figcaption>
        </figure>
      </div>
    </SlideFrame>
  );
}

export function CierreSlide() {
  const speaker = speakers.saul;
  return (
    <SlideFrame className="dv-closing fc-cierre" tone="dark" footer={false}>
      <Eyebrow n="Fin">Cierre · 0:30</Eyebrow>
      <h1 className="dv-display">
        ¿Preguntas<Accent>?</Accent>
      </h1>
      <p className="fc-repo-url dv-in" style={d(2)}>
        github.com/wmoralesdev/flappy-cat
      </p>
      <p className="dv-lead dv-in" style={d(3)}>
        Siguiente paso: TestFlight (cuenta de Apple Developer + Beta App Review).
      </p>
      <div className="dv-closing-speaker dv-in" style={d(4)}>
        <span className="dv-talk-cover-bot">
          <DevinBot bot={speaker.bot} />
        </span>
        <div>
          <strong>{speaker.name}</strong>
          <span>{speaker.role ?? EVENT.name}</span>
        </div>
      </div>
      <Bot bot={speaker.bot} size={17} x={66} y={9} d={2} mood="boot" motion="sway" />
      <span className="dv-bubble dv-in-pop" style={d(5)} aria-hidden="true">
        ?
      </span>
    </SlideFrame>
  );
}
