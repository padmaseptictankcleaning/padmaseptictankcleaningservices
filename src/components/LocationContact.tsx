import { useEffect, useRef, useState, type FormEvent } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as THREE from 'three';
import {
  MapPin,
  Phone,
  PhoneCall,
  Clock,
  Navigation,
  Send,
  CheckCircle2,
  MessageCircle,
} from 'lucide-react';
import ActionButton from './ActionButton';
import { BUSINESS, SERVICES } from '../data/business';

gsap.registerPlugin(ScrollTrigger);

export default function LocationContact() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [area, setArea] = useState('');
  const [service, setService] = useState(SERVICES[0].title);
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const contactSectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const section = contactSectionRef.current;
    if (!section) return;

    // GSAP ScrollTrigger staggered entrance for Contact cards and Appointment form
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact-info-card',
        { x: -34, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: section,
            start: 'top 82%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.contact-form-card',
        { y: 38, scale: 0.96, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: section,
            start: 'top 82%',
            once: true,
          },
        }
      );
    }, contactSectionRef);

    // Three.js interactive 3D particle wave background
    const canvas = canvasRef.current;
    if (!canvas) {
      return () => ctx.revert();
    }

    let animationFrameId = 0;
    let renderer: THREE.WebGLRenderer | null = null;
    let geometry: THREE.BufferGeometry | null = null;
    let material: THREE.PointsMaterial | null = null;

    const pointer = { x: 0, y: 0 };
    const handlePointerMove = (e: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    const handleResize = () => {
      if (!renderer || !section) return;
      const width = section.clientWidth;
      const height = section.clientHeight;
      camera.aspect = width / Math.max(1, height);
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    const camera = new THREE.PerspectiveCamera(
      55,
      section.clientWidth / Math.max(1, section.clientHeight),
      0.1,
      100
    );
    camera.position.set(0, 3.2, 12);

    try {
      const scene = new THREE.Scene();
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(section.clientWidth, section.clientHeight);

      const cols = 38;
      const rows = 24;
      const count = cols * rows;
      const positions = new Float32Array(count * 3);
      const colors = new Float32Array(count * 3);

      const goldColor = new THREE.Color('#ca8a04');
      const oliveColor = new THREE.Color('#415c07');
      const skyColor = new THREE.Color('#00102e');

      let ptr = 0;
      for (let ix = 0; ix < cols; ix++) {
        for (let iz = 0; iz < rows; iz++) {
          const x = (ix - cols / 2) * 0.72;
          const z = (iz - rows / 2) * 0.72;
          positions[ptr * 3] = x;
          positions[ptr * 3 + 1] = 0;
          positions[ptr * 3 + 2] = z;

          const c = ptr % 5 === 0 ? goldColor : ptr % 3 === 0 ? oliveColor : skyColor;
          colors[ptr * 3] = c.r;
          colors[ptr * 3 + 1] = c.g;
          colors[ptr * 3 + 2] = c.b;
          ptr++;
        }
      }

      geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

      material = new THREE.PointsMaterial({
        size: 0.12,
        vertexColors: true,
        transparent: true,
        opacity: 0.45,
      });

      const points = new THREE.Points(geometry, material);
      points.rotation.x = 0.25;
      scene.add(points);

      section.addEventListener('pointermove', handlePointerMove);
      window.addEventListener('resize', handleResize);

      let elapsed = 0;
      const animate = () => {
        elapsed += 0.025;
        const posAttr = geometry!.getAttribute('position') as THREE.BufferAttribute;
        let idx = 0;
        for (let ix = 0; ix < cols; ix++) {
          for (let iz = 0; iz < rows; iz++) {
            const waveY =
              Math.sin((ix + elapsed) * 0.35) * 0.55 +
              Math.cos((iz + elapsed) * 0.4) * 0.45;
            posAttr.setY(idx, waveY);
            idx++;
          }
        }
        posAttr.needsUpdate = true;

        points.rotation.y += (pointer.x * 0.18 - points.rotation.y) * 0.04;
        camera.position.y += (3.2 - pointer.y * 0.8 - camera.position.y) * 0.04;
        camera.lookAt(0, 0, 0);

        renderer!.render(scene, camera);
        animationFrameId = window.requestAnimationFrame(animate);
      };

      animate();
    } catch {
      // Fallback gracefully if WebGL is unavailable
    }

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      section.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      geometry?.dispose();
      material?.dispose();
      renderer?.dispose();
      ctx.revert();
    };
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    const text = [
      `Hello Padma Septic Tank Cleaners,`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Area: ${area || 'Hyderabad'}`,
      `Service: ${service}`,
      notes ? `Details: ${notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const waUrl = `${BUSINESS.phones.mobilePrimary.whatsapp}?text=${encodeURIComponent(text)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <>


      {/* Contact & Book An Appointment with Three.js 3D Particle Wave & GSAP */}
      <section
        ref={contactSectionRef}
        id="contact"
        className="relative overflow-hidden py-16 sm:py-24"
      >
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-70"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            {/* Left: Contact Info Cards */}
            <div className="lg:col-span-5">

              <h2 className="font-display mt-3 text-3xl font-extrabold text-urban-navy sm:text-4xl">
                Contact Us
              </h2>
              <p className="mt-2 text-sm text-urban-muted">
                Reach out to Padma Septic Tank Cleaners for prompt service across Saidabad and Hyderabad.
              </p>

              <div className="mt-7 space-y-4">
                <div className="contact-info-card flex items-start gap-4 rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-sm backdrop-blur-md transition hover:border-urban-olive/50">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-urban-olive text-urban-yellow">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-bold text-urban-navy">
                      Working hours
                    </h3>
                    <p className="mt-1 text-sm text-urban-slate">
                      Mon - Sat: 10:00 AM - 07:00 PM
                    </p>
                    <p className="text-sm text-urban-slate">
                      Sunday: 09:00 AM - 06:00 PM
                    </p>
                    <p className="mt-1 text-xs font-bold text-urban-olive">
                      24/7 Emergency Tanker Dispatch Available
                    </p>
                  </div>
                </div>

                <div className="contact-info-card flex items-start gap-4 rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-sm backdrop-blur-md transition hover:border-urban-olive/50">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-urban-olive text-urban-yellow">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-bold text-urban-navy">
                      Address
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-urban-slate">
                      {BUSINESS.address.full}
                    </p>
                    <a
                      href={BUSINESS.address.mapsQueryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-urban-olive hover:underline"
                    >
                      <Navigation className="h-3.5 w-3.5" />
                      <span>Open in Google Maps</span>
                    </a>
                  </div>
                </div>

                <div className="contact-info-card flex items-start gap-4 rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-sm backdrop-blur-md transition hover:border-urban-olive/50">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-urban-olive text-urban-yellow">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-display text-sm font-bold text-urban-navy">
                      Phone number
                    </h3>
                    <a
                      href={BUSINESS.phones.mobilePrimary.href}
                      className="block text-base font-extrabold text-urban-navy hover:text-urban-olive"
                    >
                      +91 {BUSINESS.phones.mobilePrimary.display}
                    </a>
                    <a
                      href={BUSINESS.phones.mobileSecondary.href}
                      className="block text-base font-extrabold text-urban-navy hover:text-urban-olive"
                    >
                      +91 {BUSINESS.phones.mobileSecondary.display}
                    </a>
                    <a
                      href={BUSINESS.phones.landline.href}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-urban-slate hover:text-urban-olive"
                    >
                      <PhoneCall className="h-3.5 w-3.5" />
                      <span>Landline: {BUSINESS.phones.landline.display}</span>
                    </a>
                  </div>
                </div>


              </div>
            </div>

            {/* Right: Elevated Book An Appointment Card */}
            <div className="lg:col-span-7">
              <div className="contact-form-card rounded-2xl border border-white/20 bg-white/95 p-6 text-urban-slate shadow-2xl backdrop-blur-md sm:p-8">
                <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-5">
                  <div>
                    <h2 className="font-display text-2xl font-extrabold text-urban-navy">
                      Book An Appointment
                    </h2>
                    <p className="mt-1 text-sm text-urban-muted">
                      Fill in your details below to book via WhatsApp or request an instant callback.
                    </p>
                  </div>
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-urban-olive text-urban-yellow shadow-sm">
                    <MessageCircle className="h-6 w-6" />
                  </div>
                </div>

                {submitted && (
                  <div className="mt-5 flex items-start gap-3 rounded-lg border border-urban-olive/30 bg-urban-olive/10 p-4 text-sm text-urban-navy">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-urban-olive" />
                    <div>
                      <p className="font-semibold">Appointment request prepared for WhatsApp!</p>
                      <p className="mt-0.5 text-urban-slate">
                        If WhatsApp did not open automatically, please call{' '}
                        <a href={BUSINESS.phones.mobilePrimary.href} className="font-bold underline">
                          {BUSINESS.phones.mobilePrimary.display}
                        </a>{' '}
                        directly.
                      </p>
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="req-name" className="block text-xs font-bold uppercase tracking-wider text-urban-slate">
                        Your Name *
                      </label>
                      <input
                        id="req-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Ramesh Kumar"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-urban-bg px-4 py-3 text-sm text-urban-navy outline-none transition focus:border-urban-olive focus:bg-white"
                      />
                    </div>
                    <div>
                      <label htmlFor="req-phone" className="block text-xs font-bold uppercase tracking-wider text-urban-slate">
                        Phone Number *
                      </label>
                      <input
                        id="req-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="10-digit mobile number"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-urban-bg px-4 py-3 text-sm text-urban-navy outline-none transition focus:border-urban-olive focus:bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="req-area" className="block text-xs font-bold uppercase tracking-wider text-urban-slate">
                        Locality / Area in Hyderabad *
                      </label>
                      <input
                        id="req-area"
                        type="text"
                        required
                        value={area}
                        onChange={(e) => setArea(e.target.value)}
                        placeholder="e.g. Saidabad, Dilsukhnagar"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-urban-bg px-4 py-3 text-sm text-urban-navy outline-none transition focus:border-urban-olive focus:bg-white"
                      />
                    </div>
                    <div>
                      <label htmlFor="req-service" className="block text-xs font-bold uppercase tracking-wider text-urban-slate">
                        Service Required
                      </label>
                      <select
                        id="req-service"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-urban-bg px-4 py-3 text-sm text-urban-navy outline-none transition focus:border-urban-olive focus:bg-white"
                      >
                        {SERVICES.map((s) => (
                          <option key={s.id} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="req-notes" className="block text-xs font-bold uppercase tracking-wider text-urban-slate">
                      Message / Additional Details (Optional)
                    </label>
                    <textarea
                      id="req-notes"
                      rows={4}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Tank size, urgency, landmark, or preferred time..."
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-urban-bg px-4 py-3 text-sm text-urban-navy outline-none transition focus:border-urban-olive focus:bg-white"
                    />
                  </div>

                  <ActionButton type="submit" fullWidth>
                    <Send className="h-4 w-4 text-urban-yellow" />
                    <span>Book Appointment via WhatsApp</span>
                  </ActionButton>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width Verified Google Map */}
      <section id="location" className="border-t border-slate-200 bg-urban-bg py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-extrabold text-urban-navy sm:text-3xl">
                Our Location — Saroornagar, Singareni Colony, Saidabad
              </h2>
              <p className="mt-1 text-sm text-urban-muted">
                {BUSINESS.address.full} (Verified Coordinates: {BUSINESS.address.coordinates})
              </p>
            </div>
            <a
              href={BUSINESS.address.mapsQueryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-md bg-urban-olive px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition hover:bg-urban-olive-dark"
            >
              <Navigation className="h-3.5 w-3.5 text-urban-yellow" />
              <span>Open Pin in Google Maps</span>
            </a>
          </div>

          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <iframe
              title={`Padma Septic Tank Cleaners — ${BUSINESS.address.full}`}
              src={BUSINESS.address.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[380px] w-full border-0 sm:h-[420px]"
            />
          </div>
        </div>
      </section>
    </>
  );
}
