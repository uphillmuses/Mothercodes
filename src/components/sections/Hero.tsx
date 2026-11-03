import { CTA } from "@/components/site/CTA";
import { Logo } from "@/components/site/Logo";
import { WHATSAPP_URL } from "@/lib/site-config";
import heroPhoto from "@/assets/photos/photo-45.jpg";

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden"
    >
      <img
        src={heroPhoto}
        alt="Mother-to-be sitting in shallow water at sunset, cradling her belly"
        className="absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: "center 35%" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/35 via-charcoal/20 to-charcoal/45" />

      <div className="relative z-10 mx-auto flex w-full max-w-2xl flex-col items-center px-6 text-center">
        <Logo className="mb-6 h-11 text-ivory/95" />
        <h1 className="font-serif text-[2rem] uppercase tracking-[0.2em] text-ivory sm:text-5xl">
          Mother Codes
        </h1>
        <span className="my-6 block h-10 w-px bg-ivory/50" />
        <p className="max-w-md font-serif text-lg italic text-ivory/90 sm:text-2xl">
          A personal song, created by you, for your child.
        </p>
        <p className="mt-5 max-w-md font-serif text-base italic text-ivory/85 sm:text-xl">
          You don&rsquo;t need to be musical, only willing.
          <br />
          Your heart and voice already know.
        </p>
        <CTA href={WHATSAPP_URL} external variant="light" className="mt-10">
          Begin Your Song
        </CTA>
      </div>
    </section>
  );
}
