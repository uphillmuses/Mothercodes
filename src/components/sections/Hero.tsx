import { CTA } from "@/components/site/CTA";
import { Logo } from "@/components/site/Logo";
import { BOOKING_URL } from "@/lib/site-config";

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] items-center overflow-hidden">
      {/* Photo placeholder — swap for your golden-hour hero image */}
      <div
        role="img"
        aria-label="Hero photograph — a mother holding her child in warm, golden light"
        className="absolute inset-0 bg-gradient-to-br from-taupe via-sand-deep to-sage/60"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/55 via-charcoal/20 to-charcoal/30" />
      <span className="absolute right-6 top-28 z-10 font-sans text-[0.6rem] uppercase tracking-luxe text-ivory/50">
        Replace with hero photo
      </span>

      <div className="relative z-10 mx-auto w-full max-w-4xl px-6 pt-28 pb-20 text-center sm:px-8">
        <Logo className="mx-auto mb-8 h-12 text-ivory/90" />
        <p className="mb-7 font-sans text-[0.7rem] uppercase tracking-luxe text-ivory/70">
          A personal song, created by you, for your child
        </p>
        <h1 className="mx-auto max-w-3xl font-serif text-4xl leading-[1.12] text-ivory sm:text-5xl md:text-6xl">
          Your voice is the first home your child knows.
        </h1>
        <p className="mx-auto mt-7 max-w-xl font-sans text-base leading-relaxed text-ivory/85 sm:text-lg">
          There are things you feel for your child that don&rsquo;t quite fit into
          words. Mother Codes helps you shape those feelings into a song that
          belongs to your family forever.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          <CTA href={BOOKING_URL} external variant="solid">
            Book a Discovery Call
          </CTA>
          <CTA href="#guide" variant="light">
            Download the Free Guide
          </CTA>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2">
        <span className="block h-12 w-px bg-ivory/40" />
      </div>
    </section>
  );
}
