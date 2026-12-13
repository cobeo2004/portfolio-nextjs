"use client";

import { ArrowLeft, ArrowRight, ArrowUpRight } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";
import { moreProjectsData, siteConfig } from "@/lib/data";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

// More projects as a sideways row you scroll yourself: swipe left or right on a trackpad,
// hold Shift and use the mouse wheel, drag on touch, or use the arrow buttons. Plain vertical
// scrolling over the row keeps scrolling the page.
export default function MoreProjects() {
  const trackRef = useRef<HTMLOListElement>(null);
  const progRef = useRef<HTMLElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const sync = () => {
      const max = track.scrollWidth - track.clientWidth;
      const p = max > 0 ? track.scrollLeft / max : 0;
      if (progRef.current) progRef.current.style.transform = `scaleX(${p})`;
      const start = track.scrollLeft <= 2;
      const end = track.scrollLeft >= max - 2;
      setEdges((prev) => prev.start === start && prev.end === end ? prev : { start, end });
    };

    // Shift + wheel and sideways trackpad swipes scroll the row. Handling them here also
    // stops the page's smooth scroll from turning them into vertical movement.
    const onWheel = (e: WheelEvent) => {
      const sideways = Math.abs(e.deltaX) > Math.abs(e.deltaY);
      if (e.ctrlKey || (!e.shiftKey && !sideways)) return;
      const delta = sideways ? e.deltaX : e.deltaY;
      if (!delta) return;
      e.preventDefault();
      e.stopPropagation();
      gsap.killTweensOf(track, "scrollLeft");
      // A snap point can turn even a tiny wheel delta into a whole card.
      track.style.scrollSnapType = "none";
      const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? track.clientWidth : 1;
      track.scrollLeft += delta * unit * 0.5;
    };

    const onTouchStart = () => {
      gsap.killTweensOf(track, "scrollLeft");
      track.style.removeProperty("scroll-snap-type");
    };

    sync();
    track.addEventListener("scroll", sync, { passive: true });
    track.addEventListener("wheel", onWheel, { passive: false });
    track.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      gsap.killTweensOf(track, "scrollLeft");
      track.removeEventListener("scroll", sync);
      track.removeEventListener("wheel", onWheel);
      track.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("resize", sync);
    };
  }, []);

  const step = (dir: 1 | -1) => {
    const track = trackRef.current;
    const card = track?.querySelector("li");
    if (!track || !card) return;
    track.style.scrollSnapType = "none";
    const stride = card.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap);
    const max = track.scrollWidth - track.clientWidth;
    gsap.to(track, {
      scrollLeft: gsap.utils.clamp(0, max, track.scrollLeft + dir * stride),
      duration: prefersReducedMotion() ? 0 : 0.7,
      ease: "power1.inOut",
      overwrite: "auto",
    });
  };

  return (
    <section className="hstrip-sec" aria-labelledby="more-projects">
      <div className="wrap hstrip-head">
        <h2 id="more-projects" className="display h2" data-split>
          More <span className="hl">projects</span>
        </h2>
        <div className="hstrip-ctl">
          <span className="meta">Shift + scroll, swipe, or use the arrows</span>
          <button
            className="sq"
            type="button"
            aria-label="Previous projects"
            aria-controls="more-projects-row"
            disabled={edges.start}
            onClick={() => step(-1)}
          >
            <ArrowLeft className="ico" aria-hidden="true" />
          </button>
          <button
            className="sq"
            type="button"
            aria-label="More projects"
            aria-controls="more-projects-row"
            disabled={edges.end}
            onClick={() => step(1)}
          >
            <ArrowRight className="ico" aria-hidden="true" />
          </button>
        </div>
      </div>
      <ol
        id="more-projects-row"
        ref={trackRef}
        className="hstrip"
        data-start={edges.start || undefined}
        data-end={edges.end || undefined}
      >
        {moreProjectsData.map((p, i) => (
          <li key={p.name}>
            <a
              className="hcard"
              data-cursor="visit"
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener"
            >
              <span className="hcard-top">
                <span className="meta">{p.year}</span>
                <span className="meta">
                  {String(i + 1).padStart(2, "0")} /{" "}
                  {String(moreProjectsData.length).padStart(2, "0")}
                </span>
              </span>
              <strong className="display">{p.name}</strong>
              <span className="hcard-desc">{p.desc}</span>
              <span className="hcard-go">
                On GitHub <ArrowUpRight className="ico" aria-hidden="true" />
              </span>
            </a>
          </li>
        ))}
      </ol>
      <div className="wrap" aria-hidden="true">
        <span className="hstrip-prog">
          <i ref={progRef} />
        </span>
      </div>
    </section>
  );
}
