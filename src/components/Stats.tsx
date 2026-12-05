import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Users, Droplets, Waves, Award } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const STATS_ITEMS = [
  {
    value: 1200,
    suffix: '+',
    label: 'Happy Customers',
    sublabel: 'Homes, Apartments & Commercial',
    icon: Users,
  },
  {
    value: 1500,
    suffix: '+',
    label: 'Tanks Cleaned',
    sublabel: 'Septic & STP Desludging',
    icon: Droplets,
  },
  {
    value: 850,
    suffix: '+',
    label: 'Jetting & Drain Jobs',
    sublabel: 'High-Pressure Unblocking',
    icon: Waves,
  },
  {
    value: 10,
    suffix: '+',
    label: 'Years Experience',
    sublabel: 'Trusted Across Hyderabad',
    icon: Award,
  },
];

export default function Stats() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      // Staggered card entrance
      gsap.fromTo(
        '.stat-card',
        { y: 32, scale: 0.94, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        }
      );

      // Animated golden accent bar
      gsap.fromTo(
        '.stat-bar',
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.1,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        }
      );

      // Count-up number animation
      gsap.utils.toArray<HTMLElement>('.stat-number').forEach((numEl) => {
        const target = Number(numEl.dataset.target ?? 0);
        const counter = { val: 0 };
        gsap.to(counter, {
          val: target,
          duration: 1.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
          onUpdate: () => {
            numEl.textContent = Math.round(counter.val).toLocaleString('en-IN');
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Business Statistics"
      className="relative border-b border-slate-200 py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STATS_ITEMS.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="stat-card relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-colors hover:border-urban-olive/50"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-urban-olive text-urban-yellow shadow-sm">
                    <Icon className="h-6 w-6" />
                  </div>

                </div>

                <div className="font-display mt-5 flex items-baseline gap-1 text-3xl font-extrabold text-urban-navy sm:text-4xl">
                  <span className="stat-number" data-target={stat.value}>
                    0
                  </span>
                  <span className="text-urban-olive">{stat.suffix}</span>
                </div>

                <h3 className="font-display mt-1.5 text-base font-bold text-urban-navy">
                  {stat.label}
                </h3>
                <p className="mt-0.5 text-xs text-urban-muted">{stat.sublabel}</p>

                <span
                  aria-hidden="true"
                  className="stat-bar absolute bottom-0 left-0 h-1 w-full origin-left bg-gradient-to-r from-urban-olive via-urban-yellow to-urban-olive"
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
