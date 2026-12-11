"use client";

import Image from "next/image";
import { useMemo, useState } from "react";

const destinations = [
  {
    name: "Ubud",
    country: "Bali, Indonesia",
    category: "Nature",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=900&q=85",
    days: "5 days",
    rating: "4.9",
    imageAlt: "Lush green rice terraces in Ubud, Bali",
  },
  {
    name: "Bali",
    country: "Indonesia",
    category: "Coastal",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=85",
    days: "6 days",
    rating: "4.9",
    imageAlt: "Tropical beach and turquoise water in Bali, Indonesia",
  },
  {
    name: "Phuket",
    country: "Thailand",
    category: "Coastal",
    image:
      "https://images.unsplash.com/photo-1504214208698-ea1916a2195a?auto=format&fit=crop&w=900&q=85",
    days: "5 days",
    rating: "4.8",
    imageAlt: "Tropical island scenery in Phuket, Thailand",
  },
  {
    name: "Amalfi Coast",
    country: "Italy",
    category: "Coastal",
    image:
      "https://images.unsplash.com/photo-1533587851505-d119e13fa0d7?auto=format&fit=crop&w=900&q=85",
    days: "6 days",
    rating: "4.8",
    imageAlt: "Colourful villages along the Amalfi coastline",
  },
  {
    name: "Kyoto",
    country: "Japan",
    category: "Culture",
    image:
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=900&q=85",
    days: "4 days",
    rating: "4.9",
    imageAlt: "Traditional wooden street in Kyoto, Japan",
  },
  {
    name: "Swiss Alps",
    country: "Switzerland",
    category: "Nature",
    image:
      "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=900&q=85",
    days: "7 days",
    rating: "5.0",
    imageAlt: "Mountain peaks and alpine lake in Switzerland",
  },
  {
    name: "Maldives",
    country: "Maldives",
    category: "Coastal",
    image:
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=900&q=85",
    days: "6 days",
    rating: "4.9",
    imageAlt: "Aerial view of turquoise water and island villas in the Maldives",
  },
  {
    name: "Reykjavik",
    country: "Iceland",
    category: "Adventure",
    image:
      "https://images.unsplash.com/photo-1476610182048-b716b8518aae?auto=format&fit=crop&w=900&q=85",
    days: "5 days",
    rating: "4.8",
    imageAlt: "Dramatic Icelandic landscape beneath a bright sky",
  },
  {
    name: "Marrakech",
    country: "Morocco",
    category: "Culture",
    image:
      "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=900&q=85",
    days: "4 days",
    rating: "4.8",
    imageAlt: "Warmly coloured architecture in Marrakech, Morocco",
  },
  {
    name: "Patagonia",
    country: "Chile",
    category: "Nature",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=85",
    days: "8 days",
    rating: "5.0",
    imageAlt: "Snow-capped peaks in the Patagonia mountain range",
  },
  {
    name: "Lisbon",
    country: "Portugal",
    category: "Culture",
    image:
      "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?auto=format&fit=crop&w=900&q=85",
    days: "4 days",
    rating: "4.7",
    imageAlt: "Historic street and colourful tiled buildings in Lisbon",
  },
];

const categories = ["All places", "Coastal", "Nature", "Culture", "Adventure"];
const placeSuggestions = [
  "New York, USA",
  "London, UK",
  "Singapore",
  "Dubai, UAE",
  "Tokyo, Japan",
  "Bali, Indonesia",
  "Phuket, Thailand",
  "Bangkok, Thailand",
  "Amalfi Coast, Italy",
  "Kyoto, Japan",
  "Swiss Alps, Switzerland",
  "Maldives",
  "Reykjavik, Iceland",
  "Marrakech, Morocco",
  "Patagonia, Chile",
  "Lisbon, Portugal",
];

