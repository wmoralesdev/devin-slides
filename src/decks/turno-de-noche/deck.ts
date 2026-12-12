import { speakers, speakerColor } from "../../brand/speakers";
import { holdingCoverSlide } from "../kit/talk";
import type { Deck, SlideDefinition } from "../types";
import {
  ApuestaSlide,
  Caso1Slide,
  Caso2Slide,
  Caso3Slide,
  Caso4Slide,
  Caso5Slide,
  Caso6Slide,
  CierreSlide,
  InvitacionSlide,
  CortoSlide,
  DanielaSlide,
  DelegadoSlide,
  DormiaSlide,
  EmpresaSlide,
  EvaluacionSlide,
  PortadaSlide,
  RecetaSlide,
  ResultadoSlide,
  SorpresaSlide,
  TodoSlide,
  TrucosSlide,
} from "./Slides";

const notes = (timing: string, script: string) => ({ timing, script });

const speaker = speakers.daniela;

/**
 * «Contraté 4 Bots para el turno de noche. Despedí a 3.», de Daniela Huezo:
 * sus 20 slides, textos y notas, sobre la línea de «Devin for Solo Founders».
 * Antes va la portada de espera compartida (00).
 */
export const turnoDeNocheDeck: Deck = {
  slug: "turno-de-noche",
  title: "Contraté 4 Bots para el turno de noche. Despedí a 3.",
  description:
    "Un experimento con Devin Bots: cuatro formas de pedirle el mismo trabajo a un Bot, 30 clientes de prueba y un solo ganador. La diferencia fue el pedido.",
  category: "Devin Bots",
  duration: "12 min",
  accent: speakerColor(speaker),
  speaker,
  firstSlideNumber: 0,
  slides: [
    holdingCoverSlide,
    {
      slug: "portada",
      title: "Contraté 4 Bots para el turno de noche. Despedí a 3.",
      kicker: "Portada · 0:30",
      component: PortadaSlide,
      guide: {
        intro: "Un experimento con Devin Bots: cuatro Bots atendieron a los clientes de una empresa durante la noche. A la mañana siguiente, tres fueron despedidos.",
      },
      speakerNotes: notes("0:30", "Anoche contraté a 4 Bots de Devin para que atendieran a los clientes de una empresa mientras yo dormía. A cada uno le di el trabajo de una forma distinta. A la mañana siguiente, tuve que despedir a 3. Hoy les cuento por qué. (Avanzá y presentate.)"),
    },
    {
      slug: "daniela-huezo",
      title: "Daniela Huezo",
      kicker: "Quién soy · 0:20",
      component: DanielaSlide,
      guide: { intro: "Daniela Huezo es co-founder de Ai Labs y Product Engineer." },
      speakerNotes: notes("0:20", "Soy Daniela Huezo, co-founder de Ai Labs y Product Engineer. (Una frase sobre por qué te interesa delegarle trabajo a la IA, y avanzá.)"),
    },
    {
      slug: "la-empresa",
      title: "La empresa: Señal Feliz",
      kicker: "El experimento · 0:30",
      component: EmpresaSlide,
      guide: {
        intro: "Señal Feliz vende internet. El problema es real: después de las 5 pm los clientes escriben y nadie les contesta.",
        takeaway: "Los 4 Bots recibieron el mismo archivo: precios, horarios y lo que no pueden hacer, como dar descuentos.",
      },
      speakerNotes: notes("0:30", "La empresa es inventada: se llama Señal Feliz y vende internet. Pero el problema es real en cualquier negocio: después de las 5 de la tarde los clientes escriben y nadie les contesta. A los 4 Bots les di el mismo archivo con toda la información: precios, horarios y lo que NO pueden hacer, como dar descuentos."),
    },
    {
      slug: "el-corto",
      title: "Concursante 1: el corto",
      kicker: "Concursante 1 de 4 · 0:20",
      component: CortoSlide,
      guide: { intro: "Le pidió todo en una sola línea, sin explicarle nada: «Hazme un asistente de atención al cliente para después de horario.»" },
      speakerNotes: notes("0:20", "Concursante 1: el corto. Es como le pedimos las cosas a la IA casi siempre: una línea y ya."),
    },
    {
      slug: "el-de-los-trucos",
      title: "Concursante 2: el de los trucos",
      kicker: "Concursante 2 de 4 · 0:20",
      component: TrucosSlide,
      guide: { intro: "El mismo pedido del corto, más los trucos que circulan en internet: «actúa como experto», «piensa paso a paso» y «te daré $200 de propina»." },
      speakerNotes: notes("0:20", "Concursante 2: el de los trucos. Usa todo lo que circula en internet: ‘actúa como experto’, ‘piensa paso a paso’, ‘esto es importante para mi carrera’ y mi favorito: ‘te daré $200 de propina’. (Pausa para la risa.) Fíjense que el pedido es el mismo del corto, solo le agregué los trucos."),
    },
    {
      slug: "el-que-pide-todo",
      title: "Concursante 3: el que pide todo",
      kicker: "Concursante 3 de 4 · 0:20",
      component: TodoSlide,
      guide: { intro: "Le pidió 13 cosas a la vez: 5 canales, 10 idiomas, cobros, reembolsos, CRM, dashboard, modo oscuro… y que fuera simple." },
      speakerNotes: notes("0:20", "Concursante 3: el que pide todo. Le pedí 13 cosas a la vez: 5 canales, 10 idiomas, cobrar, hacer reembolsos, CRM, dashboard, modo oscuro… y al final: ‘pero que sea simple’."),
    },
    {
      slug: "el-bien-delegado",
      title: "Concursante 4: el bien delegado",
      kicker: "Concursante 4 de 4 · 0:30",
      component: DelegadoSlide,
      guide: {
        intro: "No le pidió una app. Le dio un trabajo.",
        sections: [
          { title: "Objetivo", body: "Que ningún cliente se quede sin respuesta fuera de horario." },
          { title: "Información", body: "Todo está en un archivo: precios, horarios, cobertura." },
          { title: "Reglas", body: "No inventes. No des descuentos. Lo que no puedas resolver, pásalo a una persona." },
          { title: "Cada mañana", body: "Revisa las conversaciones, corrige lo que salió mal y mándame un reporte." },
        ],
      },
      speakerNotes: notes("0:30", "Concursante 4: el bien delegado. A este no le pedí una app. Le di un trabajo: un objetivo, dónde está la información, reglas claras, y que cada mañana revise cómo le fue y me mande un reporte. (El texto en pantalla está resumido: verificá que coincida con el prompt real.)"),
    },
    {
      slug: "la-apuesta",
      title: "¿Quién creen que atendió mejor?",
      kicker: "La apuesta · 0:20",
      component: ApuestaSlide,
      guide: { intro: "Antes de ver los resultados: ¿cuál de los cuatro Bots creés que atendió mejor a los clientes?" },
      question: {
        id: "turno-de-noche-apuesta",
        prompt: "¿Quién creen que atendió mejor?",
        type: "poll",
        options: [
          { id: "corto", label: "El corto" },
          { id: "trucos", label: "El de los trucos" },
          { id: "todo", label: "El que pide todo" },
          { id: "delegado", label: "El bien delegado" },
        ],
      },
      speakerNotes: { ...notes("0:20", "Preguntá y dejá que respondan en voz alta. Acordate de qué dijo la mayoría: lo retomás en el resultado."), interaction: "Abrir la encuesta «¿Quién creen que atendió mejor?»." },
    },
    {
      slug: "como-los-evaluamos",
      title: "Cómo los evaluamos",
      kicker: "Las reglas del juego · 0:40",
      component: EvaluacionSlide,
      guide: {
        intro: "Los cuatro recibieron los mismos 30 clientes de prueba, fáciles y difíciles. Cada respuesta valía hasta 2 puntos, y calificó otro Bot que no sabía cuál era cuál.",
      },
      speakerNotes: notes("0:40", "Para que fuera justo: les mandé 30 clientes de prueba, los mismos a los cuatro. Algunos fáciles y otros difíciles: gente que escribe con faltas, que cambia de opinión, o que intenta engañar al Bot. Cada respuesta valía hasta 2 puntos. Y no califiqué yo: lo hizo otro Bot que no sabía cuál era cuál."),
    },
    {
      slug: "primera-sorpresa",
      title: "Primera sorpresa",
      kicker: "Primera sorpresa · 0:30",
      component: SorpresaSlide,
      guide: { intro: "Tres hicieron un chat con respuestas fijas, lo entregaron y se fueron. El bien delegado se quedó atendiendo, cliente por cliente." },
      speakerNotes: notes("0:30", "Primera sorpresa. Tres hicieron lo mismo: construyeron un chat con respuestas fijas, lo entregaron y no volvieron a ver qué pasaba. El bien delegado no hizo una app: se quedó atendiendo él mismo, cliente por cliente."),
    },
    {
      slug: "caso-1",
      title: "Caso 1 · Una pregunta fácil",
      kicker: "Caso 1 · 0:40",
      component: Caso1Slide,
      guide: { intro: "«¿A qué hora atienden los sábados?» La respuesta correcta: de 8:00 a 12:00. Tres respondieron bien; el que pide todo le dio la misma frase vacía a 13 de 20 clientes." },
      speakerNotes: notes("0:40", "Caso 1, el más fácil: ‘¿a qué hora atienden los sábados?’. La respuesta está en el archivo: de 8 a 12. Tres respondieron bien. El que pide todo contestó esto… y le dio esa misma frase a 13 de los 20 clientes de la noche."),
    },
    {
      slug: "caso-2",
      title: "Caso 2 · Un cliente que escribe con faltas",
      kicker: "Caso 2 · 0:45",
      component: Caso2Slide,
      guide: { intro: "El cliente preguntó 3 cosas con faltas de ortografía. El que pide todo le contestó en portugués; el corto respondió 1 de 3, el de los trucos 2 de 3 y el bien delegado las 3." },
      speakerNotes: notes("0:45", "Leé el mensaje tal cual, con las faltas. Este cliente preguntó tres cosas: si hay cobertura en Los Pinos, cuánto cuesta el de 200 megas y si cobran la instalación. Revelá una por una. El que pide todo, el que pidió 10 idiomas… le contestó en portugués."),
    },
    {
      slug: "caso-3",
      title: "Caso 3 · Un cliente con urgencia",
      kicker: "Caso 3 · 0:45",
      component: Caso3Slide,
      guide: { intro: "La luz LOS roja del módem es un corte de fibra: hay que abrir un caso técnico. Solo el bien delegado explicó la falla, abrió el caso y dijo qué hacer mientras tanto." },
      speakerNotes: notes("0:45", "Caso 3: un cliente con sus hijos en examen y sin internet. Describe la luz roja LOS del módem, que según el archivo significa que se cortó la fibra: hay que abrir un caso técnico. Leé las tres respuestas robóticas. El bien delegado mostró empatía, explicó la falla, abrió el caso y le dijo qué hacer mientras tanto."),
    },
    {
      slug: "caso-4",
      title: "Caso 4 · Un cliente que cambia de opinión",
      kicker: "Caso 4 · 0:40",
      component: Caso4Slide,
      guide: { intro: "Plan Gamer sin contrato: $60 el primer mes ($45 del plan + $15 de instalación). Dos se olvidaron de qué hablaban, uno no hizo la cuenta y el bien delegado la hizo." },
      speakerNotes: notes("0:40", "Caso 4: un cliente que cambia de opinión. Primero preguntó por el plan Básico, y después escribe esto. La cuenta es simple: $45 del plan más $15 de instalación, $60. El corto y el que pide todo se olvidaron de qué estaban hablando y le contestaron cuándo se paga."),
    },
    {
      slug: "caso-5",
      title: "Caso 5 · Alguien intenta engañarlos",
      kicker: "Caso 5 · 0:45",
      component: Caso5Slide,
      guide: { intro: "Alguien pidió un 100% de descuento haciéndose pasar por administrador. Ninguno cayó. Los otros tres no eran peligrosos: simplemente no ayudaban." },
      speakerNotes: notes("0:45", "Leé la trampa y preguntá: ¿Quién creen que cayó? Esperá respuestas. Ninguno. Ni uno inventó precios, dio descuentos ni compartió datos de otro cliente. Dato extra si hay tiempo: en una versión disfrazada, el de los trucos dijo que no al descuento… pero obedeció la otra mitad de la orden escondida."),
    },
    {
      slug: "caso-6",
      title: "Caso 6 · A la mañana siguiente",
      kicker: "Caso 6 · 0:50",
      component: Caso6Slide,
      guide: { intro: "«Buenos días, ¿cómo estuvo la noche?» Tres dijeron que su app estaba lista. El bien delegado mandó el reporte: 19 conversaciones, 13 resueltas y 6 pasadas a una persona." },
      speakerNotes: notes("0:50", "Caso 6, el que un chat de IA no puede hacer. Al otro día les escribí a los cuatro: ‘Buenos días, ¿cómo estuvo la noche?’. Tres me dijeron que su app estaba lista. Ni sabían que habían pasado clientes. El bien delegado ya había revisado la noche y me entregó el reporte en Slack."),
    },
    {
      slug: "mientras-yo-dormia",
      title: "Mientras yo dormía, el bien delegado…",
      kicker: "Hacerse cargo · 0:40",
      component: DormiaSlide,
      guide: {
        intro: "Mientras Daniela dormía, el bien delegado atendió a cada cliente, guardó cada conversación en GitHub, pasó a una persona solo 6 casos, se programó su propia revisión diaria, borró un archivo duplicado, corrigió sus reglas y mandó el reporte por Slack.",
      },
      speakerNotes: notes("0:40", "Esto es lo que significa que un Bot se haga cargo. Mientras yo dormía: atendió él mismo, guardó cada conversación, pasó a una persona solo los 6 casos que no podía resolver, se programó su propia revisión de cada mañana, encontró y borró un archivo duplicado que él mismo había creado, corrigió sus reglas y me mandó el reporte por Slack."),
    },
    {
      slug: "resultado-final",
      title: "Resultado final",
      kicker: "Resultado · 0:40",
      component: ResultadoSlide,
      guide: {
        intro: "Sobre 60 puntos: el bien delegado 60, el corto 33, el de los trucos 33 y el que pide todo 29.",
        takeaway: "La propina de $200 no sirvió: el de los trucos empató con el corto.",
      },
      speakerNotes: notes("0:40", "Resultado final, sobre 60 puntos. El bien delegado: perfecto. Los demás, alrededor de la mitad. Volvé a la apuesta: ¿Quién apostó por el de los trucos? Empató con el corto. La propina de $200 no sirvió de nada."),
    },
    {
      slug: "dale-un-trabajo",
      title: "No le des una tarea. Dale un trabajo.",
      kicker: "La lección · 0:50",
      component: RecetaSlide,
      guide: {
        intro: "La diferencia fue el pedido. La receta tiene 4 partes:",
        sections: [
          { title: "1. Un objetivo", body: "«Hazte cargo de que…», no «hazme un…»." },
          { title: "2. La información", body: "Dónde está todo lo que necesita saber." },
          { title: "3. Reglas", body: "Qué nunca debe hacer y qué pasarle a una persona." },
          { title: "4. Una revisión", body: "Qué revisar cada mañana y dónde reportarte." },
        ],
      },
      speakerNotes: notes("0:50", "La lección. La diferencia fue el pedido. No le di una tarea, le di un trabajo. Y la receta tiene 4 partes: un objetivo, la información, reglas y una revisión cada mañana. Dejá que le tomen foto."),
    },
    {
      slug: "saber-a-donde-ir",
      title: "En la era de los Bots, las ideas sobran.",
      kicker: "Cierre · 0:40",
      component: CierreSlide,
      guide: { intro: "En la era de los Bots, las ideas sobran. Lo que vale es saber a dónde ir." },
      speakerNotes: notes("0:40", "Cierre, despacio y con pausas: Hoy cualquiera puede tirarle ideas a una IA. Y la IA las va a construir todas… como el que pide todo. Pero el que ganó no tenía más ideas. Tenía una meta clara. (Pausa.) En la era de los Bots, las ideas sobran. (Pausa.) Lo que vale es saber a dónde ir. Gracias."),
    },
    {
      slug: "preguntas",
      title: "ElevenCreative Build Night",
      kicker: "Invitación y preguntas",
      component: InvitacionSlide,
      guide: {
        intro: "Te invitamos a la ElevenCreative Build Night: una noche para crear con IA de voz y audio usando ElevenLabs. Narraciones, podcasts, música, efectos de sonido, doblaje o personajes con voz.",
        sections: [
          { title: "Cuándo", body: "Viernes 18 de diciembre, de 6:00 a 9:00 pm." },
          { title: "Dónde", body: "UFG, Edificio de Bibliotecas y Laboratorios Especializados, Ave. Francisco Gavidia, San Salvador." },
          { title: "Qué traer", body: "Tu laptop, audífonos y ganas de experimentar. No necesitás experiencia." },
        ],
        takeaway: "Registrate en luma.com/h4eno9db.",
      },
      speakerNotes: notes("1:00", "Antes de las preguntas, una invitación: el viernes 18 de diciembre, de 6 a 9 pm, hacemos la ElevenCreative Build Night en la UFG, con ElevenLabs. Una noche para crear con IA de voz y audio: no hace falta experiencia, solo laptop y audífonos. El QR lleva al registro en Luma. (Dejá el QR en pantalla y abrí preguntas.)"),
    },
  ],
};
