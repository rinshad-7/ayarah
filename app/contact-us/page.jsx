import SubpageHeader from "../components/SubpageHeader";
import SiteFooter from "../components/SiteFooter";

export const metadata = {
  title: "Contact Us",
  description: "Contact Ayarah Travel Solutions by phone, email, or Instagram.",
};

export default function ContactUsPage() {
  return (
    <main className="subpage">
      <SubpageHeader activePage="contact" />
      <section className="subpage-hero contact-hero">
        <div className="subpage-hero-copy">
          <p className="eyebrow"><span /> GET IN TOUCH</p>
          <h1>Let&apos;s plan your <em>next journey.</em></h1>
          <p>Contact Ayarah Travel Solutions and tell us where you would like to go.</p>
        </div>
      </section>

      <section className="subpage-content">
        <div className="contact-grid">
          <a className="contact-card" href="tel:+919961612182">
            <span className="contact-label">Call or WhatsApp</span>
            <strong>+91 99616 12182</strong>
          </a>
          <a className="contact-card" href="mailto:travelwithayarah@gmail.com">
            <span className="contact-label">Email</span>
            <strong>travelwithayarah@gmail.com</strong>
          </a>
          <a
            className="contact-card"
            href="https://www.instagram.com/ayarahtravelsolutions?lqvp=MWo2N2FxcXNud3FwMw=="
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="contact-label">Instagram</span>
            <strong>@ayarahtravelsolutions</strong>
          </a>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
