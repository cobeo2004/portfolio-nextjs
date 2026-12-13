"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { Flight } from "@/components/icons/Plane";
import { navItems } from "@/lib/data";
import { gsap } from "@/lib/gsap";

const chapters: Record<string, string> = {
  home: "序章",
  about: "自己紹介",
  work: "作品集",
  case: "制作記録",
  contact: "お便り",
};

type TChapterTurnProps = {
  href: string | null;
  onFinish: (value: null) => void;
};

export default function ChapterTurn({ href, onFinish }: TChapterTurnProps) {
  const pathname = usePathname();
  const router = useRouter();
  const book = useRef<HTMLDivElement>(null);
  const origin = useRef(pathname);
  const destination = navItems.find((item) => item.href === href);

  useEffect(() => {
    if (!href) {
      origin.current = pathname;
      return;
    }
    const arrived = pathname !== origin.current;
    const scene = book.current!;
    const sheets = scene.querySelectorAll(".leaf");
    // Let the destination paint behind the illustration before peeling it away.
    if (arrived) {
      const tween = gsap.to(sheets, {
        xPercent: -126, rotation: -5, stagger: -0.085, duration: 0.6,
        delay: 0.48, ease: "power3.inOut", onComplete: () => onFinish(null),
      });
      return () => { tween.kill(); };
    }
    const tween = gsap.fromTo(sheets,
      { x: 0, xPercent: 126, rotation: 5 },
      { xPercent: 0, rotation: 0, stagger: 0.085, duration: 0.49,
        ease: "power3.inOut", onComplete: () => router.push(href) },
    );
    // A cancelled or failed navigation must never trap the reader behind the page.
    const timeout = window.setTimeout(() => onFinish(null), 5000);
    return () => {
      tween.kill();
      window.clearTimeout(timeout);
    };
  }, [href, pathname, router, onFinish]);

  return (
    <div ref={book} className={href ? "chapter turning" : "chapter"} aria-hidden="true">
      <div className="leaf flyleaf" />
      <div className="leaf illustrated">
        <div className="chapter-heading">
          <span lang="ja">{chapters[destination?.key ?? "home"]}</span>
          <strong>{destination?.title ?? "Home"}</strong>
          <i className="postmark" />
        </div>
        <Flight />
      </div>
    </div>
  );
}
