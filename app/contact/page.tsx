import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "../components/contact-form";
import { studioEmail } from "../lib/content";
import { Arrow } from "../components/brand";
import "../components/secondary.css";

export const metadata: Metadata = {
  title: "Custom inquiries & contact",
  description: "Request a custom digital product or discuss an existing Summit Sight product, creative project or collaboration. Prepare a structured email inquiry at your own pace.",
  alternates: { canonical: "/contact" },
  openGraph: {
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Summit Sight — Independent Creative Technology Studio" }],
    title: "Contact — Summit Sight",
    description: "Tell us what you would like to build, at your own pace.",
    url: "/contact",
  },
};

export default function Contact() {
  return (
    <main id="main">
      <section className="page-container page-intro">
        <p className="eyebrow">CUSTOM PRODUCTS & PROJECT INQUIRIES</p>
        <h1>Made for<br/><em>your idea.</em></h1>
        <p>Need something specific? Tell us about the digital product or creative project you have in mind. Prepare a brief and send it when you’re ready.</p>
      </section>
      <section className="page-container contact-layout">
        <aside className="contact-aside">
          <div>
            <p className="eyebrow">DIRECT TO SUMMIT SIGHT</p>
            <a className="contact-email" href={`mailto:${studioEmail}`}>{studioEmail} <Arrow diagonal/></a>
          </div>
          <div className="contact-aside-note">
            <h2>Explore first.</h2>
            <p>Visit the catalogue to discover available products and find their marketplace links and product details.</p>
            <Link className="text-link" href="/catalogue">Explore the catalogue <Arrow diagonal/></Link>
          </div>
          <div className="contact-aside-note">
            <h2>A little context helps.</h2>
            <p>Tell us the intended use, preferred platform or formats, and what you’d like to create. We can review your inquiry by email.</p>
            <Link className="text-link" href="/work">View the creative portfolio <Arrow diagonal/></Link>
          </div>
        </aside>
        <div className="contact-form-panel">
          <div className="contact-form-heading">
            <p className="eyebrow">YOUR BRIEF</p>
            <p>Prepare a draft below, then review and send it from your email app. This form does not send inquiries directly.</p>
          </div>
          <ContactForm/>
        </div>
      </section>
    </main>
  );
}
