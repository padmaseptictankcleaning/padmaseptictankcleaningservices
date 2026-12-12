import { useEffect, useRef, useState, type MouseEvent } from 'react';
import gsap from 'gsap';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';

const GALLERY_IMAGES = [
  {
    src: '/media/gallery-stp-crew.jpg',
    title: 'STP Crew & Valve Inspection',
    caption: 'Trained technicians in safety helmets servicing commercial STP chambers and valves.',
    imagePosition: 'object-top',
  },
  {
    src: '/media/gallery-safety-fleet.jpg',
    title: 'High-Visibility Safety Operations',
    caption: 'PPE-equipped crew operating sealed vacuum tankers for clean site servicing.',
    imagePosition: 'object-center',
  },
  {
    src: '/media/gallery-chamber-hose.jpg',
    title: 'Building Chamber Suction',
    caption: 'Technician in safety helmet routing vacuum suction hose into side chamber.',
    imagePosition: 'object-top',
  },
  {
    src: '/media/gallery-commercial-tanker.jpg',
    title: 'Commercial Facility Pumping',
    caption: 'Vacuum tanker connected directly to a commercial building drainage line.',
    imagePosition: 'object-center',
  },
  {
    src: '/media/gallery-long-hose.jpg',
    title: 'Long-Reach Hose Deployment',
    caption: 'Extended suction line reaching remote septic pits from our vacuum tanker.',
    imagePosition: 'object-center',
  },
  {
    src: '/media/gallery-apartment-pit.jpg',
    title: 'Apartment Site Desludging',
    caption: 'Deep pit sludge extraction serving residential apartment complexes.',
    imagePosition: 'object-center',
  },
  {
    src: '/media/gallery-crew-tanker.jpg',
    title: 'Our Field Fleet & Crew',
    caption: 'Dedicated Eicher vacuum tanker crew ready for rapid Hyderabad dispatch.',
    imagePosition: 'object-top',
  },
  {
    src: '/media/gallery-hose-coupling.jpg',
    title: 'Sealed Hose Coupling',
    caption: 'Heavy-duty suction hose setup for spill-free vacuum pumping.',
    imagePosition: 'object-center',
  },
  {
    src: '/media/gallery-residential-lane.jpg',
    title: 'Narrow Lane Access',
    caption: 'Serving tight residential lanes with long-reach suction equipment.',
    imagePosition: 'object-center',
  },
  {
    src: '/media/gallery-industrial-site.jpg',
    title: 'Industrial & Warehouse Service',
    caption: 'Vacuum suction tanker deployed at commercial and industrial premises.',
    imagePosition: 'object-center',
  },
  {
    src: '/media/gallery-deep-tank.jpg',
    title: 'Deep Rectangular Tank Cleaning',
    caption: 'Thorough bottom sludge removal inside large underground septic tanks.',
    imagePosition: 'object-center',
  },
  {
    src: '/media/gallery-pipe-pit.jpg',
    title: 'Multi-Line Chamber Maintenance',
    caption: 'Clearing and inspecting multi-pipe drainage and sump chambers.',
    imagePosition: 'object-center',
  },
];

