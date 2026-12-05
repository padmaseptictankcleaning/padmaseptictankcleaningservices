import { useEffect, useRef, useState, type MouseEvent } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShieldCheck, Leaf, BadgeIndianRupee } from 'lucide-react';
import { BUSINESS } from '../data/business';

gsap.registerPlugin(ScrollTrigger);

const WHY_CHOOSE_ITEMS = [
  {
    num: '01',
    title: 'Professional Workers',
    detail: 'Trained, safety-focused field crew equipped for residential, apartment, and commercial septic systems.',
    icon: ShieldCheck,
  },
  {
    num: '02',
    title: 'Eco-Friendly Solutions',
    detail: 'Hygienic, odor-controlled vacuum pumping and environmentally responsible waste disposal.',
    icon: Leaf,
  },
  {
    num: '03',
    title: 'Affordable Pricing',
    detail: 'Transparent, upfront rates with zero hidden charges and complete customer satisfaction.',
    icon: BadgeIndianRupee,
  },
];

export default function About() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [frontPhoto, setFrontPhoto] = useState<0 | 1>(0);
  const photoARef = useRef<HTMLDivElement | null>(null);
  const photoBRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      // Staggered slide-in for Why Choose Us cards
      gsap.fromTo(
        '.why-card',
        { x: -32, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.why-grid',
            start: 'top 85%',
            once: true,
          },
        }
      );

      // Entrance reveal for the 3D stacked photo deck
      gsap.fromTo(
        '.why-showcase',
        { y: 40, scale: 0.94, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.why-showcase',
            start: 'top 85%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // GSAP 3D card-swap animation when frontPhoto or activeIdx changes
  useEffect(() => {
    const cardA = photoARef.current;
    const cardB = photoBRef.current;
    if (!cardA || !cardB) return;

    const front = frontPhoto === 0 ? cardA : cardB;
    const back = frontPhoto === 0 ? cardB : cardA;

    gsap.to(front, {
      x: -18,
      y: -10,
      rotate: -2.5,
      scale: 1,
      zIndex: 20,
      opacity: 1,
      duration: 0.65,
      ease: 'power3.out',
    });

    gsap.to(back, {
      x: 36,
      y: 26,
      rotate: 6,
      scale: 0.91,
      zIndex: 10,
      opacity: 0.82,
      duration: 0.65,
      ease: 'power3.out',
    });
  }, [frontPhoto]);

  const handleDeckMove = (e: MouseEvent<HTMLDivElement>) => {
    const deck = e.currentTarget;
    const rect = deck.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    gsap.to(deck, {
      rotateY: x * 12,
      rotateX: -y * 10,
      transformPerspective: 1000,
      duration: 0.35,
      ease: 'power2.out',
    });
  };

  const handleDeckLeave = (e: MouseEvent<HTMLDivElement>) => {
    gsap.to(e.currentTarget, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.5,
      ease: 'power3.out',
    });
  };

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative overflow-hidden border-b border-slate-200 bg-white py-16 sm:py-24"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left: Interactive GSAP Staggered Feature Cards */}
        <div className="lg:col-span-6">
          <span className="inline-block rounded-full bg-urban-olive/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-urban-olive">
            {BUSINESS.name}
          </span>
          <h2 className="font-display mt-3 text-3xl font-extrabold text-urban-navy sm:text-4xl">
            Why choose us?
          </h2>
          <p className="mt-4 text-base leading-relaxed text-urban-muted">
            By choosing {BUSINESS.name}, you ensure that your septic system stays in good working order, protects the environment, and avoids costly issues. {BUSINESS.about}
          </p>

          <div className="why-grid mt-8 space-y-3.5">
            {WHY_CHOOSE_ITEMS.map((item, idx) => {
              const Icon = item.icon;
              const isActive = activeIdx === idx;
              return (
                <button
                  key={item.title}
                  type="button"
                  onMouseEnter={() => {
                    setActiveIdx(idx);
                    setFrontPhoto((idx % 2) as 0 | 1);
                  }}
                  onClick={() => {
                    setActiveIdx(idx);
                    setFrontPhoto((idx % 2) as 0 | 1);
                  }}
                  className={`why-card group relative flex w-full items-start gap-4 overflow-hidden rounded-xl border p-4 text-left transition-all duration-200 ${isActive
                    ? 'border-urban-olive bg-urban-navy text-white shadow-lg'
                    : 'border-slate-200 bg-urban-bg text-urban-navy hover:border-urban-olive/50 hover:bg-white'
                    }`}
                >
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg transition-colors ${isActive
                      ? 'bg-urban-yellow text-urban-navy'
                      : 'bg-urban-olive text-urban-yellow'
                      }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3
                        className={`font-display text-base font-bold ${isActive ? 'text-white' : 'text-urban-navy'
                          }`}
                      >
                        {item.title}
                      </h3>
                      <span
                        className={`text-xs font-extrabold tracking-wider ${isActive ? 'text-urban-yellow' : 'text-urban-olive'
                          }`}
                      >
                        {item.num}
                      </span>
                    </div>
                    <p
                      className={`mt-1 text-xs leading-relaxed sm:text-sm ${isActive ? 'text-slate-300' : 'text-urban-muted'
                        }`}
                    >
                      {item.detail}
                    </p>
                  </div>

                  {/* Active bottom accent bar */}
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0 left-0 h-1 bg-urban-yellow transition-all duration-300 ${isActive ? 'w-full' : 'w-0'
                      }`}
                  />
                </button>
              );
            })}
          </div>


        </div>

        {/* Right: GSAP Interactive 3D Stacked Photo Deck */}
        <div className="why-showcase relative lg:col-span-6">
          <div
            onMouseMove={handleDeckMove}
            onMouseLeave={handleDeckLeave}
            onClick={() => setFrontPhoto((p) => (p === 0 ? 1 : 0))}
            style={{ transformStyle: 'preserve-3d' }}
            className="relative mx-auto h-[380px] w-full max-w-[340px] cursor-pointer sm:h-[440px] sm:max-w-[380px]"
          >
            <div
              ref={photoARef}
              className={`absolute inset-0 overflow-hidden rounded-2xl border-2 bg-urban-navy shadow-2xl transition-colors ${frontPhoto === 0 ? 'border-urban-yellow' : 'border-slate-200'
                }`}
            >
              <img
                src="/media/photo-1.jpg"
                alt="Septic tank sludge inspection and clearing"
                className="image h-full w-full scale-[1.08] object-cover object-top"
              />
            </div>

            <div
              ref={photoBRef}
              className={`absolute inset-0 overflow-hidden rounded-2xl border-2 bg-urban-navy shadow-2xl transition-colors ${frontPhoto === 1 ? 'border-urban-yellow' : 'border-slate-200'
                }`}
            >
              <img
                src="/media/photo-2.jpg"
                alt="Vacuum hose extraction in progress"
                className="image h-full w-full scale-[1.08] object-cover object-top"
              />
            </div>
          </div>
          <p className="mt-8 text-center text-xs font-semibold uppercase tracking-wider text-urban-muted">

          </p>
        </div>
      </div>
    </section>

  );
}
