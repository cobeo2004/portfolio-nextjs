"use client";

import { ArrowRight, ArrowUpRight, ArrowsClockwise, ListBullets, SquaresFour } from "@phosphor-icons/react";
import clsx from "clsx";
import Image from "next/image";
import type React from "react";
import { useLayoutEffect, useRef, useState } from "react";
import TransitionLink from "@/components/navigation/TransitionLink";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { projectFilters, projectsData } from "@/lib/data";
import { Flip, gsap, prefersReducedMotion, ScrollTrigger } from "@/lib/gsap";
import type { TProject, TProjectFilter } from "@/types";

const toneClass = { cobalt: "t-cobalt", ink: "t-ink", soft: "t-soft" };
const PREVIEW_W = 380;
const PREVIEW_H = (PREVIEW_W * 10) / 16;

const ProjectMedia = ({ project }: { project: TProject }) => (
  <span
    className={clsx(
      "wthumb",
      project.thumb.kind === "tile" && ["type", toneClass[project.thumb.tone]],
    )}
  >
    {project.thumb.kind === "image" ? (
      <Image
        src={project.thumb.src}
        alt=""
        width={1280}
        height={800}
        sizes="(max-width: 960px) 100vw, 380px"
      />
    ) : (
      <>
        <b>{project.thumb.big}</b>
        <span>{project.thumb.small}</span>
      </>
    )}
  </span>
);

function ProjectPrint({ project }: { project: TProject }) {
  const [flipped, setFlipped] = useState(false);
  const title = project.title + (project.hl ?? "");
  return (
    <button
      className="project-print"
      type="button"
      aria-label={`Flip ${title} preview`}
      aria-describedby={flipped && project.thumb.kind === "tile" ? `preview-${project.slug}` : undefined}
      aria-pressed={flipped}
      onClick={() => setFlipped(!flipped)}
    >
      <span className="print-faces">
        <Image
          className="print-front"
          alt=""
          src={`/img/scene-${project.slug}.webp`}
          width={673}
          height={377}
          unoptimized
        />
        <span className="print-back" id={`preview-${project.slug}`} aria-hidden={!flipped}>
          <ProjectMedia project={project} />
        </span>
      </span>
      <span className="flip-label">
        <ArrowsClockwise aria-hidden="true" /> Flip
      </span>
    </button>
  );
}

const count = (key: TProjectFilter["key"]) =>
  key === "all"
    ? projectsData.length
    : projectsData.filter((p) => p.cats.includes(key)).length;

