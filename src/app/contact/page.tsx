import type { Metadata } from "next";
import AskInline from "@/components/chatbot/AskInline";
import { ContactLinks } from "@/components/contact/ContactBand";
import ContactForm from "@/components/contact/ContactForm";
import PageHead from "@/components/layout/PageHead";
import PageMotion from "@/components/motion/PageMotion";

export const metadata: Metadata = {
  title: "Contact",
  description: "Email Simon Nguyen, send a message, or ask his CV.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main className="contact-page">
      <PageHead
        scene="window"
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        title="Con"
        hl="tact"
      >
        <ContactLinks />
        <p className="lede">I reply within two working days.</p>
      </PageHead>
      <section className="band" id="contact-band" aria-labelledby="letter-title">
        <div className="wrap">
          <ContactForm stationery />
          <AskInline />
        </div>
      </section>
      <PageMotion />
    </main>
  );
}
