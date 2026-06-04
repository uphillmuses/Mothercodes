import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import {
  Heart,
  Gift,
  Sparkles,
  BookHeart,
  Check,
  Music2,
  Mic,
  PencilLine,
  Disc3,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Reveal } from "@/components/site/Reveal";
import { CTA } from "@/components/site/CTA";
import { Logo } from "@/components/site/Logo";
import { ImagePlaceholder } from "@/components/site/ImagePlaceholder";
import { submitDiscoveryRequest, submitGuideSignup } from "@/lib/forms.functions";
import { BOOKING_URL, SPOTIFY_EMBED_URL, GUIDE_PDF_URL } from "@/lib/site-config";
import { cn } from "@/lib/utils";

/* ----------------------------------------------------------------- */
/* Small shared bits                                                 */
/* ----------------------------------------------------------------- */

function Eyebrow({ children, light }: { children: string; light?: boolean }) {
  return (
    <p
      className={cn(
        "mb-5 font-sans text-[0.68rem] uppercase tracking-luxe",
        light ? "text-ivory/65" : "text-gold",
      )}
    >
      {children}
    </p>
  );
}

/* ----------------------------------------------------------------- */
/* What is Mother Codes                                              */
/* ----------------------------------------------------------------- */

export function WhatIs() {
  return (
    <section id="what" className="bg-ivory px-6 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-2xl text-center">
        <Reveal>
          <Eyebrow>What is Mother Codes</Eyebrow>
          <h2 className="font-serif text-3xl leading-snug sm:text-4xl md:text-5xl">
            A song your child can grow up inside.
          </h2>
        </Reveal>
        <Reveal delay={120}>
          <div className="mt-8 space-y-5 font-sans text-base leading-relaxed text-muted-foreground sm:text-lg">
            <p>This is not a music lesson.</p>
            <p>
              This is a guided creative process where mothers discover what they
              want to say, shape it into a simple melody, and record a personal
              song for their child.
            </p>
            <p className="text-charcoal">
              No musical experience required. Only willingness.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- */
/* Why it matters                                                    */
/* ----------------------------------------------------------------- */

const reasons = [
  { icon: Heart, title: "Connection", body: "Express what lives in your heart." },
  {
    icon: Gift,
    title: "Legacy",
    body: "Leave a gift your child can return to throughout life.",
  },
  {
    icon: Sparkles,
    title: "Presence",
    body: "Slow down and listen to what wants to be spoken.",
  },
  {
    icon: BookHeart,
    title: "Memory",
    body: "Capture a moment in time before it disappears.",
  },
];

export function WhyItMatters() {
  return (
    <section className="bg-sand px-6 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-5xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow>Why it matters</Eyebrow>
          <h2 className="font-serif text-3xl leading-snug sm:text-4xl">
            Some things are too important to leave unsaid.
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-px overflow-hidden rounded-sm bg-border sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r, i) => (
            <Reveal as="article" key={r.title} delay={i * 90} className="bg-ivory">
              <div className="flex h-full flex-col items-center px-7 py-12 text-center">
                <r.icon
                  className="mb-6 h-7 w-7 text-gold"
                  strokeWidth={1.2}
                  aria-hidden="true"
                />
                <h3 className="font-serif text-2xl">{r.title}</h3>
                <p className="mt-3 font-sans text-sm leading-relaxed text-muted-foreground">
                  {r.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- */
/* The Process                                                       */
/* ----------------------------------------------------------------- */

const steps = [
  {
    n: "01",
    title: "Hearts Beat Wisdom",
    body: "We uncover what you most want your child to feel.",
  },
  {
    n: "02",
    title: "Attune to the Melody",
    body: "We shape your words into a simple melody.",
  },
  {
    n: "03",
    title: "Craft Your Sound",
    body: "We choose a musical world that supports your voice.",
  },
  {
    n: "04",
    title: "Record Your Voice",
    body: "We create a recording you can keep forever.",
  },
];

export function Process() {
  return (
    <section id="process" className="bg-ivory px-6 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-3xl">
        <Reveal className="text-center">
          <Eyebrow>The Process</Eyebrow>
          <h2 className="font-serif text-3xl leading-snug sm:text-4xl">
            A slow, gentle unfolding.
          </h2>
        </Reveal>
        <div className="relative mt-16 pl-10 sm:pl-16">
          <span className="absolute left-[5px] top-2 h-[calc(100%-1rem)] w-px bg-border sm:left-[7px]" />
          <div className="space-y-14">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 80} className="relative">
                <span className="absolute -left-10 top-1.5 h-3 w-3 rounded-full border border-gold bg-ivory sm:-left-16" />
                <p className="font-serif text-3xl text-gold/80">{s.n}</p>
                <h3 className="mt-1 font-serif text-2xl sm:text-3xl">{s.title}</h3>
                <p className="mt-2 max-w-md font-sans text-base leading-relaxed text-muted-foreground">
                  {s.body}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- */
/* Listen to a Mother Code                                           */
/* ----------------------------------------------------------------- */

export function Listen() {
  return (
    <section id="listen" className="bg-charcoal px-6 py-24 text-ivory sm:px-8 sm:py-32">
      <div className="mx-auto max-w-2xl text-center">
        <Reveal>
          <Eyebrow light>Listen to a Mother Code</Eyebrow>
          <h2 className="font-serif text-3xl leading-snug text-ivory sm:text-4xl">
            Hearing is believing.
          </h2>
          <p className="mx-auto mt-6 max-w-md font-sans text-base leading-relaxed text-ivory/70">
            A single song carries more than any words can. Take a quiet moment
            and listen to an example of what we create together.
          </p>
        </Reveal>
        <Reveal delay={120} className="mt-12">
          <div className="overflow-hidden rounded-sm shadow-2xl">
            <iframe
              title="Listen to a Mother Code"
              src={SPOTIFY_EMBED_URL}
              width="100%"
              height="352"
              frameBorder="0"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              className="block w-full"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- */
/* Who this is for                                                   */
/* ----------------------------------------------------------------- */

const calledTo = [
  "You are pregnant",
  "You are a mother",
  "You want to create something meaningful",
  "You feel emotions that don\u2019t fit into words",
  "You want a keepsake that lasts beyond childhood",
  "You don\u2019t consider yourself musical",
];

export function WhoFor() {
  return (
    <section className="bg-sage/25 px-6 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto grid max-w-5xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <ImagePlaceholder
            label="Mother in nature, soft light"
            ratio="4 / 5"
            tone="sage"
          />
        </Reveal>
        <div>
          <Reveal>
            <Eyebrow>Who this is for</Eyebrow>
            <h2 className="font-serif text-3xl leading-snug sm:text-4xl">
              You may feel called to this if&hellip;
            </h2>
          </Reveal>
          <ul className="mt-9 space-y-4">
            {calledTo.map((item, i) => (
              <Reveal as="li" key={item} delay={i * 70} className="flex items-start gap-4">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-gold/60">
                  <Check className="h-3.5 w-3.5 text-gold" strokeWidth={1.6} />
                </span>
                <span className="font-sans text-base leading-relaxed text-charcoal/90">
                  {item}
                </span>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- */
/* About Hilda                                                       */
/* ----------------------------------------------------------------- */

export function About() {
  return (
    <section id="about" className="bg-ivory px-6 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto grid max-w-5xl items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <Reveal className="order-2 lg:order-1">
          <Eyebrow>About Hilda</Eyebrow>
          <h2 className="font-serif text-3xl leading-snug sm:text-4xl">
            Music became medicine before it became my work.
          </h2>
          <div className="mt-7 space-y-5 font-sans text-base leading-relaxed text-muted-foreground">
            <p>
              I have been a songwriter since my teenage years, finding my way
              through violin, guitar and piano &mdash; using sound as a place of
              expression and intimacy long before I understood why.
            </p>
            <p>
              Over time I came to know music as a form of healing. Becoming a
              mother deepened my relationship with my own voice in ways I never
              expected, and singing became how I returned to myself and connected
              with my child.
            </p>
            <p>
              Today I guide mothers through a gentle creative process &mdash;
              helping them turn what they feel into a meaningful song for their
              child.
            </p>
          </div>
        </Reveal>
        <Reveal className="order-1 lg:order-2" delay={120}>
          <ImagePlaceholder
            label="Portrait of Hilda"
            ratio="4 / 5"
            tone="taupe"
          />
        </Reveal>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- */
/* What you receive                                                  */
/* ----------------------------------------------------------------- */

const receive = [
  { icon: Music2, title: "Your personal song", body: "Written with you, for your child." },
  { icon: Mic, title: "Recorded vocal version", body: "Your own voice, captured with care." },
  { icon: Disc3, title: "Light production", body: "A soft musical world around your song." },
  { icon: Music2, title: "Instrumental version", body: "To hum, play and return to." },
  { icon: PencilLine, title: "Lyric sheet", body: "Your words, beautifully kept." },
  { icon: Sparkles, title: "Personal creative process", body: "A journey guided gently, start to finish." },
];

export function WhatYouReceive() {
  return (
    <section className="bg-sand px-6 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-5xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow>What you receive</Eyebrow>
          <h2 className="font-serif text-3xl leading-snug sm:text-4xl">
            A keepsake made to last a lifetime.
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {receive.map((r, i) => (
            <Reveal as="article" key={r.title} delay={i * 70}>
              <div className="flex h-full flex-col rounded-sm border border-border bg-ivory px-7 py-9">
                <r.icon className="mb-5 h-6 w-6 text-gold" strokeWidth={1.2} aria-hidden="true" />
                <h3 className="font-serif text-xl">{r.title}</h3>
                <p className="mt-2 font-sans text-sm leading-relaxed text-muted-foreground">
                  {r.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- */
/* Testimonials                                                      */
/* ----------------------------------------------------------------- */

const testimonials = [
  {
    quote:
      "I didn\u2019t know I had this song inside me. Hearing my own voice sing it back felt like meeting a part of myself I\u2019d forgotten.",
    name: "Placeholder Name",
    role: "Mother of one",
  },
  {
    quote:
      "It was never about being a good singer. It was about finally saying the things I feel but could never find words for.",
    name: "Placeholder Name",
    role: "Expecting her first child",
  },
  {
    quote:
      "My daughter falls asleep to her song every night. It is the most precious thing I have ever made.",
    name: "Placeholder Name",
    role: "Mother of two",
  },
];

export function Testimonials() {
  return (
    <section className="bg-ivory px-6 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-5xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow>In their words</Eyebrow>
          <h2 className="font-serif text-3xl leading-snug sm:text-4xl">
            Mothers who felt seen.
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal as="figure" key={i} delay={i * 90}>
              <blockquote className="flex h-full flex-col rounded-sm border border-border bg-card px-8 py-10">
                <Logo className="mb-6 h-6 text-gold/70" />
                <p className="font-serif text-xl leading-relaxed text-charcoal/90">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <figcaption className="mt-7">
                  <span className="block font-sans text-sm text-charcoal">{t.name}</span>
                  <span className="font-sans text-xs uppercase tracking-wide-sm text-muted-foreground">
                    {t.role}
                  </span>
                </figcaption>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- */
/* Pricing                                                           */
/* ----------------------------------------------------------------- */

const pricingPoints = [
  "3\u20134 guided sessions",
  "60\u201390 minutes each",
  "Online worldwide, or in person in Bali",
];

export function Pricing() {
  return (
    <section className="bg-sage/25 px-6 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-xl text-center">
        <Reveal>
          <Eyebrow>Pricing</Eyebrow>
          <h2 className="font-serif text-3xl leading-snug sm:text-4xl">
            Pilot Offering
          </h2>
        </Reveal>
        <Reveal delay={120} className="mt-10">
          <div className="rounded-sm border border-border bg-ivory px-8 py-12">
            <ul className="space-y-3">
              {pricingPoints.map((p) => (
                <li
                  key={p}
                  className="flex items-center justify-center gap-3 font-sans text-base text-charcoal/90"
                >
                  <span className="h-1 w-1 rounded-full bg-gold" />
                  {p}
                </li>
              ))}
            </ul>
            <p className="mt-9 font-serif text-4xl text-charcoal sm:text-5xl">
              &euro;350&ndash;550
            </p>
            <p className="mx-auto mt-8 max-w-sm font-sans text-sm leading-relaxed text-muted-foreground">
              Book a discovery call to explore whether Mother Codes is right for
              you.
            </p>
            <CTA href={BOOKING_URL} external variant="solid" className="mt-7">
              Book a Discovery Call
            </CTA>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- */
/* Free lead magnet — guide signup form                             */
/* ----------------------------------------------------------------- */

export function LeadMagnet() {
  const submit = useServerFn(submitGuideSignup);
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setError("");
    const form = new FormData(e.currentTarget);
    try {
      const res = await submit({
        data: {
          name: String(form.get("name") || ""),
          email: String(form.get("email") || ""),
        },
      });
      if (res.ok) setStatus("done");
      else {
        setStatus("error");
        setError(res.error);
      }
    } catch {
      setStatus("error");
      setError("Please check your details and try again.");
    }
  }

  return (
    <section id="guide" className="bg-ivory px-6 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto grid max-w-5xl items-center gap-12 rounded-sm border border-border bg-sand/60 p-8 sm:p-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <Eyebrow>A free gift</Eyebrow>
          <h2 className="font-serif text-3xl leading-snug sm:text-4xl">
            The Mother Codes Reflection Guide
          </h2>
          <p className="mt-6 font-sans text-base leading-relaxed text-muted-foreground">
            A beautiful PDF with gentle prompts to help you discover what you most
            want to say to your child. Yours, with love.
          </p>
        </Reveal>

        <Reveal delay={120}>
          {status === "done" ? (
            <div className="rounded-sm border border-gold/40 bg-ivory px-7 py-10 text-center">
              <Logo className="mx-auto mb-4 h-7 text-gold" />
              <p className="font-serif text-2xl">Thank you.</p>
              <p className="mt-2 font-sans text-sm text-muted-foreground">
                Your guide is on its way. You can also open it below.
              </p>
              <CTA href={GUIDE_PDF_URL} external variant="outline" className="mt-6">
                Open the Guide
              </CTA>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-4">
              <div>
                <label htmlFor="g-name" className="sr-only">Name</label>
                <input
                  id="g-name"
                  name="name"
                  required
                  maxLength={100}
                  placeholder="Your name"
                  className="w-full rounded-sm border border-border bg-ivory px-4 py-3 font-sans text-sm text-charcoal outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-gold"
                />
              </div>
              <div>
                <label htmlFor="g-email" className="sr-only">Email</label>
                <input
                  id="g-email"
                  name="email"
                  type="email"
                  required
                  maxLength={255}
                  placeholder="Your email"
                  className="w-full rounded-sm border border-border bg-ivory px-4 py-3 font-sans text-sm text-charcoal outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-gold"
                />
              </div>
              {status === "error" && (
                <p className="font-sans text-xs text-destructive">{error}</p>
              )}
              <CTA type="submit" variant="solid" className="w-full">
                {status === "loading" ? "Sending\u2026" : "Send Me the Guide"}
              </CTA>
              <p className="text-center font-sans text-[0.7rem] text-muted-foreground">
                No spam, ever. Unsubscribe anytime.
              </p>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- */
/* FAQ                                                               */
/* ----------------------------------------------------------------- */

const faqs = [
  {
    q: "Do I need to be able to sing?",
    a: "Not at all. This is not about performance or being \u201cgood at singing.\u201d It is about your voice as it truly is. We move slowly and gently, at your pace.",
  },
  {
    q: "What if I have never written a song?",
    a: "Most mothers haven\u2019t. You don\u2019t need any experience \u2014 only a willingness to feel and to be guided. I help you shape your words and feelings into something simple and natural.",
  },
  {
    q: "Can I do this during pregnancy?",
    a: "Yes. Pregnancy is a beautiful time to create a song for your baby. Many mothers find it a meaningful way to connect before birth.",
  },
  {
    q: "Can we create a song after birth?",
    a: "Absolutely. Whether your child is newborn or older, it is never too late to give your feelings a voice.",
  },
  {
    q: "Can my partner be involved?",
    a: "If it feels right to you, yes. The process is yours to shape, and partners are welcome to take part in a way that feels natural.",
  },
  {
    q: "How long does the process take?",
    a: "The pilot offering is usually 3\u20134 sessions of 60\u201390 minutes, spread over a few weeks so there is space to feel and reflect between them.",
  },
];

export function Faq() {
  return (
    <section className="bg-sand px-6 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-2xl">
        <Reveal className="text-center">
          <Eyebrow>Questions</Eyebrow>
          <h2 className="font-serif text-3xl leading-snug sm:text-4xl">
            Gently answered.
          </h2>
        </Reveal>
        <Reveal delay={100} className="mt-12">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((f, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-border">
                <AccordionTrigger className="text-left font-serif text-lg hover:no-underline sm:text-xl">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="font-sans text-base leading-relaxed text-muted-foreground">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- */
/* Final CTA + contact (discovery) form + footer                    */
/* ----------------------------------------------------------------- */

export function FinalCta() {
  const submit = useServerFn(submitDiscoveryRequest);
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setError("");
    const form = new FormData(e.currentTarget);
    try {
      const res = await submit({
        data: {
          name: String(form.get("name") || ""),
          email: String(form.get("email") || ""),
          message: String(form.get("message") || ""),
        },
      });
      if (res.ok) setStatus("done");
      else {
        setStatus("error");
        setError(res.error);
      }
    } catch {
      setStatus("error");
      setError("Please check your details and try again.");
    }
  }

  return (
    <section id="book" className="relative overflow-hidden px-6 py-28 sm:px-8 sm:py-36">
      <div
        role="img"
        aria-label="Closing photograph — mother and child in golden light"
        className="absolute inset-0 bg-gradient-to-br from-taupe via-sand-deep to-sage/60"
      />
      <div className="absolute inset-0 bg-charcoal/45" />

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <Reveal>
          <Logo className="mx-auto mb-7 h-10 text-ivory/90" />
          <h2 className="font-serif text-4xl leading-tight text-ivory sm:text-5xl">
            Your voice is already carrying the song.
          </h2>
          <p className="mx-auto mt-5 max-w-md font-sans text-lg text-ivory/85">
            Mother Codes simply helps you hear it.
          </p>
          <CTA href={BOOKING_URL} external variant="solid" className="mt-9">
            Book Discovery Call
          </CTA>
        </Reveal>

        <Reveal delay={140} className="mx-auto mt-16 max-w-lg text-left">
          <div className="rounded-sm bg-ivory/95 p-7 backdrop-blur sm:p-9">
            <p className="text-center font-serif text-2xl text-charcoal">
              Prefer to write first?
            </p>
            <p className="mt-2 text-center font-sans text-sm text-muted-foreground">
              Send a message and Hilda will be in touch personally.
            </p>
            {status === "done" ? (
              <p className="mt-8 text-center font-serif text-xl text-charcoal">
                Thank you &mdash; your message has been received with care.
              </p>
            ) : (
              <form onSubmit={onSubmit} className="mt-7 space-y-4">
                <input
                  name="name"
                  required
                  maxLength={100}
                  placeholder="Your name"
                  aria-label="Your name"
                  className="w-full rounded-sm border border-border bg-ivory px-4 py-3 font-sans text-sm text-charcoal outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-gold"
                />
                <input
                  name="email"
                  type="email"
                  required
                  maxLength={255}
                  placeholder="Your email"
                  aria-label="Your email"
                  className="w-full rounded-sm border border-border bg-ivory px-4 py-3 font-sans text-sm text-charcoal outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-gold"
                />
                <textarea
                  name="message"
                  rows={4}
                  maxLength={2000}
                  placeholder="What would you like to create? (optional)"
                  aria-label="Your message"
                  className="w-full resize-none rounded-sm border border-border bg-ivory px-4 py-3 font-sans text-sm text-charcoal outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-gold"
                />
                {status === "error" && (
                  <p className="font-sans text-xs text-destructive">{error}</p>
                )}
                <CTA type="submit" variant="solid" className="w-full">
                  {status === "loading" ? "Sending\u2026" : "Send Message"}
                </CTA>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-charcoal px-6 py-14 text-ivory sm:px-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 text-center sm:flex-row sm:justify-between sm:text-left">
        <div className="flex items-center gap-3">
          <Logo className="h-7 text-ivory/85" />
          <span className="font-serif text-lg tracking-wide-sm">Mother Codes</span>
        </div>
        <p className="font-sans text-xs uppercase tracking-wide-sm text-ivory/55">
          A personal song, created by you, for your child
        </p>
        <p className="font-sans text-xs text-ivory/45">
          &copy; {new Date().getFullYear()} Mother Codes
        </p>
      </div>
    </footer>
  );
}
