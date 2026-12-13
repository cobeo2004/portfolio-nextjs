import Landscape from "@/components/home/Landscape";
import {
  FileText,
  GithubLogo,
  LinkedinLogo,
} from "@phosphor-icons/react/dist/ssr";
import { siteConfig } from "@/lib/data";
import ContactForm from "./ContactForm";
import CopyEmail from "./CopyEmail";

export function ContactLinks() {
  return (
    <>
      <CopyEmail email={siteConfig.email} />
      <div className="socials">
        <a
          className="btn btn-ghost-inv !h-[46px]"
          href={siteConfig.links.github}
          target="_blank"
          rel="noopener"
        >
          <GithubLogo className="ico" aria-hidden="true" /> GitHub
        </a>
        <a
          className="btn btn-ghost-inv !h-[46px]"
          href={siteConfig.links.linkedin}
          target="_blank"
          rel="noopener"
        >
          <LinkedinLogo className="ico" aria-hidden="true" /> LinkedIn
        </a>
        <a
          className="btn btn-ghost-inv !h-[46px]"
          href={siteConfig.links.cv}
          target="_blank"
          rel="noopener"
        >
          <FileText className="ico" aria-hidden="true" /> CV
        </a>
      </div>
    </>
  );
}

export default function ContactBand() {
  return (
    <section className="band" id="contact">
      <Landscape scene="night" />
      <div className="wrap">
        <div>
          <h2 className="display" data-split>
            Let&apos;s ship something real.
          </h2>
          <p className="lede">
            Need a full-stack, AI or forward deployed engineer, or an agent
            working inside your operations? I reply within two working days.
          </p>
          <ContactLinks />
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
