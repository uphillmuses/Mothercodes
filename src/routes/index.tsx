import { createFileRoute } from "@tanstack/react-router";

import { Header } from "@/components/site/Header";
import { Hero } from "@/components/sections/Hero";
import {
  WhatIs,
  WhyItMatters,
  Process,
  Listen,
  WhoFor,
  About,
  WhatYouReceive,
  Testimonials,
  Pricing,
  LeadMagnet,
  Faq,
  FinalCta,
  Footer,
} from "@/components/sections/Sections";

const TITLE = "Mother Codes — A personal song, created by you, for your child";
const DESCRIPTION =
  "Mother Codes is a guided creative process for mothers and mothers-to-be to shape their feelings into a meaningful, personal song for their child. No musical experience required.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="bg-ivory text-charcoal">
      <Header />
      <main>
        <Hero />
        <WhatIs />
        <WhyItMatters />
        <Process />
        <Listen />
        <WhoFor />
        <About />
        <WhatYouReceive />
        <Testimonials />
        <Pricing />
        <LeadMagnet />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