export default function FlipGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);

  const total = GALLERY_IMAGES.length;

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % total);

  // GSAP 3D Coverflow positioning whenever activeIndex changes
  useEffect(() => {
    cardRefs.current.forEach((card, idx) => {
      if (!card) return;
      let offset = idx - activeIndex;
      if (offset > total / 2) offset -= total;
      if (offset < -total / 2) offset += total;

      const absOffset = Math.abs(offset);
      const isCenter = offset === 0;

      gsap.to(card, {
        xPercent: offset * 62,
        scale: isCenter ? 1 : Math.max(0.72, 1 - absOffset * 0.16),
        rotateY: offset * -24,
        rotateX: 0,
        zIndex: isCenter ? 30 : 20 - absOffset,
        opacity: absOffset > 2 ? 0 : absOffset > 1 ? 0.35 : isCenter ? 1 : 0.78,
        pointerEvents: absOffset > 2 ? 'none' : 'auto',
        transformPerspective: 1100,
        duration: 0.65,
        ease: 'power3.out',
      });
    });
  }, [activeIndex, total]);

  const handleCenterTilt = (e: MouseEvent<HTMLDivElement>, idx: number) => {
    if (idx !== activeIndex) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    gsap.to(card, {
      rotateY: ((x / rect.width) - 0.5) * 12,
      rotateX: (0.5 - y / rect.height) * 10,
      duration: 0.3,
      ease: 'power2.out',
    });
  };

  const handleCenterLeave = (e: MouseEvent<HTMLDivElement>, idx: number) => {
    if (idx !== activeIndex) return;
    gsap.to(e.currentTarget, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.45,
      ease: 'power3.out',
    });
  };

  const activeItem = GALLERY_IMAGES[activeIndex];

  return (
    <section className="relative overflow-hidden border-t border-slate-200 bg-white py-16 sm:py-24">
      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center px-4 sm:px-6 lg:px-8">
        <div className="text-center">

          <h2 className="font-display mt-3 text-3xl font-extrabold text-urban-navy sm:text-4xl">
            Our Work Gallery
          </h2>
        </div>

        {/* GSAP 3D Coverflow Stage */}
        <div className="relative mt-10 flex h-[320px] w-full max-w-4xl items-center justify-center sm:h-[380px]">
          {GALLERY_IMAGES.map((img, idx) => {
            const isCenter = idx === activeIndex;
            return (
              <div
                key={img.src}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                onClick={() => (isCenter ? setLightboxOpen(true) : setActiveIndex(idx))}
                onMouseMove={(e) => handleCenterTilt(e, idx)}
                onMouseLeave={(e) => handleCenterLeave(e, idx)}
                style={{ transformStyle: 'preserve-3d' }}
                className={`absolute w-[240px] cursor-pointer overflow-hidden rounded-2xl border-2 bg-urban-navy shadow-2xl transition-colors sm:w-[320px] ${isCenter ? 'border-urban-yellow' : 'border-white/25'
                  }`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-urban-navy">
                  <img
                    src={img.src}
                    alt={img.title}
                    className={`h-full w-full scale-105 object-cover ${img.imagePosition}`}
                  />
                  {isCenter && (
                    <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full bg-urban-navy/85 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-xs">
                      <Maximize2 className="h-3 w-3 text-urban-yellow" />
                      <span>Expand</span>
                    </span>
                  )}
                </div>
                <div className="bg-urban-navy px-4 py-3 text-left text-white">
                  <h3 className="font-display text-sm font-bold text-urban-yellow">
                    {img.title}
                  </h3>
                  <p className="mt-0.5 line-clamp-1 text-xs text-slate-300">
                    {img.caption}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Navigation Controls & Dots */}
        <div className="mt-8 flex items-center gap-4">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous image"
            className="inline-flex items-center gap-1.5 rounded-md bg-urban-navy px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-urban-slate"
          >
            <ChevronLeft className="h-4 w-4 text-urban-yellow" />
            <span>Previous</span>
          </button>

          <div className="flex items-center gap-2">
            {GALLERY_IMAGES.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`View slide ${idx + 1}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-2.5 rounded-full transition-all ${idx === activeIndex ? 'w-7 bg-urban-olive' : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                  }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next image"
            className="inline-flex items-center gap-1.5 rounded-md bg-urban-olive px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-urban-olive-dark"
          >
            <span>Next</span>
            <ChevronRight className="h-4 w-4 text-urban-yellow" />
          </button>
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-urban-navy/90 p-4 backdrop-blur-sm"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative max-h-[90vh] max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close preview"
              className="absolute top-3 right-3 z-10 rounded-full bg-urban-navy/85 p-2 text-white hover:bg-urban-navy"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={activeItem.src}
              alt={activeItem.title}
              className="max-h-[75vh] w-full bg-urban-navy object-contain"
            />
            <div className="p-4">
              <h4 className="font-display text-base font-bold text-urban-navy">
                {activeItem.title}
              </h4>
              <p className="mt-1 text-sm text-urban-muted">{activeItem.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
