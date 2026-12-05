import { Phone, MessageCircle } from 'lucide-react';
import ActionButton from './ActionButton';
import { BUSINESS } from '../data/business';

export default function Hero() {
  return (
    <section className="relative flex min-h-[calc(100vh-76px)] items-center overflow-hidden bg-urban-navy text-white">
      {/* Background image photo-2.jpg with subtle dark overlay */}
      <img
        src="/media/photo-2.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover object-[50%_42%] opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-urban-navy/55 via-urban-navy/40 to-urban-navy/60"
      />

      <div className="relative mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="hero-animate text-sm font-bold uppercase tracking-widest text-urban-yellow">
            Welcome to
          </p>

          <h1 className="hero-animate font-display mt-2 text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
            {BUSINESS.name}
          </h1>

          <p className="hero-animate font-display mt-3 text-base font-semibold text-slate-200 sm:text-xl">
            {BUSINESS.tagline}
          </p>

          <p className="hero-animate mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
            {BUSINESS.about}
          </p>

          <div className="hero-animate mt-8 flex flex-wrap items-center justify-center gap-3.5">


            <ActionButton href={BUSINESS.phones.mobileSecondary.href} variant="call">
              <Phone className="h-4 w-4" />
              <span>Call Now</span>
            </ActionButton>

            <ActionButton
              href={BUSINESS.phones.mobilePrimary.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="h-4 w-4 text-urban-yellow" />
              <span>Book Now</span>
            </ActionButton>
          </div>


        </div>
      </div>
    </section>
  );
}
