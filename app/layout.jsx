import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://ayarahtravel.com"),
  title: {
    default: "Ayarah Travel | Find your kind of somewhere",
    template: "%s | Ayarah Travel",
  },
  description:
    "Discover remarkable places, plan thoughtful getaways, and find your next favourite destination with Ayarah Travel Solutions.",
  keywords: [
    "Ayarah Travel",
    "travel destinations",
    "holiday packages",
    "travel planning",
    "favourite places",
  ],
  openGraph: {
    title: "Ayarah Travel | Find your kind of somewhere",
    description:
      "Thoughtful trips, beautiful places, and a little more wonder in every journey.",
    url: "https://ayarahtravel.com",
    siteName: "Ayarah Travel",
    type: "website",
    images: [
      {
        url: "https://images.unsplash.com/photo-1530789253388-582c481c54b0?auto=format&fit=crop&w=1200&q=85",
        width: 1200,
        height: 630,
        alt: "A sunlit tropical destination",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ayarah Travel | Find your kind of somewhere",
    description: "Thoughtful trips, beautiful places, and a little more wonder.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const travelBusiness = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  name: "Ayarah Travel Solutions",
  description:
    "Discover remarkable places and plan thoughtful getaways with Ayarah Travel Solutions.",
  url: "https://ayarahtravel.com",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(travelBusiness) }}
        />
      </body>
    </html>
  );
}