export default function WorkList() {
  const [filter, setFilter] = useState<TProjectFilter["key"]>("all");
  const [current, setCurrent] = useState(-1);
  const [gallery, setGallery] = useState(true);
  const [turnTo, setTurnTo] = useState<boolean | null>(null);
  const selectedGallery = turnTo ?? gallery;
  const canFloat = useMediaQuery(
    "(hover: hover) and (pointer: fine) and (min-width: 961px) and (prefers-reduced-motion: no-preference)",
  );
  const floating = !gallery && canFloat;
  const listRef = useRef<HTMLUListElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const filterState = useRef<Flip.FlipState | null>(null);
  const move = useRef<{
    x: (v: number) => void;
    y: (v: number) => void;
    r: (v: number) => void;
  } | null>(null);
  const lastX = useRef(0);
  const settle = useRef(0);

  useLayoutEffect(() => {
    const el = previewRef.current;
    if (!floating || !el) return;
    gsap.set(el, { scale: 0, opacity: 0 });
    move.current = {
      x: gsap.quickTo(el, "x", { duration: 0.6, ease: "power3" }),
      y: gsap.quickTo(el, "y", { duration: 0.6, ease: "power3" }),
      r: gsap.quickTo(el, "rotation", { duration: 0.5, ease: "power3" }),
    };
    return () => {
      window.clearTimeout(settle.current);
      move.current = null;
      gsap.killTweensOf(el);
    };
  }, [floating]);

  // Wipe the newly hovered project in over the previous one.
  useLayoutEffect(() => {
    const el = previewRef.current;
    if (!floating || !el || current < 0) return;
    const media = el.querySelectorAll<HTMLElement>(".wl-media");
    media.forEach((m, i) => (m.style.zIndex = i === current ? "2" : "1"));
    gsap.fromTo(
      media[current],
      { clipPath: "inset(100% 0% 0% 0%)" },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        duration: 0.55,
        ease: "expo.out",
        overwrite: true,
        onComplete: () =>
          media.forEach((m, i) => {
            if (i !== current) m.style.clipPath = "inset(100% 0% 0% 0%)";
          }),
      },
    );
  }, [current, floating]);

  const place = (x: number, y: number) => {
    const left =
      x + 28 + PREVIEW_W > window.innerWidth ? x - 28 - PREVIEW_W : x + 28;
    move.current?.x(left);
    move.current?.y(gsap.utils.clamp(12, window.innerHeight - PREVIEW_H - 12, y - PREVIEW_H / 2));
  };

  const show = (i: number) => {
    setCurrent(i);
    gsap.to(previewRef.current, {
      scale: 1,
      opacity: 1,
      duration: 0.4,
      ease: "back.out(1.6)",
      overwrite: "auto",
    });
  };

  const hide = () => {
    if (!floating) return;
    gsap.to(previewRef.current, {
      scale: 0.6,
      opacity: 0,
      duration: 0.3,
      ease: "power2.in",
      overwrite: "auto",
    });
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!floating) return;
    place(e.clientX, e.clientY);
    const dx = e.clientX - lastX.current;
    lastX.current = e.clientX;
    move.current?.r(gsap.utils.clamp(-10, 10, dx * 0.4));
    window.clearTimeout(settle.current);
    settle.current = window.setTimeout(() => move.current?.r(0), 90);
  };

  // Keyboard users get the same preview, parked beside the focused row.
  const onFocusRow = (i: number, e: React.FocusEvent<HTMLElement>) => {
    if (!floating) return;
    const r = e.currentTarget.getBoundingClientRect();
    place(r.right - PREVIEW_W - 220, r.top + r.height / 2);
    show(i);
  };

  const chooseFilter = (key: TProjectFilter["key"]) => {
    if (key === filter) return;
    if (listRef.current && turnTo === null && !prefersReducedMotion()) {
      filterState.current = Flip.getState(listRef.current.querySelectorAll(".wl-item"));
    }
    setFilter(key);
  };

  const chooseLayout = (next: boolean) => {
    if (next === selectedGallery) return;
    if (listRef.current) Flip.killFlipsOf(listRef.current.querySelectorAll(".wl-item"));
    if (next === gallery || prefersReducedMotion()) {
      setTurnTo(null);
      setGallery(next);
      return;
    }
    setTurnTo(next);
  };

  useLayoutEffect(() => {
    const sheet = sheetRef.current;
    if (turnTo === null || !sheet) return;
    const direction = turnTo ? 1 : -1;
    // Change the markup while the paper covers it. Neither layout is scaled.
    const ctx = gsap.context(() => {
      gsap.timeline({ onComplete: () => setTurnTo(null) })
        .fromTo(sheet,
          { xPercent: -115 * direction, skewX: -6 * direction, visibility: "visible" },
          { xPercent: 0, skewX: 0, duration: 0.25, ease: "power1.inOut" },
        )
        .from(".postmark", { scale: 1.5, opacity: 0, duration: 0.13, ease: "power2.in" }, 0.12)
        .call(() => setGallery(turnTo))
        .to(sheet, {
          xPercent: 115 * direction, skewX: 6 * direction,
          duration: 0.31, ease: "power1.inOut",
        }, "+=0.04");
    }, sheet);
    return () => ctx.revert();
  }, [turnTo]);

  useLayoutEffect(() => {
    const state = filterState.current;
    filterState.current = null;
    if (!state) {
      ScrollTrigger.refresh();
      return;
    }
    const transition = Flip.from(state, {
      duration: 0.6,
      ease: "expo.inOut",
      stagger: 0.025,
      absoluteOnLeave: true,
      scale: true,
      onEnter: (els) =>
        gsap.fromTo(
          els,
          { opacity: 0, x: -24 },
          { opacity: 1, x: 0, duration: 0.5 },
        ),
      onLeave: (els) => gsap.to(els, { opacity: 0, x: 24, duration: 0.3 }),
      onComplete: () => ScrollTrigger.refresh(),
    });
    return () => { transition.kill(); };
  }, [filter, gallery]);

  return (
    <section className="pb-24">
      <div className="wrap">
        <div className="work-controls">
          <div className="filters" role="group" aria-label="Filter projects">
            {projectFilters.map((f) => (
              <button
                key={f.key}
                className="fbtn"
                type="button"
                aria-pressed={filter === f.key}
                onClick={() => chooseFilter(f.key)}
              >
                {f.label} <b>{count(f.key)}</b>
              </button>
            ))}
          </div>
          <div className="work-views" role="group" aria-label="Project layout">
            <button type="button" aria-pressed={selectedGallery} onClick={() => chooseLayout(true)}>
              <SquaresFour aria-hidden="true" /> Gallery
            </button>
            <button type="button" aria-pressed={!selectedGallery} onClick={() => chooseLayout(false)}>
              <ListBullets aria-hidden="true" /> List
            </button>
          </div>
        </div>
        <div className="work-turn" aria-hidden="true">
          <div className="work-sheet" ref={sheetRef}>
            <i className="postmark">
              <svg viewBox="0 0 100 38" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M0 8 Q25 -4 50 8 T100 8 M0 19 Q25 7 50 19 T100 19 M0 30 Q25 18 50 30 T100 30" />
              </svg>
            </i>
          </div>
        </div>
        <ul
          ref={listRef}
          className={clsx("wlist", gallery && "gallery")}
          onPointerMove={onPointerMove}
          onPointerLeave={hide}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node)) hide();
          }}
        >
          {projectsData.map((project, i) => {
            const hidden = filter !== "all" && !project.cats.includes(filter);
            const body = (
              <>
                <span className="wl-num">{String(i + 1).padStart(2, "0")}</span>
                <span className="wl-main">
                  <span className="wl-title display">
                    {project.title}
                    {project.hl && <span className="hl">{project.hl}</span>}
                  </span>
                  <span className="wl-desc">{project.desc}</span>
                </span>
                <span className="wl-meta">{project.meta}</span>
                {project.link ? (
                  <span className="wl-go">
                    {project.link.label}
                    {project.link.external ? (
                      <ArrowUpRight className="ico" aria-hidden="true" />
                    ) : (
                      <ArrowRight className="ico" aria-hidden="true" />
                    )}
                  </span>
                ) : (
                  <span className="wl-go soon">Case study coming</span>
                )}
                {!gallery && !floating && (
                  <span className="wl-thumb" aria-hidden="true">
                    <ProjectMedia project={project} />
                  </span>
                )}
              </>
            );
            const rowProps = {
              className: "wl-row",
              onPointerEnter: (e: React.PointerEvent) => {
                if (!floating) return;
                // A page turn can reveal a row under a stationary pointer.
                place(e.clientX, e.clientY);
                show(i);
              },
              onFocus: (e: React.FocusEvent<HTMLElement>) => onFocusRow(i, e),
            };
            return (
              <li
                key={project.slug}
                className="wl-item"
                hidden={hidden}
              >
                {gallery && <ProjectPrint project={project} />}
                {!project.link ? (
                  <div {...rowProps}>{body}</div>
                ) : project.link.external ? (
                  <a
                    {...rowProps}
                    data-cursor="visit"
                    href={project.link.href}
                    target="_blank"
                    rel="noopener"
                  >
                    {body}
                  </a>
                ) : (
                  <TransitionLink
                    {...rowProps}
                    data-cursor="view"
                    href={project.link.href}
                  >
                    {body}
                  </TransitionLink>
                )}
              </li>
            );
          })}
        </ul>
        {floating && (
          <div className="wl-preview" ref={previewRef} aria-hidden="true">
            {projectsData.map((project) => (
              <div key={project.slug} className="wl-media">
                <ProjectMedia project={project} />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
