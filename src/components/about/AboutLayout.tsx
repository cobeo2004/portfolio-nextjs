"use client";

import { TrainRegional } from "@phosphor-icons/react";
import type React from "react";
import { useLayoutEffect, useRef, useState } from "react";
import { prefersReducedMotion, ScrollTrigger } from "@/lib/gsap";

const sections = [
  { id: "overview", label: "Overview" },
  { id: "experience", label: "Experience" },
  { id: "awards", label: "Awards" },
  { id: "skills", label: "Skills" },
];

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [active, setActive] = useState(sections[0].id);
  const route = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const reduced = prefersReducedMotion();
    const triggers = sections.map(({ id }, index) => {
      const el = document.getElementById(id);
      if (!el) return null;
      return ScrollTrigger.create({
        trigger: el,
        start: "top 43%",
        end: "bottom 43%",
        onToggle: (self) => {
          if (self.isActive) setActive(id);
        },
        onUpdate: (self) => {
          if (reduced || !self.isActive) return;
          const progress = Math.min(1, (index + self.progress) / (sections.length - 1));
          route.current?.style.setProperty("--progress", String(progress));
        },
      });
    });
    return () => triggers.forEach((t) => t?.kill());
  }, []);

  return (
    <div className="wrap about-layout">
      <nav className="ix" aria-label="On this page" ref={route}>
        <span className="rail" aria-hidden="true">
          <TrainRegional weight="fill" />
        </span>
        {sections.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={active === id ? "location" : undefined}
          >
            <span className="ix-line" aria-hidden="true" />
            {label}
          </a>
        ))}
      </nav>
      <div className="about-main">{children}</div>
    </div>
  );
}
