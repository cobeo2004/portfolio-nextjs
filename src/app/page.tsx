import Image from "next/image";
import Experience from "@/components/about/Experience";
import Landscape from "@/components/home/Landscape";
import { siteConfig } from "@/lib/data";
import ContactBand from "@/components/contact/ContactBand";
import Facts from "@/components/home/Facts";
import Hero from "@/components/home/Hero";
import Manifesto from "@/components/home/Manifesto";
import Marquee from "@/components/home/Marquee";
import Teaser from "@/components/home/Teaser";
import WorkStack from "@/components/home/WorkStack";
import PageMotion from "@/components/motion/PageMotion";
import Collective from "@/components/work/Collective";

export default function Home() {
  return (
    <main>
      <Hero />
      <section id="about">
        <Landscape scene="cottage" />
        <div className="wrap introduction">
          {siteConfig.portrait && (
            <div className="snapshot">
              <Image {...siteConfig.portrait} alt={siteConfig.portrait.alt} sizes="(max-width: 720px) 65vw, 340px" />
            </div>
          )}
          <div data-rise>
            <h2 className="display h2">Hi, I&apos;m Simon</h2>
            <p>I build agents on solid backends.</p>
            <p>Full-stack engineer at Plus Also Studios in Melbourne, building
              Unicorn, an AI campaign production platform. I ship AI into real
              operations, from the first workshop to on-prem: models reason, plain
              code checks the rules, and a person signs off.</p>
            <p className="meta">Now · {siteConfig.now}</p>
          </div>
        </div>
      </section>
      <Marquee />
      <Facts />
      <Manifesto />
      <Landscape scene="station" />
      <Experience />
      <Landscape scene="city" />
      <WorkStack />
      <Collective />
      <Teaser />
      <ContactBand />
      <PageMotion />
    </main>
  );
}
