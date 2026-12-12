import { useEffect, useRef, type MouseEvent } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Phone,
  Home,
  GraduationCap,
  Hospital,
  Factory,
  Building2,
  UtensilsCrossed,
  ArrowUpRight,
} from 'lucide-react';
import ActionButton from './ActionButton';
import { BUSINESS } from '../data/business';

gsap.registerPlugin(ScrollTrigger);

const SERVICE_ITEMS = [
  {
    id: 'septic-pumping',
    num: '01',
    title: 'Septic Tank Pumping',
    description:
      'Regular pumping of your septic tank is essential to remove accumulated sludge and scum. We recommend scheduling this service every 2–3 years to prevent overflows and blockages.',
    image: '/media/service-pumping.jpg',
    imagePosition: 'object-center',
  },
  {
    id: 'tank-inspection',
    num: '02',
    title: 'Tank Inspection',
    description:
      'Our team conducts thorough inspections of your septic tank, chambers, and associated components to identify any issues early before they turn into costly repairs.',
    image: '/media/service-inspection.jpg',
    imagePosition: 'object-center',
  },
  {
    id: 'filter-jetting-cleaning',
    num: '03',
    title: 'Effluent Filter & Jetting Cleaning',
    description:
      'To maintain optimal system performance, we clean effluent filters, drainage lines, and pipelines using high-pressure water jetting so wastewater flows smoothly.',
    image: '/media/service-jetting.jpg',
    imagePosition: 'object-center',
  },
  {
    id: 'emergency-services',
    num: '04',
    title: 'Emergency Services',
    description:
      'If you encounter septic system emergencies such as backups, overflows, or foul odors, our vacuum tanker crew is ready to provide immediate assistance.',
    image: '/media/service-emergency.jpg',
    imagePosition: 'object-center',
  },
  {
    id: 'maintenance-plans',
    num: '05',
    title: 'Maintenance Plans',
    description:
      'We offer customized maintenance plans tailored to your septic tank or STP system needs, including scheduled vacuum pumping, inspections, and preventive cleaning.',
    image: '/media/service-maintenance.jpg',
    imagePosition: 'object-top',
  },
  {
    id: 'septic-tank-cleaning-service',
    num: '06',
    title: 'Septic Tank Cleaning Service',
    description:
      'Complete septic tank cleaning, deep sludge extraction, and chamber washdown for homes, apartments, and commercial properties to keep your system hygienic and odor-free.',
    image: '/media/service-septic-cleaning.jpg',
    imagePosition: 'object-center',
  },
];

const SECTORS_SERVED = [
  { title: 'Home & Apartment', icon: Home },
  { title: 'Schools & Colleges', icon: GraduationCap },
  { title: 'Hospitals & Clinics', icon: Hospital },
  { title: 'Offices & Industries', icon: Factory },
  { title: 'Hotels & Resorts', icon: Building2 },
  { title: 'Canteens & Restaurants', icon: UtensilsCrossed },
];

export default function Services() {
  const servicesRef = useRef<HTMLElement | null>(null);
  const sectorsRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Staggered 3D rise entrance for service cards
      gsap.fromTo(
        '.service-card',
        { y: 42, scale: 0.94, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.services-grid',
            start: 'top 86%',
            once: true,
          },
        }
      );

      // Staggered pop-in for Service Area cards
      gsap.fromTo(
        '.sector-card',
        { y: 30, scale: 0.95, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.sectors-grid',
            start: 'top 86%',
            once: true,
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  const handleCardMove = (e: MouseEvent<HTMLElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateY = ((x / rect.width) - 0.5) * 10;
    const rotateX = ((0.5 - y / rect.height)) * 10;

    gsap.to(card, {
      rotateX,
      rotateY,
      transformPerspective: 900,
      duration: 0.3,
      ease: 'power2.out',
    });
  };

  const handleCardLeave = (e: MouseEvent<HTMLElement>) => {
    gsap.to(e.currentTarget, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.45,
      ease: 'power3.out',
    });
  };

  return (
    <>
      {/* Main Services Section with GSAP 3D tilt cards */}
      <section ref={servicesRef} id="services" className="bg-urban-bg py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full bg-urban-olive/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-urban-olive">
              Our Services
            </span>
            <h2 className="font-display mt-3 text-3xl font-extrabold text-urban-navy sm:text-4xl">
              We Are Committed To Give Our Best Services
            </h2>
          </div>

          <div className="services-grid mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICE_ITEMS.map((service) => (
              <article
                key={service.id}
                id={service.id === 'filter-jetting-cleaning' ? 'drainage' : undefined}
                onMouseMove={handleCardMove}
                onMouseLeave={handleCardLeave}
                className="service-card group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-7 text-center shadow-sm transition-shadow duration-200 hover:border-urban-olive/50 hover:shadow-xl"
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Top animated accent bar */}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1.5 origin-left scale-x-0 bg-gradient-to-r from-urban-olive via-urban-yellow to-urban-olive transition-transform duration-300 group-hover:scale-x-100"
                />

                {/* Number badge */}
                <span className="absolute top-4 right-5 font-display text-xs font-extrabold tracking-widest text-slate-300 transition-colors group-hover:text-urban-olive">
                  {service.num}
                </span>

                <div>
                  <div className="mx-auto h-28 w-28 overflow-hidden rounded-full border-4 border-urban-olive/20 bg-urban-navy shadow-md transition-all duration-300 group-hover:scale-105 group-hover:border-urban-yellow">
                    <img
                      src={service.image}
                      alt={service.title}
                      className={`h-full w-full scale-110 object-cover ${service.imagePosition}`}
                    />
                  </div>

                  <h3 className="font-display mt-5 text-xl font-bold text-urban-navy transition-colors group-hover:text-urban-olive">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-urban-muted">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-4">
                  <a
                    href={BUSINESS.phones.mobilePrimary.href}
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-urban-olive transition hover:text-urban-navy"
                  >
                    <span>Book Service</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </article>
            ))}


          </div>
        </div>
      </section>

      {/* Service Areas / Properties We Serve with GSAP 3D tilt cards */}
      <section ref={sectorsRef} id="manhole" className="border-t border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full bg-urban-olive/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-urban-olive">
              Service Areas
            </span>
            <h2 className="font-display mt-3 text-3xl font-extrabold text-urban-navy sm:text-4xl">
              Where We Serve Across Hyderabad
            </h2>
          </div>

          <div className="sectors-grid mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SECTORS_SERVED.map((sector) => {
              const Icon = sector.icon;
              return (
                <a
                  key={sector.title}
                  onMouseMove={handleCardMove}
                  onMouseLeave={handleCardLeave}
                  className="sector-card group relative flex flex-col items-center overflow-hidden rounded-2xl border border-slate-200 bg-urban-bg p-8 text-center shadow-sm transition-shadow duration-200 hover:border-urban-olive/50 hover:bg-white hover:shadow-xl"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border-4 border-urban-olive/20 bg-urban-olive text-urban-yellow shadow-sm transition-all duration-300 group-hover:scale-110 group-hover:border-urban-yellow">
                    <Icon className="h-10 w-10" />
                  </div>
                  <h3 className="font-display mt-5 text-xl font-bold text-urban-navy transition-colors group-hover:text-urban-olive">
                    {sector.title}
                  </h3>
                </a>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
