import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as THREE from 'three';
import { Check, Phone } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import Services from '../components/Services';
import LocationContact from '../components/LocationContact';
import ActionButton from '../components/ActionButton';
import { BUSINESS, SERVICES } from '../data/business';
import CtaBanner from '../components/CtaBanner';

gsap.registerPlugin(ScrollTrigger);

export default function ServicesPage() {
  const timelineSectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const section = timelineSectionRef.current;
    const canvas = canvasRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Scrubbed center vertical timeline spine
      gsap.fromTo(
        '.svc-timeline-spine',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.svc-timeline-list',
            start: 'top 75%',
            end: 'bottom 70%',
            scrub: true,
          },
        }
      );

      // Alternating left/right row entrances
      gsap.utils.toArray<HTMLElement>('.svc-timeline-row').forEach((row, idx) => {
        const fromX = idx % 2 === 0 ? -44 : 44;
        gsap.fromTo(
          row,
          { x: fromX, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: row,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });
    }, timelineSectionRef);

    if (!canvas) {
      return () => ctx.revert();
    }

    let frameId = 0;
    let renderer: THREE.WebGLRenderer | null = null;
    let geo: THREE.BufferGeometry | null = null;
    let mat: THREE.PointsMaterial | null = null;

    const pointer = { x: 0, y: 0 };
    const onPointerMove = (e: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    const camera = new THREE.PerspectiveCamera(
      48,
      section.clientWidth / Math.max(1, section.clientHeight),
      0.1,
      100
    );
    camera.position.z = 12;

    const onResize = () => {
      if (!renderer || !section) return;
      camera.aspect = section.clientWidth / Math.max(1, section.clientHeight);
      camera.updateProjectionMatrix();
      renderer.setSize(section.clientWidth, section.clientHeight);
    };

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

      // 3D Double-Helix Lattice
      const steps = 90;
      const count = steps * 2;
      const positions = new Float32Array(count * 3);
      const colors = new Float32Array(count * 3);

      const cOlive = new THREE.Color('#415c07');
      const cGold = new THREE.Color('#ca8a04');

      for (let i = 0; i < steps; i++) {
        const angle = i * 0.28;
        const y = (i - steps / 2) * 0.22;
        const radius = 2.4;

        // Strand A
        positions[i * 6] = Math.cos(angle) * radius;
        positions[i * 6 + 1] = y;
        positions[i * 6 + 2] = Math.sin(angle) * radius;
        colors[i * 6] = cOlive.r;
        colors[i * 6 + 1] = cOlive.g;
        colors[i * 6 + 2] = cOlive.b;

        // Strand B
        positions[i * 6 + 3] = Math.cos(angle + Math.PI) * radius;
        positions[i * 6 + 4] = y;
        positions[i * 6 + 5] = Math.sin(angle + Math.PI) * radius;
        colors[i * 6 + 3] = cGold.r;
        colors[i * 6 + 4] = cGold.g;
        colors[i * 6 + 5] = cGold.b;
      }

      geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

      mat = new THREE.PointsMaterial({
        size: 0.13,
        vertexColors: true,
        transparent: true,
        opacity: 0.32,
      });

      const helix = new THREE.Points(geo, mat);
      scene.add(helix);

      section.addEventListener('pointermove', onPointerMove);
      window.addEventListener('resize', onResize);

      const animate = () => {
        helix.rotation.y += 0.004;
        helix.rotation.z = pointer.x * 0.15;
        camera.position.y += (-pointer.y * 0.8 - camera.position.y) * 0.04;
        camera.lookAt(0, 0, 0);

        renderer!.render(scene, camera);
        frameId = window.requestAnimationFrame(animate);
      };
      animate();
    } catch {
      // Graceful fallback
    }

    return () => {
      window.cancelAnimationFrame(frameId);
      section.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      geo?.dispose();
      mat?.dispose();
      renderer?.dispose();
      ctx.revert();
    };
  }, []);

  return (
    <>

      <Services />

      {/* Alternating Split-Timeline Service Roadmap + Three.js 3D Helix */}
      <section
        ref={timelineSectionRef}
        className="relative overflow-hidden border-t border-slate-200 bg-urban-bg py-16 sm:py-24"
      >
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full bg-urban-olive/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-urban-olive">
              Service Roadmap
            </span>
            <h2 className="font-display mt-3 text-3xl font-extrabold text-urban-navy sm:text-4xl">
              End-to-End Sanitation Capabilities
            </h2>
          </div>

          <div className="svc-timeline-list relative mt-14 space-y-10">
            {/* Center Vertical Spine */}
            <div
              aria-hidden="true"
              className="svc-timeline-spine absolute top-0 bottom-0 left-1/2 hidden w-1 -translate-x-1/2 origin-top bg-gradient-to-b from-urban-olive via-urban-yellow to-urban-olive lg:block"
            />

            {SERVICES.map((s, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <div
                  key={s.id}
                  className={`svc-timeline-row relative flex flex-col items-center lg:flex-row ${isLeft ? 'lg:justify-start' : 'lg:justify-end'
                    }`}
                >
                  {/* Center Step Node */}
                  <div className="z-10 mb-4 flex h-12 w-12 items-center justify-center rounded-full border-4 border-white bg-urban-olive font-display text-sm font-extrabold text-urban-yellow shadow-md lg:mb-0 lg:absolute lg:left-1/2 lg:-translate-x-1/2">
                    0{idx + 1}
                  </div>

                  {/* Card */}
                  <div className="w-full rounded-2xl border border-slate-200 bg-white/95 p-7 shadow-md backdrop-blur-md transition hover:border-urban-olive/50 hover:shadow-xl lg:w-[45%]">
                    <span className="inline-block rounded-md bg-urban-olive px-3 py-1 text-xs font-bold uppercase tracking-wider text-urban-yellow">
                      {s.tagline}
                    </span>
                    <h3 className="font-display mt-3 text-xl font-extrabold text-urban-navy">
                      {s.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-urban-muted">
                      {s.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {s.highlights.map((h) => (
                        <span
                          key={h}
                          className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-urban-bg px-3 py-1 text-xs font-semibold text-urban-slate"
                        >
                          <Check className="h-3.5 w-3.5 text-urban-olive" />
                          <span>{h}</span>
                        </span>
                      ))}
                    </div>

                    <div className="mt-6">
                      <ActionButton href={BUSINESS.phones.mobilePrimary.href} variant="call">
                        <Phone className="h-4 w-4" />
                        <span>Call {BUSINESS.phones.mobilePrimary.display}</span>
                      </ActionButton>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
