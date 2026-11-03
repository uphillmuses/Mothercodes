import { createFileRoute } from "@tanstack/react-router";

import { Hero } from "@/components/sections/Hero";
import {
  GiftLegacy,
  WhatThisIs,
  Journey,
  Listen,
  WhatYouReceive,
  CalledPractical,
  VoiceBand,
  Testimonials,
  About,
  LeadMagnet,
  Faq,
  BeginYourSong,
  Footer,
} from "@/components/sections/Sections";

const TITLE = "Mother Codes — A personal song, created by you, for your child";
const DESCRIPTION =
  "Mother Codes is a sacred, guided process for mothers and mothers-to-be to turn what they feel into a meaningful, personal song for their child. No musical experience needed — only willingness.";
const KEYWORDS =
  "mother codes, personal song for baby, song for my child, motherhood song, pregnancy song, lullaby writing, guided songwriting for mothers, meaningful baby gift, music for mothers, The Music Atelier";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "keywords", content: KEYWORDS },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { property: "og:site_name", content: "Mother Codes" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Mother Codes",
          serviceType: "Guided songwriting for mothers",
          description: DESCRIPTION,
          provider: {
            "@type": "Organization",
            name: "The Music Atelier",
            url: "https://www.themusicatelier.art",
          },
          areaServed: "Worldwide (online) and Bali (in person)",
          audience: {
            "@type": "Audience",
            audienceType: "Mothers and mothers-to-be",
          },
          offers: {
            "@type": "Offer",
            priceCurrency: "EUR",
            price: "350",
            description: "Pilot offering — 3–4 sessions of 60–90 minutes.",
          },
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="bg-ivory text-charcoal">
      <main>
        <Hero />
        <GiftLegacy />
        <WhatThisIs />
        <Journey />
        <Listen />
        <WhatYouReceive />
        <CalledPractical />
        <VoiceBand />
        <Testimonials />
        <About />
        <LeadMagnet />
        <Faq />
        <BeginYourSong />
      </main>
      <Footer />
    </div>
  );
}
