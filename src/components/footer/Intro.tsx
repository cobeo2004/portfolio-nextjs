"use client";

const duration = 3400;

// This script follows the dialog in the initial HTML, before the homepage can paint.
const introBootScript = `
  if (location.pathname === "/" && !location.hash &&
      !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const intro = document.getElementById("intro");
    intro.showModal();
    const timer = setTimeout(() => intro.close(), ${duration});
    intro.addEventListener("close", () => clearTimeout(timer), { once: true });
  }
`;

export function ReplayIntro() {
  function replay() {
    const intro = document.querySelector<HTMLDialogElement>("#intro");
    if (!intro || intro.open) return;
    intro.showModal();
    const timer = window.setTimeout(() => intro.close(), duration);
    intro.addEventListener("close", () => window.clearTimeout(timer), { once: true });
  }

  return (
    <button className="lnk" type="button" onClick={replay}>Replay intro</button>
  );
}

export default function Intro() {
  return (
    <>
      <dialog
        id="intro"
        className="prologue"
        suppressHydrationWarning
        aria-label="Simon Nguyen, opening credits"
        data-lenis-prevent
      >
        <div className="drafting-table" aria-hidden="true">
          <div className="title-page">
            <span>Portfolio</span>
            <i className="signature" />
            <small>Melbourne, Australia</small>
            <i className="postmark" />
          </div>
          <i className="petal" /><i className="petal" /><i className="petal" />
        </div>
        <form method="dialog">
          <button type="submit">
            Skip intro <span aria-hidden="true">→</span>
          </button>
        </form>
      </dialog>
      <script dangerouslySetInnerHTML={{ __html: introBootScript }} />
    </>
  );
}
