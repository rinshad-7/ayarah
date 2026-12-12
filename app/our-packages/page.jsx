import SubpageHeader from "../components/SubpageHeader";
import SiteFooter from "../components/SiteFooter";

export const metadata = {
  title: "Our Packages",
  description: "Explore curated holiday packages by Ayarah Travel Solutions.",
};

const packages = [
  {
    name: "Island Escapes",
    places: "Bali, Phuket, Maldives",
    description: "Slow beach days, turquoise water, and memorable stays.",
  },
  {
    name: "Culture & Cities",
    places: "Kyoto, Lisbon, Marrakech",
    description: "Historic streets, local flavours, and distinctive experiences.",
  },
  {
    name: "Nature Retreats",
    places: "Ubud, Swiss Alps, Patagonia",
    description: "Green landscapes, mountain air, and room to unwind.",
  },
];

export default function PackagesPage() {
  return (
    <main className="subpage">
      <SubpageHeader activePage="packages" />
      <section className="subpage-hero packages-hero">
        <div className="subpage-hero-copy">
          <p className="eyebrow"><span /> CURATED HOLIDAYS</p>
          <h1>Find a journey that feels <em>yours.</em></h1>
          <p>Explore popular themes and let us tailor the details around you.</p>
        </div>
      </section>

      <section className="subpage-content">
        <div className="package-grid">
          {packages.map((travelPackage) => (
            <article className="package-card" key={travelPackage.name}>
              <span className="package-category">{travelPackage.places}</span>
              <h2>{travelPackage.name}</h2>
              <p>{travelPackage.description}</p>
              <a
                className="subpage-link"
                href={`https://wa.me/919961612182?text=${encodeURIComponent(`Hello Ayarah Travel Solutions, I would like to know more about the ${travelPackage.name} package.`)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Enquire on WhatsApp
              </a>
            </article>
          ))}
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
