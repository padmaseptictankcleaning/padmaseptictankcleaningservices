import { useEffect, useRef, type MouseEvent } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin';
import { Phone, MessageCircle, MapPin, Globe } from 'lucide-react';
import { BUSINESS } from '../data/business';

gsap.registerPlugin(ScrollTrigger, MorphSVGPlugin);

const DOWN_PATH = 'M0-0.3C0-0.3,464,156,1139,156S2278-0.3,2278-0.3V683H0V-0.3z';
const CENTER_PATH = 'M0-0.3C0-0.3,464,0,1139,0s1139-0.3,1139-0.3V683H0V-0.3z';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const footerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top bottom',
        toggleActions: 'play pause resume reverse',
        onEnter: (self) => {
          const velocity = self.getVelocity();
          const variation = Math.min(Math.abs(velocity) / 10000, 0.45);

          gsap.fromTo(
            '#bouncy-path',
            { morphSVG: DOWN_PATH },
            {
              duration: 2,
              morphSVG: CENTER_PATH,
              ease: `elastic.out(${1 + variation}, ${Math.max(0.2, 1 - variation)})`,
              overwrite: 'auto',
            }
          );
        },
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const handleNav = (e: MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <>
      <footer ref={footerRef} className="footer relative bg-urban-navy pb-24 pt-16 text-slate-300 md:pb-12">
        {/* GSAP MorphSVG bouncy wave */}
        <div className="pointer-events-none absolute -top-12 left-0 right-0 h-14 overflow-visible sm:-top-16 sm:h-16">
          <svg
            preserveAspectRatio="none"
            id="footer-img"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 2278 683"
            className="block h-full w-full overflow-visible"
          >
            <path
              className="footer-svg"
              id="bouncy-path"
              fill="#00102e"
              d={DOWN_PATH}
            />
          </svg>
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {/* Column 1: Business Info + Social Icons */}
            <div>
              <div className="flex items-center gap-3">
                <img
                  src="/logo.png"
                  alt={BUSINESS.name}
                  className="h-11 w-11 object-contain"
                />
                <h3 className="font-display text-base font-bold text-white">
                  {BUSINESS.name}
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                A trusted provider of septic tank cleaning, sludge removal, vacuum cleaning, and high-pressure water jetting services for residential and commercial clients.
              </p>


            </div>

            {/* Column 2: Quick Links */}
            <div>
              <h4 className="font-display text-sm font-bold uppercase tracking-wider text-urban-yellow">
                Quick Links
              </h4>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <a href="/" onClick={(e) => handleNav(e, '/')} className="transition hover:text-white">
                    Home
                  </a>
                </li>
                <li>
                  <a href="/about" onClick={(e) => handleNav(e, '/about')} className="transition hover:text-white">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="/services" onClick={(e) => handleNav(e, '/services')} className="transition hover:text-white">
                    Services
                  </a>
                </li>
                <li>
                  <a href="/drainage-cleaning" onClick={(e) => handleNav(e, '/drainage-cleaning')} className="transition hover:text-white">
                    Drainage Cleaning
                  </a>
                </li>
                <li>
                  <a href="/manhole-cleaning" onClick={(e) => handleNav(e, '/manhole-cleaning')} className="transition hover:text-white">
                    Manhole Cleaning
                  </a>
                </li>
                <li>
                  <a href="/blog" onClick={(e) => handleNav(e, '/blog')} className="transition hover:text-white">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="/contact" onClick={(e) => handleNav(e, '/contact')} className="transition hover:text-white">
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3: Services */}
            <div>
              <h4 className="font-display text-sm font-bold uppercase tracking-wider text-urban-yellow">
                Services
              </h4>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <a href="/services" onClick={(e) => handleNav(e, '/services')} className="transition hover:text-white">
                    Sludge Removal Service
                  </a>
                </li>
                <li>
                  <a href="/services" onClick={(e) => handleNav(e, '/services')} className="transition hover:text-white">
                    High Pressure Cleaning
                  </a>
                </li>
                <li>
                  <a href="/services" onClick={(e) => handleNav(e, '/services')} className="transition hover:text-white">
                    STP Tank Cleaning
                  </a>
                </li>
                <li>
                  <a href="/services" onClick={(e) => handleNav(e, '/services')} className="transition hover:text-white">
                    Vacuum Tanker Cleaning
                  </a>
                </li>
                <li>
                  <a href="/saidabad-septic-tank-cleaning" onClick={(e) => handleNav(e, '/saidabad-septic-tank-cleaning')} className="transition hover:text-white">
                    Saidabad Septic Tank Cleaning
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 4: Address & Phone Number */}
            <div>
              <h4 className="font-display text-sm font-bold uppercase tracking-wider text-urban-yellow">
                Address
              </h4>
              <p className="mt-3 flex items-start gap-2 text-sm text-slate-300">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-urban-yellow" />
                <span>{BUSINESS.address.full}</span>
              </p>

              <h4 className="font-display mt-5 text-sm font-bold uppercase tracking-wider text-urban-yellow">
                Phone Number
              </h4>
              <div className="mt-2 space-y-1 text-sm font-semibold">
                <a href={BUSINESS.phones.mobilePrimary.href} className="block text-white hover:text-urban-yellow">
                  {BUSINESS.phones.mobilePrimary.display}
                </a>
                <a href={BUSINESS.phones.mobileSecondary.href} className="block text-white hover:text-urban-yellow">
                  {BUSINESS.phones.mobileSecondary.display}
                </a>
                <a href={BUSINESS.phones.landline.href} className="block text-slate-300 hover:text-urban-yellow">
                  Landline: {BUSINESS.phones.landline.display}
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
            <p>
              Copyright © {new Date().getFullYear()} - {BUSINESS.name}. All Rights Reserved.
            </p>
            <p>
              Designed and Developed By <a href="https://peakoo.agency" target="_blank" rel="noopener noreferrer" className="text-urban-yellow hover:text-white transition-colors">Peakoo Agency</a>
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a href="/privacy-policy" onClick={(e) => handleNav(e, '/privacy-policy')} className="transition hover:text-white">
                Privacy Policy
              </a>
              <a href="/disclaimer" onClick={(e) => handleNav(e, '/disclaimer')} className="transition hover:text-white">
                Disclaimer
              </a>
              <a href="/terms-and-conditions" onClick={(e) => handleNav(e, '/terms-and-conditions')} className="transition hover:text-white">
                Terms &amp; Conditions
              </a>
            </div>
          </div>
        </div>
      </footer>



      {/* Sticky mobile quick-action bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-slate-200 bg-white/95 p-2.5 backdrop-blur-md md:hidden">
        <a
          href={BUSINESS.phones.mobilePrimary.href}
          className="inline-flex items-center justify-center gap-2 rounded-md bg-urban-olive py-3 text-sm font-bold text-white"
        >
          <Phone className="h-4 w-4 text-urban-yellow" />
          <span>Call Now</span>
        </a>
        <a
          href={BUSINESS.phones.mobilePrimary.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-md bg-urban-yellow py-3 text-sm font-extrabold text-urban-navy"
        >
          <MessageCircle className="h-4 w-4" />
          <span>WhatsApp</span>
        </a>
      </div>
    </>
  );
}
