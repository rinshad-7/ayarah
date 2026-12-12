import SubpageHeader from "../components/SubpageHeader";
import SiteFooter from "../components/SiteFooter";
import destinations from "../data/destinations";

export const metadata = {
  title: "Destinations",
  description:
    "Explore popular destinations and find ideas for your next Ayarah journey.",
};

export default function DestinationsPage() {
  return (
    <main className="subpage">
      <SubpageHeader activePage="destinations" />
      <section className="subpage-hero destinations-hero">
        <div className="subpage-hero-copy">
          <p className="eyebrow"><span /> PLACES TO FALL FOR</p>
          <h1>Explore all <em>destinations.</em></h1>
          <p>
            From slow island days to cultural city breaks, find a place that
            matches the way you love to travel.
          </p>
        </div>
      </section>

      <section className="subpage-content destination-list-section">
        <div className="destination-list-heading">
          <p className="eyebrow"><span /> YOUR NEXT SOMEWHERE</p>
          <h2>Popular places, <em>thoughtfully chosen.</em></h2>
        </div>
        <div className="destination-list-grid">
          {destinations.map((destination) => (
            <article className="destination-detail-card" key={destination.name}>
              <div
                className="destination-detail-photo"
                role="img"
                aria-label={destination.imageAlt}
                style={{ backgroundImage: `url("${destination.image}")` }}
              >
                <span>{destination.category}</span>
              </div>
              <div className="destination-detail-copy">
                <div className="destination-detail-title">
                  <div>
                    <h3>{destination.name}</h3>
                    <p>{destination.country}</p>
                  </div>
                  <span className="destination-detail-rating">★ {destination.rating}</span>
                </div>
                <p className="destination-description">{destination.description}</p>
                <div className="destination-detail-footer">
                  <span>Suggested stay: {destination.days}</span>
                  <a href="/#plan" aria-label={`Plan a trip to ${destination.name}`}>
                    Plan this trip <span aria-hidden="true">→</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
