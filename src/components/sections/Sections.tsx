import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import jungleMist from "@/assets/photos/jungle-mist.png.asset.json";
import jungleLeaves from "@/assets/photos/jungle-leaves.png.asset.json";
import jungleValley from "@/assets/photos/jungle-valley.png.asset.json";
import jungleWaterfall from "@/assets/photos/jungle-waterfall.png.asset.json";
import guidePdf from "@/assets/guide/mother-codes-reflection-guide.pdf.asset.json";
import { Reveal } from "@/components/site/Reveal";
import { CTA } from "@/components/site/CTA";
import { Logo } from "@/components/site/Logo";
import { Photo } from "@/components/site/Photo";
import stillWater from "@/assets/photos/photo-46.jpg";
import bellyWater from "@/assets/photos/photo-299.jpg";
import babyFoot from "@/assets/photos/felix-515.jpg";
import gardenMother from "@/assets/photos/felix-292.jpg";
import poolMother from "@/assets/photos/felix-501.jpg";
import grassMother from "@/assets/photos/felix-352.jpg";
import {
  submitDiscoveryRequest,
  submitGuideSignup,
} from "@/lib/forms.functions";
import { WHATSAPP_URL } from "@/lib/site-config";
import { SPOTIFY_EMBED_URL, WEBSITE_LABEL, WEBSITE_URL } from "@/lib/site-config";
import { cn } from "@/lib/utils";

/* ----------------------------------------------------------------- */
/* Small shared bits                                                 */
/* ----------------------------------------------------------------- */

function Flower({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("h-5 w-5", className)}
      fill="currentColor"
      aria-hidden="true"
    >
      {Array.from({ length: 8 }).map((_, i) => (
        <ellipse
          key={i}
          cx="12"
          cy="5.5"
          rx="2"
          ry="4.5"
          transform={`rotate(${i * 45} 12 12)`}
        />
      ))}
      <circle cx="12" cy="12" r="1.8" fill="var(--ivory)" />
    </svg>
  );
}

function Eyebrow({ children, className }: { children: string; className?: string }) {
  return (
    <p
      className={cn(
        "mb-6 font-sans text-[0.66rem] uppercase tracking-luxe text-gold",
        className,
      )}
    >
      {children}
    </p>
  );
}

/* ----------------------------------------------------------------- */
/* Your voice is a gift and a legacy                                 */
/* ----------------------------------------------------------------- */