function Icon({ name, size = 20, filled = false }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  if (name === "pin") {
    return (
      <svg {...common}>
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </svg>
    );
  }
  if (name === "calendar") {
    return (
      <svg {...common}>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M16 3v4M8 3v4M3 10h18" />
      </svg>
    );
  }
  if (name === "users") {
    return (
      <svg {...common}>
        <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="10" cy="7" r="4" />
        <path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    );
  }
  if (name === "arrow") {
    return (
      <svg {...common}>
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    );
  }
  if (name === "heart") {
    return (
      <svg
        {...common}
        fill={filled ? "currentColor" : "none"}
        strokeWidth={filled ? 0 : 1.8}
      >
        <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
      </svg>
    );
  }
  if (name === "star") {
    return (
      <svg {...common} fill="currentColor" strokeWidth={0}>
        <path d="m12 2.5 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9L12 2.5Z" />
      </svg>
    );
  }
  if (name === "swap") {
    return (
      <svg {...common}>
        <path d="m16 3 4 4-4 4M4 7h16M8 21l-4-4 4-4M20 17H4" />
      </svg>
    );
  }
  if (name === "instagram") {
    return (
      <svg {...common}>
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" strokeWidth="0" />
      </svg>
    );
  }
  if (name === "mail") {
    return (
      <svg {...common}>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  );
}

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("All places");
  const [showFavorites, setShowFavorites] = useState(false);
  const [favorites, setFavorites] = useState(["Kyoto"]);
  const [from, setFrom] = useState("New York, USA");
  const [to, setTo] = useState("Bali, Indonesia");
  const [travelDate, setTravelDate] = useState("");
  const [travelers, setTravelers] = useState("2");
  const [tripNotice, setTripNotice] = useState("");

  const visibleDestinations = useMemo(
    () =>
      destinations.filter((destination) => {
        const categoryMatches =
          activeCategory === "All places" ||
          destination.category === activeCategory;
        const favoritesMatch =
          !showFavorites || favorites.includes(destination.name);
        return categoryMatches && favoritesMatch;
      }),
    [activeCategory, favorites, showFavorites],
  );

  function toggleFavorite(name) {
    setFavorites((current) =>
      current.includes(name)
        ? current.filter((favorite) => favorite !== name)
        : [...current, name],
    );
  }

  function planTrip(event) {
    event.preventDefault();
    if (!Number.isInteger(Number(travelers)) || Number(travelers) < 1) {
      setTripNotice("Enter a valid number of travellers (at least 1).");
      return;
    }

    const origin = from.trim();
    const destination = to.trim();
    if (!origin || !destination) {
      setTripNotice("Enter both your departure and destination.");
      return;
    }
    if (origin.toLowerCase() === destination.toLowerCase()) {
      setTripNotice("Choose two different places to start planning your trip.");
      return;
    }

    const message = [
      "Hello Ayarah Travel Solutions, I would like to plan a trip.",
      "",
      `From: ${origin}`,
      `To: ${destination}`,
      `Travel date: ${travelDate || "Flexible"}`,
      `Travellers: ${travelers}`,
      "",
      "Please share the available options and a quote.",
    ].join("\n");
    window.location.assign(
      `https://wa.me/919961612182?text=${encodeURIComponent(message)}`,
    );
  }

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#" aria-label="Ayarah Travel home">
          <Image
            src="/ayarah-logo.png"
            alt="Ayarah Travel Solutions"
            width={3000}
            height={700}
            priority
            className="brand-logo"
          />
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a className="nav-active" href="#discover">Discover</a>
          <a href="#destinations">Destinations</a>
          <a href="#about">Our story</a>
        </nav>
        <a className="header-cta" href="#plan">
          Plan a trip <Icon name="arrow" size={17} />
        </a>
        <a className="mobile-menu" href="#destinations" aria-label="View destinations">
          <Icon name="menu" size={23} />
        </a>
      </header>

      <section className="hero" id="discover" aria-labelledby="hero-title">
        <div className="hero-image" />
        <div className="hero-shade" />
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow"><span /> THE WORLD, A LITTLE CLOSER</p>
          <h1 id="hero-title">
            Find your kind
            <br />
            of <em>somewhere.</em>
          </h1>
          <p className="hero-description">
            Thoughtful trips, beautiful places, and a little more wonder in every journey.
          </p>
          <a href="#destinations" className="hero-link">
            Find your next escape <Icon name="arrow" size={18} />
          </a>
        </div>
        <div className="hero-caption">
          <span className="caption-line" />
          <span>Somewhere in the Indonesian archipelago</span>
        </div>
        <div className="hero-index">01 <span>/</span> 04</div>

        <form className="trip-search" id="plan" onSubmit={planTrip}>
          <div className="search-field location-field">
            <label htmlFor="from">From</label>
            <div className="input-with-icon">
              <Icon name="pin" size={19} />
              <input
                id="from"
                name="from"
                type="text"
                list="place-suggestions"
                value={from}
                onChange={(event) => setFrom(event.target.value)}
                placeholder="City or airport"
                autoComplete="off"
                required
              />
            </div>
          </div>
          <button
            className="swap-button"
            type="button"
            aria-label="Swap departure and destination"
            onClick={() => {
              setFrom(to);
              setTo(from);
            }}
          >
            <Icon name="swap" size={17} />
          </button>
          <div className="search-field location-field">
            <label htmlFor="to">To</label>
            <div className="input-with-icon">
              <Icon name="pin" size={19} />
              <input
                id="to"
                name="to"
                type="text"
                list="place-suggestions"
                value={to}
                onChange={(event) => setTo(event.target.value)}
                placeholder="Where to?"
                autoComplete="off"
                required
              />
            </div>
          </div>
          <div className="search-field date-field">
            <label htmlFor="travel-date">When</label>
            <div className="input-with-icon">
              <Icon name="calendar" size={18} />
              <input
                id="travel-date"
                name="travel-date"
                type="date"
                aria-label="Travel date"
                value={travelDate}
                onChange={(event) => setTravelDate(event.target.value)}
              />
            </div>
          </div>
          <div className="search-field guests-field">
            <label htmlFor="travellers">Travellers</label>
            <div className="input-with-icon">
              <Icon name="users" size={19} />
              <input
                id="travellers"
                name="travellers"
                type="number"
                value={travelers}
                onChange={(event) => setTravelers(event.target.value)}
                min="1"
                step="1"
                inputMode="numeric"
                required
              />
            </div>
          </div>
          <button className="search-submit" type="submit" aria-label="Search trips">
            <span>Find a trip</span>
            <Icon name="arrow" size={19} />
          </button>
          {tripNotice && (
            <p className="trip-notice" role="status">
              {tripNotice}
            </p>
          )}
          <datalist id="place-suggestions">
            {placeSuggestions.map((place) => (
              <option value={place} key={place} />
            ))}
          </datalist>
        </form>
      </section>

      <section className="destinations-section section-wrap" id="destinations">
        <div className="section-heading">
          <div>
            <p className="eyebrow"><span /> MADE FOR YOUR MOMENT</p>
            <h2>Places to <em>fall for.</em></h2>
          </div>
          <a className="text-link" href="#destinations">
            Explore all destinations <Icon name="arrow" size={17} />
          </a>
        </div>

        <div className="destination-controls">
          <div className="tabs" role="tablist" aria-label="Destination filters">
            <button
              type="button"
              role="tab"
              aria-selected={!showFavorites}
              className={!showFavorites ? "tab selected" : "tab"}
              onClick={() => setShowFavorites(false)}
            >
              Explore
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={showFavorites}
              className={showFavorites ? "tab selected" : "tab"}
              onClick={() => setShowFavorites(true)}
            >
              <Icon name="heart" size={15} filled={showFavorites} /> Favourites
              <span className="favorite-count">{favorites.length}</span>
            </button>
          </div>
          <div className="category-list" aria-label="Filter by destination type">
            {categories.map((category) => (
              <button
                type="button"
                key={category}
                className={activeCategory === category ? "category active" : "category"}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {visibleDestinations.length ? (
          <div className="destination-grid">
            {visibleDestinations.map((destination, index) => {
              const isFavorite = favorites.includes(destination.name);
              return (
                <article className="destination-card" key={destination.name}>
                  <a
                    className="destination-photo"
                    href="#plan"
                    aria-label={`Plan a trip to ${destination.name}`}
                  >
                    <Image
                      src={destination.image}
                      alt={destination.imageAlt}
                      fill
                      sizes="(max-width: 700px) 90vw, (max-width: 1100px) 45vw, 25vw"
                      className="destination-image"
                      priority={index === 0}
                    />
                    <span className="photo-tag">{destination.category}</span>
                  </a>
                  <button
                    type="button"
                    className={isFavorite ? "favorite-button is-favorite" : "favorite-button"}
                    onClick={() => toggleFavorite(destination.name)}
                    aria-label={`${isFavorite ? "Remove" : "Add"} ${destination.name} ${isFavorite ? "from" : "to"} favourites`}
                    aria-pressed={isFavorite}
                  >
                    <Icon name="heart" size={17} filled={isFavorite} />
                  </button>
                  <div className="destination-info">
                    <div className="destination-title">
                      <div>
                        <h3>{destination.name}</h3>
                        <p>{destination.country}</p>
                      </div>
                      <span className="rating"><Icon name="star" size={14} /> {destination.rating}</span>
                    </div>
                    <div className="destination-meta">
                      <span>{destination.days}</span>
                      <a href="#plan" aria-label={`Plan a trip to ${destination.name}`}>
                        <Icon name="arrow" size={17} />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="empty-favorites">
            <span className="empty-heart"><Icon name="heart" size={23} /></span>
            <h3>No places saved just yet</h3>
            <p>Tap the heart on a destination to keep it close for later.</p>
            <button type="button" className="text-link" onClick={() => setShowFavorites(false)}>
              Find a place to love <Icon name="arrow" size={16} />
            </button>
          </div>
        )}
      </section>

      <section className="story-section" id="about">
        <div className="story-image" role="img" aria-label="A quiet tropical beach at golden hour" />
        <div className="story-copy">
          <p className="eyebrow"><span /> TRAVEL, WITH A LITTLE MORE MEANING</p>
          <h2>The best journeys feel like <em>you.</em></h2>
          <p>
            We believe the right trip does more than take you somewhere new. It brings you closer to the people, places, and moments you&apos;ll remember long after you&apos;re home.
          </p>
          <a className="story-link" href="#plan">Let&apos;s make it yours <Icon name="arrow" size={18} /></a>
        </div>
        <div className="story-note"><span>Curated with care</span><strong>Since 2016</strong></div>
      </section>

      <footer className="site-footer">
        <a className="footer-brand" href="#" aria-label="Ayarah Travel home">
          <Image src="/ayarah-logo-light.png" alt="Ayarah Travel Solutions" width={3000} height={700} className="brand-logo" />
        </a>
        <p>Thoughtful journeys. Lasting stories.</p>
        <a
          className="instagram-link"
          href="https://www.instagram.com/ayarahtravelsolutions?lqvp=MWo2N2FxcXNud3FwMw=="
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Follow Ayarah Travel Solutions on Instagram"
        >
          <Icon name="instagram" size={17} />
          <span>@ayarahtravelsolutions</span>
        </a>
        <a
          className="email-link"
          href="mailto:travelwithayarah@gmail.com"
          aria-label="Email Ayarah Travel Solutions"
        >
          <Icon name="mail" size={17} />
          <span>travelwithayarah@gmail.com</span>
        </a>
        <span>© {new Date().getFullYear()} Ayarah Travel Solutions</span>
      </footer>
    </main>
  );
}
