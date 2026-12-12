import SubpageHeader from "../components/SubpageHeader";
import SiteFooter from "../components/SiteFooter";

export const metadata = {
  title: "About Us",
  description: "Learn about Ayarah Travel Solutions and our approach to thoughtful journeys.",
};

export default function AboutUsPage() {
  return (
    <main className="subpage">
      <SubpageHeader activePage="about" />
      <section className="subpage-hero about-hero">
        <div className="subpage-hero-copy">
          <p className="eyebrow"><span /> ABOUT AYARAH</p>
          <h1>Travel with more <em>meaning.</em></h1>
          <p>
            Ayarah Travel Solutions creates thoughtful journeys shaped around
            your pace, interests, and most memorable moments.
          </p>
        </div>
      </section>

      <section className="subpage-content">
        <div className="about-grid">
          <div>
            <p className="eyebrow"><span /> OUR STORY</p>
            <h2>Journeys that feel <em>personal.</em></h2>
          </div>
          <div className="about-copy">
            <p>
              We believe the right trip does more than take you somewhere new.
              It brings you closer to the places, people, and moments you will
              remember long after you return home.
            </p>
            <p>
              From first ideas to the final itinerary, Ayarah helps you plan
              relaxed, well-curated holidays with care and attention to detail.
            </p>
            <a className="subpage-link" href="/our-packages">Explore our packages</a>
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
