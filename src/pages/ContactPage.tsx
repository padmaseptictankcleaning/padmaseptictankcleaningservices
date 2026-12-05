import { useEffect, useRef, type MouseEvent } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as THREE from 'three';
import { Phone, PhoneCall, MessageCircle, MapPin } from 'lucide-react';
import LocationContact from '../components/LocationContact';
import ActionButton from '../components/ActionButton';
import { BUSINESS } from '../data/business';

gsap.registerPlugin(ScrollTrigger);

export default function ContactPage() {
  const heroRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const section = heroRef.current;
    const canvas = canvasRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact-hero-anim',
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );

      gsap.fromTo(
        '.contact-quick-card',
        { y: 32, scale: 0.95, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform',
          delay: 0.2,
        }
      );
    }, heroRef);

    if (!canvas) {
      return () => ctx.revert();
    }

    let frameId = 0;
    let renderer: THREE.WebGLRenderer | null = null;
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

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
    camera.position.z = 10;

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

      // 3D Wireframe Dispatch Globe + Orbiting Ring
      const globeGeo = new THREE.SphereGeometry(2.4, 24, 18);
      const globeMat = new THREE.MeshBasicMaterial({
        color: '#415c07',
        wireframe: true,
        transparent: true,
        opacity: 0.13,
      });
      geometries.push(globeGeo);
      materials.push(globeMat);
      const globe = new THREE.Mesh(globeGeo, globeMat);
      globe.position.set(3.4, 0.2, -1);
      scene.add(globe);

      const orbitGeo = new THREE.TorusGeometry(3.3, 0.03, 12, 72);
      const orbitMat = new THREE.MeshBasicMaterial({
        color: '#ca8a04',
        transparent: true,
        opacity: 0.28,
      });
      geometries.push(orbitGeo);
      materials.push(orbitMat);
      const orbit = new THREE.Mesh(orbitGeo, orbitMat);
      orbit.position.set(3.4, 0.2, -1);
      orbit.rotation.x = 1.15;
      scene.add(orbit);

      section.addEventListener('pointermove', onPointerMove);
      window.addEventListener('resize', onResize);

      const animate = () => {
        globe.rotation.y += 0.003;
        orbit.rotation.z -= 0.004;

        camera.position.x += (pointer.x * 0.8 - camera.position.x) * 0.04;
        camera.position.y += (-pointer.y * 0.5 - camera.position.y) * 0.04;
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
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      renderer?.dispose();
      ctx.revert();
    };
  }, []);

  const handleCardMove = (e: MouseEvent<HTMLElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    gsap.to(card, {
      rotateY: x * 9,
      rotateX: -y * 9,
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
      {/* Three.js 3D Globe + GSAP Quick-Connect Dispatch Header */}
      <section
        ref={heroRef}
        className="relative overflow-hidden border-b border-slate-200 bg-urban-bg py-14 sm:py-20"
      >
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">

            <h1 className="contact-hero-anim font-display mt-3 text-3xl font-extrabold text-urban-navy sm:text-5xl">
              Get in Touch With {BUSINESS.name}
            </h1>
            <p className="contact-hero-anim mt-3 text-base leading-relaxed text-urban-muted">
              Reach our Saidabad dispatch desk directly by phone or WhatsApp for septic tank cleaning, vacuum tanker service, and high-pressure water jetting.
            </p>

          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">


            <div
              onMouseMove={handleCardMove}
              onMouseLeave={handleCardLeave}
              style={{ transformStyle: 'preserve-3d' }}
              className="contact-quick-card flex flex-col justify-between rounded-2xl border border-slate-200 bg-white/95 p-6 shadow-md backdrop-blur-md"
            >
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-urban-navy text-urban-yellow">
                  <PhoneCall className="h-6 w-6" />
                </div>
                <span className="mt-4 block text-xs font-bold uppercase tracking-wider text-urban-muted">
                  Contact Us Now
                </span>
                <p className="font-display mt-1 text-2xl font-extrabold text-urban-navy">
                  +91 {BUSINESS.phones.mobileSecondary.display}
                </p>

              </div>
              <div className="mt-5">
                <ActionButton href={BUSINESS.phones.mobileSecondary.href} variant="call" fullWidth>
                  <Phone className="h-4 w-4" />
                  <span>Call  Now</span>
                </ActionButton>
              </div>
            </div>

            <div
              onMouseMove={handleCardMove}
              onMouseLeave={handleCardLeave}
              style={{ transformStyle: 'preserve-3d' }}
              className="contact-quick-card flex flex-col justify-between rounded-2xl border border-slate-200 bg-white/95 p-6 shadow-md backdrop-blur-md"
            >
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-urban-yellow text-urban-navy">
                  <MessageCircle className="h-6 w-6" />
                </div>
                <span className="mt-4 block text-xs font-bold uppercase tracking-wider text-urban-muted">
                  Instant WhatsApp Booking
                </span>
                <p className="font-display mt-1 text-xl font-extrabold text-urban-navy">
                  Quick Quote
                </p>
                <p className="mt-1 text-xs text-urban-muted">
                  Share your Hyderabad location directly on WhatsApp.
                </p>
              </div>
              <div className="mt-5">
                <ActionButton
                  href={BUSINESS.phones.mobilePrimary.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  fullWidth
                >
                  <MessageCircle className="h-4 w-4 text-urban-yellow" />
                  <span>WhatsApp</span>
                </ActionButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      <LocationContact />
    </>
  );
}
