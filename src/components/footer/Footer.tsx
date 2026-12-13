import { ReplayIntro } from "./Intro";
import TransitionLink from "@/components/navigation/TransitionLink";
import WizardToggle from "@/components/wizard/WizardToggle";
import { navItems, siteConfig } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="end-credits">
      <div className="valley" aria-hidden="true" />
      <div className="lanterns" aria-hidden="true">
        {Array.from({ length: 22 }, (_, i) => (
          <i key={i} style={{ left: `${(i * 41) % 100}%`, bottom: `${(i * 17) % 29}%`, animationDelay: `-${i * .75}s` }} />
        ))}
      </div>
      <div className="wrap">
        <div className="foot">
          <div>
            <TransitionLink className="brand mb-3.5" href="/">
              <i className="postmark" aria-hidden="true" />
              Simon Nguyen
            </TransitionLink>
            <p>
              Full-stack and AI engineer in Melbourne. Agents, RAG
              and voice systems on backends that hold up.
            </p>
          </div>
          <div>
            <h4>Site</h4>
            {navItems.map((item) => (
              <TransitionLink key={item.key} href={item.href}>
                {item.title}
              </TransitionLink>
            ))}
          </div>
          <div>
            <h4>Elsewhere</h4>
            <a
              href={siteConfig.links.collective}
              target="_blank"
              rel="noopener"
            >
              House of Imaginaries
            </a>
            <a href={siteConfig.links.github} target="_blank" rel="noopener">
              GitHub
            </a>
            <a href={siteConfig.links.linkedin} target="_blank" rel="noopener">
              LinkedIn
            </a>
            <a href={siteConfig.links.cv} target="_blank" rel="noopener">
              CV
            </a>
          </div>
          <div>
            <h4>Extras</h4>
            <ReplayIntro />
            <WizardToggle />
            <p className="mt-1.5 !text-[13px]">
              Or type <kbd>accio</kbd> anywhere.
            </p>
          </div>
        </div>
        <a className="back-up" href="#page-start">Back to top ↑</a>
      </div>
    </footer>
  );
}
