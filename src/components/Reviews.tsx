import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Star, Quote, MapPin, CheckCircle2, ExternalLink } from 'lucide-react';
import { BUSINESS } from '../data/business';

gsap.registerPlugin(ScrollTrigger);

interface ReviewItem {
  id: string;
  name: string;
  area: string;
  service: string;
  rating: number;
  text: string;
}

const REVIEWS: ReviewItem[] = [
  {
    id: 'r1',
    name: 'Ramesh Reddy',
    area: 'Saidabad, Hyderabad',
    service: 'Septic Tank Cleaning',
    rating: 5,
    text: 'Very fast response from Singareni Colony. The team arrived on time, cleaned the entire tank cleanly without any mess, and charged a very fair price.',
  },
  {
    id: 'r2',
    name: 'Srinivas Rao',
    area: 'Dilsukhnagar',
    service: 'High-Pressure Water Jetting',
    rating: 5,
    text: 'Our apartment main drainage line was completely blocked. Their jetting machine cleared it in under an hour. Very polite and experienced staff.',
  },
  {
    id: 'r3',
    name: 'Farhan Ahmed',
    area: 'Santosh Nagar',
    service: 'Vacuum Tanker Cleaning',
    rating: 5,
    text: 'Excellent vacuum tanker service. Zero foul smell and neat handover after work. Highly recommend Padma Septic Tank Cleaners.',
  },
  {
    id: 'r4',
    name: 'Lakshmi Narayana',
    area: 'Malakpet',
    service: 'STP & Tank Maintenance',
    rating: 5,
    text: 'We book them regularly for our apartment STP and septic tank cleaning. Always reliable, safe, and transparent with their rates.',
  },
  {
    id: 'r5',
    name: 'Venkatesh Goud',
    area: 'LB Nagar',
    service: 'Emergency Overflow Cleaning',
    rating: 5,
    text: 'Called them for an urgent overflow at night and they arranged the tanker quickly. Great workmanship and very helpful crew.',
  },
];

export default function Reviews() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement | null>(null);
  const spotlightRef = useRef<HTMLDivElement | null>(null);
  const marqueeRef = useRef<HTMLDivElement | null>(null);
  const marqueeTweenRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.reviews-header',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            once: true,
          },
        }
      );

      if (marqueeRef.current) {
        marqueeTweenRef.current = gsap.to(marqueeRef.current, {
          xPercent: -50,
          duration: 28,
          ease: 'none',
          repeat: -1,
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!spotlightRef.current) return;
    gsap.fromTo(
      spotlightRef.current,
      { y: 14, opacity: 0.4, scale: 0.985 },
      { y: 0, opacity: 1, scale: 1, duration: 0.45, ease: 'power2.out' }
    );
  }, [activeIndex]);

  const activeReview = REVIEWS[activeIndex];

  return (
    <section
      ref={sectionRef}
      id="reviews"
      className="relative overflow-hidden border-t border-slate-200 bg-urban-bg py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + Rating Summary */}
        <div className="reviews-header flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
          <div>
            <span className="inline-block rounded-full bg-urban-olive/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-urban-olive">
              Client Testimonials
            </span>
            <h2 className="font-display mt-3 text-3xl font-extrabold text-urban-navy sm:text-4xl">
              What Our Clients Say About Us
            </h2>
          </div>


        </div>


      </div>

      {/* Smooth GSAP Infinite Marquee Strip */}
      <div
        className="mt-10 overflow-hidden"
        onMouseEnter={() => marqueeTweenRef.current?.pause()}
        onMouseLeave={() => marqueeTweenRef.current?.play()}
      >
        <div ref={marqueeRef} className="flex w-max gap-5 px-4">
          {[...REVIEWS, ...REVIEWS].map((rev, idx) => {
            const realIdx = idx % REVIEWS.length;
            return (
              <button
                key={`${rev.id}-${idx}`}
                type="button"
                onClick={() => setActiveIndex(realIdx)}
                className={`w-[300px] shrink-0 rounded-2xl border p-5 text-left transition hover:-translate-y-1 hover:shadow-md sm:w-[340px] ${activeIndex === realIdx
                  ? 'border-urban-olive bg-white shadow-md'
                  : 'border-slate-200 bg-white/90'
                  }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-0.5 text-urban-yellow">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <span className="text-[11px] font-bold text-urban-olive">
                    {rev.area}
                  </span>
                </div>
                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-urban-slate">
                  “{rev.text}”
                </p>
                <div className="mt-4 border-t border-slate-100 pt-3">
                  <span className="font-display block text-sm font-bold text-urban-navy">
                    {rev.name}
                  </span>
                  <span className="block text-[11px] font-medium text-urban-muted">
                    {rev.service}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
