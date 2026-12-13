"use client";

import {
  ArrowElbowDownLeft,
  ArrowRight,
  MagnifyingGlass,
  Sparkle,
  X,
} from "@phosphor-icons/react";
import clsx from "clsx";
import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { useAskCV } from "@/hooks/useAskCV";
import { useSite } from "@/hooks/useSite";
import { suggestedQuestions } from "@/lib/data";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

type TItem =
  | { kind: "ask"; label: string; fallback?: string }
  | { kind: "jump"; label: string; href: string };

const jumps = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "Syncnapse case study", href: "/work/syncnapse" },
  { label: "About and experience", href: "/about" },
  { label: "Contact", href: "/contact" },
];

// Cmd/Ctrl+K: ask the CV assistant (streamed from /api/chat) or jump to a page.
export default function CommandPalette() {
  const { askOpen, closeAsk, navigate } = useSite();
  const { question, answer, status, note, ask, reset } = useAskCV();
  const [query, setQuery] = useState("");
  const [sel, setSel] = useState(0);
  const [answering, setAnswering] = useState(false);
  const rootRef = useRef<HTMLDialogElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const items = useMemo<TItem[]>(() => {
    const q = query.toLowerCase().trim();
    const asks: TItem[] = suggestedQuestions
      .filter((s) => !q || s.question.toLowerCase().includes(q))
      .map((s) => ({ kind: "ask", label: s.question, fallback: s.fallback }));
    const go: TItem[] = jumps
      .filter((j) => !q || j.label.toLowerCase().includes(q))
      .map((j) => ({ kind: "jump", ...j }));
    if (q && !asks.length) asks.push({ kind: "ask", label: query.trim() });
    return [...asks, ...go];
  }, [query]);

  useLayoutEffect(() => {
    const dialog = rootRef.current;
    const box = boxRef.current;
    if (!dialog || !box || (!askOpen && !dialog.open)) return;

    if (askOpen) {
      if (!dialog.open) dialog.showModal();
      inputRef.current?.focus({ preventScroll: true });
    }
    if (prefersReducedMotion()) {
      if (!askOpen) dialog.close();
      return;
    }

    const scene = gsap.context(() => {
      if (askOpen) {
        gsap.fromTo(dialog, { opacity: 0 }, { opacity: 1, duration: 0.25 });
        gsap.fromTo(
          box,
          { y: 18, scale: 0.98, opacity: 0 },
          { y: 0, scale: 1, opacity: 1, duration: 0.45, ease: "expo.out" },
        );
      } else {
        gsap.to(box, { y: -14, scale: 0.97, duration: 0.22, ease: "power2.in" });
        gsap.to(dialog, {
          opacity: 0,
          duration: 0.24,
          ease: "power1.in",
          onComplete: () => dialog.close(),
        });
      }
    });
    return () => scene.revert();
  }, [askOpen]);

  useLayoutEffect(() => {
    if (!askOpen) return;
    if (answering || sel === 0) {
      listRef.current?.scrollTo(0, 0);
      return;
    }
    listRef.current
      ?.querySelector('[aria-selected="true"]')
      ?.scrollIntoView({ block: "nearest" });
  }, [askOpen, sel, answering, query]);

  const run = (item: TItem) => {
    if (item.kind === "jump") {
      closeAsk();
      window.setTimeout(
        () => navigate(item.href),
        prefersReducedMotion() ? 0 : 200,
      );
      return;
    }
    setAnswering(true);
    ask(item.label, item.fallback);
  };

  const askItems = items.filter((i) => i.kind === "ask");
  const jumpItems = items.filter((i) => i.kind === "jump");

  return (
    <dialog
      ref={rootRef}
      className="cmdk"
      data-lenis-prevent
      aria-label="Ask my CV or find a page"
      onClose={() => {
        setQuery("");
        setSel(0);
        setAnswering(false);
        reset();
      }}
      onCancel={(e) => {
        e.preventDefault();
        closeAsk();
      }}
      onClick={(e) => e.target === e.currentTarget && closeAsk()}
    >
      <div className="cmdk-box" ref={boxRef}>
        <div className="cmdk-scene">
          <h2>Ask my <em>CV</em></h2>
        </div>
        <div className="cmdk-in">
          <MagnifyingGlass className="ico" aria-hidden="true" />
          <label className="sr" htmlFor="cmdkInput">
            Ask a question or jump to a section
          </label>
          <input
            ref={inputRef}
            id="cmdkInput"
            placeholder="Ask a question or search"
            autoComplete="off"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSel(0);
              setAnswering(false);
            }}
            onKeyDown={(e) => {
              if (answering) return;
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setSel((s) => Math.min(items.length - 1, s + 1));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setSel((s) => Math.max(0, s - 1));
              } else if (e.key === "Enter" && items[sel]) {
                e.preventDefault();
                run(items[sel]);
              }
            }}
          />
          <button type="button" className="cmdk-close" aria-label="Close" onClick={closeAsk}>
            <kbd>Esc</kbd>
            <X className="ico" aria-hidden="true" />
          </button>
        </div>
        <div
          className="cmdk-list"
          ref={listRef}
          role={answering ? undefined : "listbox"}
          aria-label="Suggestions"
        >
          {answering ? (
            <div className="ans" aria-live="polite">
              <div className="q">{question}</div>
              <div className={clsx("a", status === "streaming" && "caret")}>
                {answer || (status === "streaming" ? "" : " ")}
              </div>
              <div className="note">
                {note ||
                  "Answers come from my CV through a small RAG endpoint."}
              </div>
              <button
                className="ci"
                type="button"
                onClick={() => {
                  setAnswering(false);
                  inputRef.current?.focus();
                }}
              >
                <ArrowRight className="ico" aria-hidden="true" />
                Ask something else
              </button>
            </div>
          ) : (
            <>
              {askItems.length > 0 && <h5>{query.trim() ? "Ask" : "Suggested questions"}</h5>}
              {askItems.map((item) => {
                const i = items.indexOf(item);
                const free = !item.fallback;
                return (
                  <button
                    key={`a-${item.label}`}
                    className="ci"
                    type="button"
                    role="option"
                    aria-selected={i === sel}
                    onMouseEnter={() => setSel(i)}
                    onClick={() => run(item)}
                  >
                    <Sparkle className="ico" aria-hidden="true" />
                    {free ? `Ask: ${item.label}` : item.label}
                    <ArrowElbowDownLeft className="ico return-key" aria-hidden="true" />
                  </button>
                );
              })}
              {jumpItems.length > 0 && <h5>Pages</h5>}
              {jumpItems.map((item) => {
                const i = items.indexOf(item);
                return (
                  <button
                    key={`j-${item.label}`}
                    className="ci"
                    type="button"
                    role="option"
                    aria-selected={i === sel}
                    onMouseEnter={() => setSel(i)}
                    onClick={() => run(item)}
                  >
                    <ArrowRight className="ico" aria-hidden="true" />
                    {item.label}
                    <ArrowElbowDownLeft className="ico return-key" aria-hidden="true" />
                  </button>
                );
              })}
            </>
          )}
        </div>
      </div>
    </dialog>
  );
}
