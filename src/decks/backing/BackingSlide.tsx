import { OtterArt } from "../kit/layouts";
import { HalftoneMark } from "./HalftoneMark";
import "./backing.css";

/**
 * Otter (30cqw) + 4cqw gap + mark (18cqw) = 52cqw, centered: 24cqw clear on each
 * side. The mark's box keeps its 278×324 ratio and the otter's 6cqw top line.
 */
const MARK_AREA = { left: 0.58, top: 6 / 56.25, width: 0.18, height: (18 * 324) / 278 / 56.25 };

/**
 * Photo backing: Devin's otter and the Ai Labs mark, printed as the ailabs.sv
 * hero's live halftone, as one group in the middle with a short gap between
 * them, high on the screen so the people in front don't cover it, and wide
 * clear space on both sides.
 */
export function BackingSlide() {
  return (
    <section className="slide-canvas dv-slide bk-slide" data-slide-theme="dark" aria-label="Devin · Ai Labs">
      {/* Always dark: an almost-black backing, whatever the theme toggle says. */}
      <HalftoneMark src="/brand/ailabs/ailabs-iso.svg" area={MARK_AREA} />
      {/* 505×717 illustration: 30cqw wide is 42.6cqw tall; same 6cqw top line as the mark. */}
      <OtterArt x={24} y={6} w={30} d={1} />
    </section>
  );
}
