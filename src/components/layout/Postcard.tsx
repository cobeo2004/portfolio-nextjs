"use client";

import { ArrowClockwise } from "@phosphor-icons/react";
import { useState } from "react";

const scenes = {
  cottage: {
    art: "A bicycle outside a cottage in the summer hills",
    note: "I studied computer science at Swinburne. I speak Vietnamese and English, and I’ve pitched to judges at two national competitions.",
  },
  city: {
    art: "A rooftop workshop overlooking the city at sunset",
    note: "I like being in the room with the people who will use what I build, then owning the backend that keeps it standing.",
  },
  studio: {
    art: "A vintage microphone by an open studio window",
    note: "Most meeting bots only take notes, and the ones that talk interrupt. We wanted a teammate that knows when to speak.",
  },
  window: {
    art: "Letters by a lantern overlooking the valley at night",
    note: "Tell me what you’re working on. I reply within two working days.",
  },
};

export default function Postcard({ scene }: { scene: keyof typeof scenes }) {
  const [flipped, setFlipped] = useState(false);
  const { art, note } = scenes[scene];

  return (
    <div className="mailpiece" data-rise={scene === "studio" || scene === "window" ? "" : undefined}>
      <button
        type="button"
        className="tilt"
        aria-pressed={flipped}
        aria-label={flipped ? `Show illustration. ${note}` : `Flip postcard. ${art}`}
        onClick={() => setFlipped(!flipped)}
      >
        <span className="card-fold" aria-hidden="true">
          <span className="postcard">
            <span className={`print print-${scene}`} />
            <span className="flip-hint"><ArrowClockwise /> Flip postcard</span>
            <i className="postmark" />
          </span>
          <span className="postcard reverse">
            <span>{note}</span>
            <i className="signature" />
            <i className="postmark" />
          </span>
        </span>
      </button>
    </div>
  );
}