export function GiftLegacy() {
  return (
    <section id="about-song" className="bg-ivory">
      <div className="mx-auto grid max-w-6xl items-stretch lg:grid-cols-2">
        <Reveal className="flex flex-col justify-center px-6 py-20 sm:px-10 lg:py-28">
          <h2 className="font-serif text-3xl leading-[1.15] text-gold sm:text-4xl">
            Your voice and words are a gift and a legacy for your child and
            generations to come
          </h2>
          <div className="mt-10 space-y-6 font-sans text-[0.95rem] leading-relaxed text-charcoal/85">
            <p>
              You may be a mother, or becoming one.
              <br />
              There are things you feel for your child that don&rsquo;t fully fit
              into words.
            </p>
            <p>
              The way you hold them.
              <br />
              The way you watch them sleep.
              <br />
              The quiet promises you make without speaking.
              <br />
              This offering is a space to give those feelings a voice.
            </p>
            <p>
              To shape them into a song
              <br />
              you can return to, again and again.
            </p>
            <p className="font-serif text-lg italic text-charcoal">
              You are the medicine, Your voice is the key.
              <br />
              Motherhood is the portal.
              <br />
              Your song is a Jewel.
            </p>
          </div>
        </Reveal>
        <Reveal delay={120} className="relative min-h-[60vh]">
          <Photo
            src={stillWater}
            alt="Mother-to-be resting in still water with her eyes closed"
            ratio="3 / 4"
            rounded={false}
            className="h-full"
          />
          <Flower className="absolute right-6 top-6 h-6 w-6 text-ivory/90" />
        </Reveal>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- */
/* What this is                                                      */
/* ----------------------------------------------------------------- */

const whatSteps = [
  { lead: "discover", rest: " what you want to say to your child" },
  { lead: "shape those words", rest: " into a simple, natural melody" },
  {
    lead: "record your voice",
    rest: " in a way that feels safe and real, and together,",
  },
  { lead: "we create a song", rest: " that belongs to you" },
];

export function WhatThisIs() {
  return (
    <section
      id="what"
      className="relative overflow-hidden bg-sand px-6 py-24 sm:px-10 sm:py-32"
    >
      <Flower className="absolute right-6 top-10 h-6 w-6 text-ivory/80" />
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <h2 className="font-serif text-3xl text-gold sm:text-4xl">What this is</h2>
        </Reveal>
        <Reveal delay={100} className="mt-10 space-y-6 font-sans text-[0.95rem] leading-relaxed text-charcoal/85">
          <p>
            This is not a music lesson.
            <br />
            This is not about performing or being &ldquo;good at singing.&rdquo;
          </p>
          <p>This is a guided, gentle process where you:</p>
          <ul className="space-y-3">
            {whatSteps.map((s) => (
              <li key={s.lead}>
                <span className="font-semibold text-charcoal">{s.lead}</span>
                {s.rest}
              </li>
            ))}
          </ul>
          <p className="font-serif text-xl italic text-charcoal">
            A song your child will grow up inside.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- */
/* The journey                                                       */
/* ----------------------------------------------------------------- */

const journey = [
  {
    n: "1.",
    title: "Hearts beat wisdom",
    lines: [
      "We begin with a quiet conversation.",
      "What do you want your child to feel, always? What did you need when you were small?",
      "We gather words, emotions, fragments of truth.",
    ],
    photo: jungleMist,
    alt: "Mist drifting over a quiet green mountain valley",
    position: "center 30%",
  },
  {
    n: "2.",
    title: "Attune to the melody",
    lines: [
      "We gently bring melody to your words.",
      "Simple. Repetitive. Natural.",
      "Something your body can remember without effort.",
    ],
    photo: jungleLeaves,
    alt: "Soft green jungle leaves catching gentle light",
    position: "center",
  },
  {
    n: "3.",
    title: "Craft your sound",
    lines: [
      "We choose the musical world of your song.",
      "Soft piano, guitar, or minimal textures.",
      "Nothing overwhelming. Just what supports your voice.",
    ],
    photo: jungleValley,
    alt: "Morning mist rising through a lush rainforest valley",
    position: "center 45%",
  },
  {
    n: "4.",
    title: "Record your voice",
    lines: [
      "You sing your song.",
      "Not perfectly. But honestly.",
      "We record it and shape it into a piece you can keep forever.",
    ],
    photo: jungleWaterfall,
    alt: "A jungle waterfall flowing over dark rocks",
    position: "center 40%",
  },
];

export function Journey() {
  return (
    <section id="process" className="bg-ivory">
      <div className="px-6 pt-24 pb-10 sm:px-10 sm:pt-32">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <Reveal>
            <h2 className="font-serif text-3xl text-gold sm:text-4xl">The journey</h2>
          </Reveal>
          <Flower className="h-6 w-6 text-gold" />
        </div>
      </div>
      <div className="grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
        {journey.map((step, i) => (
          <Reveal
            as="article"
            key={step.n}
            delay={i * 90}
            className="relative flex min-h-[28rem] flex-col justify-center overflow-hidden bg-sand-deep px-8 py-16 text-center sm:min-h-[30rem]"
          >
            <img
              src={step.photo.url}
              alt={step.alt}
              loading="lazy"
              decoding="async"
              style={{ objectPosition: step.position }}
              className="absolute inset-0 h-full w-full object-cover"
            />
            {/* Calm scrim: keeps the photo present, the words in focus */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-charcoal/50 via-charcoal/35 to-charcoal/65"
            />
            <div className="relative z-10 text-ivory">
              <p className="font-serif text-2xl text-ivory/80">{step.n}</p>
              <h3 className="mt-2 font-serif text-2xl drop-shadow-[0_1px_12px_oklch(0.33_0.012_70/0.55)]">
                {step.title}
              </h3>
              <div className="mt-6 space-y-4 font-sans text-sm leading-relaxed text-ivory/90">
                {step.lines.map((l) => (
                  <p key={l}>{l}</p>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- */
/* Listen to a Mother Code                                           */
/* ----------------------------------------------------------------- */

export function Listen() {
  return (
    <section id="listen" className="bg-charcoal px-6 py-24 text-ivory sm:px-10 sm:py-32">
      <div className="mx-auto max-w-2xl text-center">
        <Reveal>
          <Eyebrow className="text-gold/80">Listen to a Mother Code</Eyebrow>
          <h2 className="font-serif text-3xl text-ivory sm:text-4xl">
            Hearing is believing.
          </h2>
          <p className="mx-auto mt-6 max-w-md font-sans text-[0.95rem] leading-relaxed text-ivory/70">
            A single song carries more than any words can. Take a quiet moment and
            listen to the sound of what we create together.
          </p>
        </Reveal>
        <Reveal delay={120} className="mt-12">
          <div className="overflow-hidden rounded-sm shadow-2xl">
            <iframe
              title="Listen to a Mother Code on Spotify"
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
/* What you receive (chartreuse) + image grid                        */
/* ----------------------------------------------------------------- */

const receive = [
  "Your personal song between you and your baby (recorded & lightly produced)",
  "An instrumental version (optional)",
  "A simple lyric sheet",
  "A memory you can return to for years",
];

export function WhatYouReceive() {
  return (
    <section className="bg-chartreuse">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-20 sm:px-10 lg:grid-cols-2 lg:py-28">
        <Reveal className="flex flex-col">
          <h2 className="font-serif text-3xl text-ivory sm:text-4xl">
            What you receive
          </h2>
          <ul className="mt-10 space-y-6 font-sans text-[0.95rem] leading-relaxed text-charcoal/90">
            {receive.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
          <Logo className="mt-12 h-9 text-ivory/90" />
        </Reveal>
        <Reveal delay={120} className="grid grid-cols-2 gap-4">
          <Photo src={bellyWater} alt="Pregnant mother looking down at her belly in water" ratio="1 / 1" />
          <Photo src={babyFoot} alt="A baby's foot touching the surface of the water" ratio="1 / 1" />
          <Photo src={poolMother} alt="Mother sitting by the water holding her baby" ratio="1 / 1" />
          <Photo src={gardenMother} alt="Mother looking at her baby in a sunlit garden" ratio="1 / 1" />
        </Reveal>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- */
/* Who this is for (chartreuse) + Practical                          */
/* ----------------------------------------------------------------- */

const calledTo = [
  "You are pregnant or already a mother",
  "You feel something you want to express, but don\u2019t know how",
  "You want to create something meaningful for your child",
  "You don\u2019t need to be musical. Only willing.",
];

const practical = [
  ["3\u20134 sessions", "(online or in person in Bali)"],
  ["each session \u00b160\u201390 minutes", ""],
  ["timeline: 2\u20133 weeks", ""],
  ["Pilot offering", "\u20ac350 \u2013 \u20ac550 (first round)"],
];

export function CalledPractical() {
  return (
    <section id="practical" className="grid lg:grid-cols-2">
      <Reveal className="bg-chartreuse px-6 py-20 sm:px-10 lg:py-28">
        <div className="mx-auto max-w-md lg:ml-auto lg:mr-16">
          <h2 className="font-serif text-3xl leading-tight text-ivory sm:text-4xl">
            You might feel called to this if&hellip;
          </h2>
          <ul className="mt-10 space-y-6 font-sans text-[0.95rem] leading-relaxed text-charcoal/90">
            {calledTo.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <Logo className="mt-12 h-9 text-ivory/90" />
        </div>
      </Reveal>

      <Reveal delay={120} className="relative flex items-center justify-center overflow-hidden px-6 py-24 sm:px-10">
        <div
          role="img"
          aria-label="Baby's first steps in shallow water"
          className="absolute inset-0 bg-gradient-to-br from-sage/50 via-taupe/70 to-charcoal/70"
        />
        <div className="absolute inset-0 bg-charcoal/30" />
        <div className="relative z-10 text-center text-ivory">
          <h3 className="font-serif text-3xl sm:text-4xl">Practical</h3>
          <div className="mt-8 space-y-6 font-sans text-[0.95rem] leading-relaxed text-ivory/90">
            {practical.map(([a, b]) => (
              <p key={a}>
                {a}
                {b && (
                  <>
                    <br />
                    {b}
                  </>
                )}
              </p>
            ))}
          </div>
          <p className="mt-8 border-t border-ivory/30 pt-6 font-sans text-[0.8rem] leading-relaxed text-ivory/80">
            The range reflects the hours of care added to finalise your song
            &mdash; the mixing, mastering and production.
          </p>
        </div>
      </Reveal>
    </section>
  );
}

/* ----------------------------------------------------------------- */
/* Full-bleed voice band                                             */
/* ----------------------------------------------------------------- */

export function VoiceBand() {
  return (
    <section className="relative flex min-h-[70vh] items-center overflow-hidden px-6 py-28 sm:px-10">
      <div
        role="img"
        aria-label="Mother and baby together in soft jungle light"
        className="absolute inset-0 bg-gradient-to-br from-sage/70 via-taupe/60 to-charcoal/70"
      />
      <div className="absolute inset-0 bg-charcoal/35" />
      <Reveal className="relative z-10 mx-auto w-full max-w-4xl">
        <h2 className="font-serif text-3xl leading-snug text-ivory sm:text-5xl">
          Your voice is the first home your child knows.
        </h2>
        <p className="mt-4 font-serif text-xl italic text-ivory/90 sm:text-3xl">
          This is a way to give it form.
        </p>
      </Reveal>
      <Logo className="absolute bottom-8 left-1/2 z-10 h-9 -translate-x-1/2 text-ivory/90" />
    </section>
  );
}

/* ----------------------------------------------------------------- */
/* Testimonials                                                      */
/* ----------------------------------------------------------------- */

export function Testimonials() {
  return (
    <section className="relative bg-ivory px-6 py-24 sm:px-10 sm:py-32">
      <Flower className="absolute right-8 top-1/2 hidden h-6 w-6 text-gold lg:block" />
      <div className="mx-auto grid max-w-5xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <Photo
            src={grassMother}
            alt="Mother crouching in the grass with her baby"
            ratio="4 / 5"
          />
        </Reveal>
        <Reveal as="figure" delay={120} className="text-center lg:text-left">
          <Eyebrow className="hidden lg:block">In a mother&rsquo;s words</Eyebrow>
          <blockquote className="mt-10 space-y-6 font-serif text-xl italic leading-relaxed text-charcoal sm:text-2xl">
            <p>
              &ldquo;Hilda turned my own sung lullaby into a beautiful musical
              recording, with its own music and production.
            </p>
            <p>
              A timeless gift I can recommend to every mother and father: let a
              song this connected to your children be captured as a lasting
              musical memory. For me it is a gift I am deeply grateful for &mdash;
              something from their little years that they can listen back to
              later, and that will always bring a feeling of warmth,
              recognition and comfort.&rdquo;
            </p>
          </blockquote>
          <figcaption className="mt-8">
            <p className="font-serif text-lg tracking-wide-sm">&ndash; Liz</p>
            <p className="mt-1 font-sans text-[0.62rem] uppercase tracking-luxe text-muted-foreground">
              Mother
            </p>
          </figcaption>
        </Reveal>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- */
/* About Hilda                                                       */
/* ----------------------------------------------------------------- */

export function About() {
  return (
    <section id="about" className="bg-ivory px-6 pb-24 sm:px-10 sm:pb-32">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <h2 className="font-serif text-3xl leading-[1.15] text-gold sm:text-4xl">
            I didn&rsquo;t take the straight path to get here and I think that&rsquo;s
            what makes my work better.
          </h2>
          <div className="mt-8 space-y-5 font-sans text-[0.95rem] leading-relaxed text-charcoal/85">
            <p>
              My journey with music began as a way to soothe myself &mdash; my
              voice becoming a place of intimacy and home. I started songwriting in
              my teenage years, using it as a space for expression, intention, and
              deep self-love, shaped by instruments like violin, guitar, and piano.
            </p>
            <p>
              Over time, I discovered song as a form of medicine &mdash; a personal
              mantra carrying healing through sound. After becoming a mother and
              moving through burnout, I returned to this even more deeply, singing
              to connect with myself and my baby.
            </p>
            <p>
              I learned that stillness holds wisdom, and that simple, intentional
              song can come straight from the heart.
            </p>
            <p>
              Today, I guide mothers to reconnect with their own voice and turn
              what they feel into a meaningful song for their child.
            </p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <Photo src={gardenMother} alt="Hilda with her baby in warm garden light" ratio="4 / 5" />
        </Reveal>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- */
/* Free guide — lead magnet                                          */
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
    <section id="guide" className="bg-sage px-6 py-24 sm:px-10 sm:py-32">
      <div className="mx-auto grid max-w-5xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <Eyebrow>Free guide</Eyebrow>
          <h2 className="font-serif text-3xl leading-[1.15] text-charcoal sm:text-4xl">
            The Mother Codes Reflection Guide
          </h2>
          <p className="mt-8 max-w-md font-sans text-[0.95rem] leading-relaxed text-charcoal/85">
            A gentle companion for the journey: quiet questions and small
            practices to help you find the words and feelings you want to carry
            into your child&rsquo;s song &mdash; before we ever write a note.
          </p>
          <Logo className="mt-10 h-8 text-charcoal/80" />
        </Reveal>

        <Reveal delay={120}>
          <div className="rounded-sm bg-ivory/95 p-7 shadow-xl backdrop-blur sm:p-9">
            {status === "done" ? (
              <div className="py-8 text-center">
                <Logo className="mx-auto mb-4 h-8 text-gold" />
                <p className="font-serif text-2xl text-charcoal">
                  The guide is yours.
                </p>
                <p className="mt-3 font-sans text-sm text-muted-foreground">
                  Find a quiet moment, take a cup of tea, and let the questions
                  do their work.
                </p>
                <a
                  href={guidePdf.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center justify-center gap-2 rounded-sm bg-charcoal px-8 py-3.5 font-sans text-[0.72rem] uppercase tracking-luxe text-ivory transition-colors hover:bg-charcoal/85"
                >
                  Download the guide
                </a>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-5">
                <p className="font-serif text-xl text-charcoal">
                  Receive the guide, free.
                </p>
                <div>
                  <label htmlFor="g-name" className="mb-2 block font-sans text-sm text-charcoal">
                    Name
                  </label>
                  <input
                    id="g-name"
                    name="name"
                    required
                    maxLength={100}
                    className="w-full rounded-sm border border-border bg-ivory px-4 py-3 font-sans text-sm text-charcoal outline-none transition-colors focus:border-gold"
                  />
                </div>
                <div>
                  <label htmlFor="g-email" className="mb-2 block font-sans text-sm text-charcoal">
                    Email
                  </label>
                  <input
                    id="g-email"
                    name="email"
                    type="email"
                    required
                    maxLength={255}
                    className="w-full rounded-sm border border-border bg-ivory px-4 py-3 font-sans text-sm text-charcoal outline-none transition-colors focus:border-gold"
                  />
                </div>
                {status === "error" && (
                  <p className="font-sans text-xs text-destructive">{error}</p>
                )}
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full rounded-sm bg-charcoal px-8 py-3.5 font-sans text-[0.72rem] uppercase tracking-luxe text-ivory transition-colors hover:bg-charcoal/85 disabled:opacity-60"
                >
                  {status === "loading" ? "Sending\u2026" : "Send me the guide"}
                </button>
                <p className="text-center font-sans text-[0.68rem] text-muted-foreground">
                  Your details are kept private. Never submit passwords.
                </p>
              </form>
            )}
          </div>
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
];

export function Faq() {
  return (
    <section className="bg-sand px-6 py-24 sm:px-10 sm:py-32">
      <div className="mx-auto max-w-2xl">
        <Reveal className="text-center">
          <Eyebrow>Questions</Eyebrow>
          <h2 className="font-serif text-3xl text-charcoal sm:text-4xl">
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
/* Begin your song — contact form                                    */
/* ----------------------------------------------------------------- */

export function BeginYourSong() {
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
    <section id="book" className="relative overflow-hidden bg-greige px-6 py-20 sm:px-10 sm:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <h2 className="font-serif text-4xl uppercase leading-tight tracking-wide-sm text-ivory sm:text-5xl">
            Begin
            <br />
            Your Song
          </h2>
          <p className="mt-10 max-w-sm font-serif text-lg italic text-ivory/90">
            Would you like to start an intentional creative music journey? Send me
            a message.
          </p>
          <CTA href={WHATSAPP_URL} external variant="light" className="mt-8">
            Message me on WhatsApp
          </CTA>
          <p className="mt-4 font-sans text-[0.68rem] uppercase tracking-wide-sm text-ivory/70">
            Or send the form beside you
          </p>
        </Reveal>

        <Reveal delay={120}>
          <div className="rounded-sm bg-ivory/95 p-7 shadow-xl backdrop-blur sm:p-9">
            {status === "done" ? (
              <div className="py-10 text-center">
                <Logo className="mx-auto mb-4 h-8 text-gold" />
                <p className="font-serif text-2xl text-charcoal">Thank you.</p>
                <p className="mt-2 font-sans text-sm text-muted-foreground">
                  Your message has been received with care. Hilda will be in touch
                  personally.
                </p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-5">
                <div>
                  <label htmlFor="c-name" className="mb-2 block font-sans text-sm text-charcoal">
                    Name
                  </label>
                  <input
                    id="c-name"
                    name="name"
                    required
                    maxLength={100}
                    className="w-full rounded-sm border border-border bg-ivory px-4 py-3 font-sans text-sm text-charcoal outline-none transition-colors focus:border-gold"
                  />
                </div>
                <div>
                  <label htmlFor="c-email" className="mb-2 block font-sans text-sm text-charcoal">
                    Email
                  </label>
                  <input
                    id="c-email"
                    name="email"
                    type="email"
                    required
                    maxLength={255}
                    className="w-full rounded-sm border border-border bg-ivory px-4 py-3 font-sans text-sm text-charcoal outline-none transition-colors focus:border-gold"
                  />
                </div>
                <div>
                  <label htmlFor="c-message" className="mb-2 block font-sans text-sm text-charcoal">
                    Message
                  </label>
                  <textarea
                    id="c-message"
                    name="message"
                    rows={4}
                    maxLength={2000}
                    className="w-full resize-none rounded-sm border border-border bg-ivory px-4 py-3 font-sans text-sm text-charcoal outline-none transition-colors focus:border-gold"
                  />
                </div>
                {status === "error" && (
                  <p className="font-sans text-xs text-destructive">{error}</p>
                )}
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full rounded-sm bg-chartreuse px-8 py-3.5 font-sans text-[0.72rem] uppercase tracking-luxe text-charcoal transition-colors hover:bg-chartreuse-deep disabled:opacity-60"
                >
                  {status === "loading" ? "Sending\u2026" : "Send"}
                </button>
                <p className="text-center font-sans text-[0.68rem] text-muted-foreground">
                  Your details are kept private. Never submit passwords.
                </p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- */
/* Footer                                                            */
/* ----------------------------------------------------------------- */

export function Footer() {
  return (
    <footer className="bg-greige px-6 pb-12 sm:px-10">
      <div className="mx-auto max-w-6xl border-t border-ivory/40 pt-8">
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
          <div className="flex items-center gap-3 text-ivory/90">
            <Logo className="h-7" />
            <span className="font-serif text-base tracking-wide-sm">
              {WEBSITE_LABEL}
            </span>
          </div>
          <a
            href={WEBSITE_URL}
            className="font-sans text-[0.62rem] uppercase tracking-luxe text-ivory/70 transition-colors hover:text-ivory"
          >
            {WEBSITE_URL.replace(/^https?:\/\//, "").toUpperCase()}
          </a>
        </div>
      </div>
    </footer>
  );
}
