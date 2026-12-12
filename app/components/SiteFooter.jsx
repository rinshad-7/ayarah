import Image from "next/image";

const pageLinks = [
  { label: "Home", href: "/" },
  { label: "Destinations", href: "/destinations" },
  { label: "Our packages", href: "/our-packages" },
  { label: "About us", href: "/about-us" },
  { label: "Contact us", href: "/contact-us" },
];

export default function SiteFooter() {
  return (
    <footer className="site-footer" id="contact">
      <div className="footer-top">
        <a className="footer-brand" href="/" aria-label="Ayarah Travel home">
          <Image
            src="/ayarah-logo-light.png"
            alt="Ayarah Travel Solutions"
            width={3000}
            height={700}
            className="brand-logo"
          />
        </a>
        <p>Thoughtful journeys. Lasting stories.</p>
      </div>

      <nav className="footer-navigation" aria-label="Footer navigation">
        {pageLinks.map((link) => (
          <a href={link.href} key={link.href}>{link.label}</a>
        ))}
      </nav>

      <div className="footer-bottom">
        <div className="footer-contact-links">
          <a className="email-link" href="tel:+919961612182">+91 99616 12182</a>
          <a className="email-link" href="mailto:travelwithayarah@gmail.com">
            travelwithayarah@gmail.com
          </a>
          <a
            className="instagram-link"
            href="https://www.instagram.com/ayarahtravelsolutions?lqvp=MWo2N2FxcXNud3FwMw=="
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram
          </a>
        </div>
        <span>© {new Date().getFullYear()} Ayarah Travel Solutions</span>
      </div>
    </footer>
  );
}
