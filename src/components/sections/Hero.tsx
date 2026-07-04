import { CTA } from "@/components/site/CTA";
import { Logo } from "@/components/site/Logo";

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden"
    >
      {/* Photo placeholder — swap for your golden-hour hero image */}
      <div
        role="img"
        aria-label="Mother-to-be cradling her belly in warm, golden light by the water"
        className="absolute inset-0 bg-gradient-to-br from-taupe via-sand-deep to-sage/50"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/25 via-charcoal/10 to-charcoal/30" />
      <span className="absolute right-5 top-6 z-10 font-sans text-[0.58rem] uppercase tracking-luxe text-ivory/45">
        Replace with hero photo
      </span>

      <div className="relative z-10 mx-auto flex w-full max-w-2xl flex-col items-center px-6 text-center">
        <Logo className="mb-6 h-11 text-ivory/95" />
        <h1 className="font-serif text-[2rem] uppercase tracking-[0.2em] text-ivory sm:text-5xl">
          Mother Codes
        </h1>
        <span className="my-6 block h-10 w-px bg-ivory/50" />
        <p className="max-w-md font-serif text-lg italic text-ivory/90 sm:text-2xl">
          A personal song, created by you, for your child.
        </p>
        <CTA href="#book" variant="light" className="mt-10">
          Begin Your Song
        </CTA>
      </div>
    </section>
  );
}
