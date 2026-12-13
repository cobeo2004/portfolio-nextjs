import { Flight } from "@/components/icons/Plane";
import TransitionLink from "@/components/navigation/TransitionLink";
import Postcard from "./Postcard";
import Crumbs, { type TCrumb } from "./Crumbs";

type TPageHeadProps = {
  crumbs: TCrumb[];
  scene: "city" | "cottage" | "studio" | "window";
  title: string;
  hl: string;
  children?: React.ReactNode;
};

export default function PageHead({
  crumbs,
  scene,
  title,
  hl,
  children,
}: TPageHeadProps) {
  return (
    <section className={`page-head head-${scene}`}>
      <div className="title-scene">
        {scene === "city" && (
          <>
            <div className="harbour" aria-hidden="true" data-par="-5" />
            <Flight drift={-12} />
          </>
        )}
        {scene === "cottage" && (
          <div className="summer-valley" aria-hidden="true" data-par="-5" />
        )}
        {scene === "window" && (
          <div className="postal-coast" aria-hidden="true" data-par="-4">
            <i className="beacon" />
            <i className="lantern" />
          </div>
        )}
        <Crumbs items={crumbs} />
        <h1 className="display" data-kinetic>
          {title}
          <span className="hl">{hl}</span>
        </h1>
        {scene === "cottage" && (
          <div className="photo-line">
            <svg viewBox="0 0 1000 80" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 1 Q500 151 1000 1" vectorEffect="non-scaling-stroke" />
            </svg>
            <a className="print-photo tram" href="#experience">
              <span /> Experience ↓
            </a>
            <button className="print-photo portrait" type="button" popoverTarget="souvenir" aria-label="Open Simon Nguyen’s postcard">
              <span /> Simon Nguyen
            </button>
            <TransitionLink className="print-photo workspace" href="/work">
              <span /> My work →
            </TransitionLink>
          </div>
        )}
        {scene === "window" && (
          <a className="airmail" href="#write">
            <span className="airmail-note">Write a letter ↓</span>
            <span className="airmail-fold" aria-hidden="true" />
            <span className="postmark" aria-hidden="true" />
          </a>
        )}
        {scene === "studio" && (
          <div className="studio-recording">
            <div className="sound-wave" aria-hidden="true">
              {Array.from({ length: 80 }, (_, i) => (
                <i key={i} style={{ height: `${12 + (i * 37) % 83}%`, animationDelay: `-${i * 0.17}s` }} />
              ))}
            </div>
            <Postcard scene={scene} />
          </div>
        )}
      </div>
      <div className="wrap">
        {scene !== "studio" && (
          <>
            <button type="button" className="postal-seal" popoverTarget="souvenir" aria-label="Open postcard">
              <i className="postmark" aria-hidden="true" /> Open postcard
            </button>
            <div id="souvenir" popover="auto" aria-label="Postcard" role="group">
              <Postcard scene={scene} />
              <button
                type="button"
                className="close-sheet"
                popoverTarget="souvenir"
                popoverTargetAction="hide"
                aria-label="Close postcard"
              >
                ×
              </button>
            </div>
          </>
        )}
        {children}
      </div>
    </section>
  );
}
