"use client";

import { ArrowDown, ArrowDownRight, DownloadSimple, EnvelopeSimple, GithubLogo, LinkedinLogo, MapPin } from "@phosphor-icons/react";
import { useRef, useState } from "react";
import { useSite } from "@/hooks/useSite";
import Plane from "@/components/icons/Plane";
import { siteConfig } from "@/lib/data";
import { prefersReducedMotion } from "@/lib/gsap";

function Soundtrack() {
  const music = useRef<HTMLAudioElement>(null);
  const wind = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  async function toggle() {
    const song = music.current;
    const breeze = wind.current;
    if (!song || !breeze) return;
    if (!song.paused) {
      song.pause();
      breeze.pause();
      return;
    }
    song.volume = 0.32;
    breeze.volume = 0.45;
    setFailed(false);
    try {
      await Promise.all([song.play(), breeze.play()]);
    } catch {
      song.pause();
      breeze.pause();
      setFailed(true);
    }
  }

  return (
    <>
      <audio ref={music} preload="none" loop src="/assets/music/song/your-gaze-crespucular.mp3"
        onPlaying={() => setPlaying(true)} onPause={() => {
          wind.current?.pause();
          setPlaying(false);
        }} />
      <audio ref={wind} preload="none" loop src="/assets/audio/meadow.mp3" />
      <button type="button" className="soundtrack" aria-pressed={playing} onClick={toggle}>
        <span aria-hidden="true"><i /><i /><i /><i /><i /></span>
        {failed ? "Retry sound" : playing ? "Sound on" : "Sound off"}
      </button>
    </>
  );
}

export default function Hero() {
  const { wizard } = useSite();
  const { links, role, city } = siteConfig;
  return (
    <section id="top" className="meadow" onPointerMove={(event) => {
      if (event.pointerType !== "mouse" || prefersReducedMotion()) return;
      const { style, clientWidth } = event.currentTarget;
      const x = event.clientX / clientWidth - 0.5;
      style.setProperty("--wind", `${x * 24}deg`);
      style.setProperty("--glide", `${x * 55}px`);
      style.setProperty("--lift", `${(event.clientY / innerHeight - 0.5) * 44}px`);
    }}>
      <div className="sky" data-par="-10" aria-hidden="true" />
      <div className="breeze" aria-hidden="true">
        {Array.from({ length: 10 }, (_, i) => (
          <i key={i} style={{ top: `${12 + (i * 37) % 80}%`, animationDelay: `-${i * 3.7}s` }} />
        ))}
      </div>
      <button className="launch" type="button" aria-label="Fly the paper plane"
        onClick={(event) => {
          if (prefersReducedMotion()) {
            document.getElementById("about")?.scrollIntoView();
            return;
          }
          const plane = event.currentTarget.querySelector("svg")!;
          if (plane.getAnimations().length) return;
          plane.animate([
            { transform: "none" },
            { transform: "translate(-32vw,-14vh) rotate(12deg)", offset: 0.32 },
            { transform: "translate(-90vw,0) rotate(-35deg)", offset: 0.52 },
            { transform: "translate(85vw,12vh) scale(.4)", offset: 0.521 },
            { transform: "translate(24vw,-7vh) scale(.75)", offset: 0.8 },
            { transform: "none" },
          ], { duration: 3400, easing: "ease-in-out" });
        }}>
        <Plane />
      </button>
      <div className="grass" aria-hidden="true">
        {Array.from({ length: 74 }, (_, i) => (
          <i key={i} style={{ height: `${16 + (i * 47) % 53}%`, animationDelay: `-${i * 0.14}s` }} />
        ))}
      </div>
      <div className="opening">
        <p className="location"><MapPin /> {city}, Australia</p>
        <h1>Simon <em>Nguyen</em></h1>
        <p className="profession">{role}</p>
        <div className="opening-actions">
          <a className="btn magnetic" href="#work">View work <ArrowDownRight className="ico" /></a>
          <a className="cv-link" href={links.cv} download>Download CV <DownloadSimple className="ico" /></a>
        </div>
      </div>
      <div className="opening-foot">
        {wizard ? <span /> : <Soundtrack />}
        <a className="explore" href="#about"><ArrowDown /> Scroll to explore</a>
        <div>
          <a href={links.github} aria-label="GitHub"><GithubLogo /></a>
          <a href={links.linkedin} aria-label="LinkedIn"><LinkedinLogo /></a>
          <a href={`mailto:${siteConfig.email}`} aria-label="Email Simon"><EnvelopeSimple /></a>
        </div>
      </div>
    </section>
  );
}
