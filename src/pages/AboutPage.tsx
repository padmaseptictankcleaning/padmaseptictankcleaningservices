import { useEffect, useRef, type MouseEvent } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as THREE from 'three';
import { ShieldCheck, Truck, Leaf, Phone } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import About from '../components/About';
import LocationContact from '../components/LocationContact';
import ActionButton from '../components/ActionButton';
import { BUSINESS } from '../data/business';
import CtaBanner from '../components/CtaBanner';

gsap.registerPlugin(ScrollTrigger);

const PROCESS_STEPS = [
  { step: '01', title: 'Site Inspection', text: 'Quick arrival and tank/drainage assessment.' },
  { step: '02', title: 'Vacuum Extraction', text: 'High-suction, odor-controlled sludge pumping.' },
  { step: '03', title: 'Water Jetting', text: 'High-pressure clearing of pipelines & chokes.' },
  { step: '04', title: 'Eco-Safe Disposal', text: 'Responsible transport and clean site handover.' },
];

const CORE_PILLARS = [
  {
    title: 'Hygienic & Safe Operations',
    detail: 'Strict safety gear, sealed suction lines, and zero-mess site cleanup on every job.',
    icon: ShieldCheck,
  },
  {
    title: 'Advanced Vacuum & Jetting Fleet',
    detail: 'Modern vacuum tankers and high-pressure jetting units for residential and commercial sites.',
    icon: Truck,
  },
  {
    title: 'Eco-Responsible Waste Disposal',
    detail: 'Compliant transport and environmentally safe disposal protecting Hyderabad’s water & soil.',
    icon: Leaf,
  },
];

export default function AboutPage() {
  const showcaseRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const processRef = useRef<HTMLElement | null>(null);

  // Three.js 3D Icosahedron & Particle Halo + GSAP ScrollTrigger animations
  useEffect(() => {
    const showcase = showcaseRef.current;
    const canvas = canvasRef.current;
    const processEl = processRef.current;

    const ctx = gsap.context(() => {
      if (showcase) {
        gsap.fromTo(
          '.about-pillar-card',
          { y: 34, scale: 0.95, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.75,
            stagger: 0.12,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: showcase,
              start: 'top 82%',
              once: true,
            },
          }
        );
      }

      if (processEl) {
        gsap.fromTo(
          '.about-step-line',
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: processEl,
              start: 'top 84%',
              once: true,
            },
          }
        );

        gsap.fromTo(
          '.about-step-card',
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.12,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: processEl,
              start: 'top 84%',
              once: true,
            },
          }
        );
      }
    });

    if (!showcase || !canvas) {
      return () => ctx.revert();
    }

    let frameId = 0;
    let renderer: THREE.WebGLRenderer | null = null;
    let icoGeo: THREE.IcosahedronGeometry | null = null;
    let icoMat: THREE.MeshBasicMaterial | null = null;
    let ptsGeo: THREE.BufferGeometry | null = null;
    let ptsMat: THREE.PointsMaterial | null = null;

    const pointer = { x: 0, y: 0 };
    const onPointerMove = (e: PointerEvent) => {
      const rect = showcase.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    const camera = new THREE.PerspectiveCamera(
      50,
      showcase.clientWidth / Math.max(1, showcase.clientHeight),
      0.1,
      100
    );
    camera.position.z = 10;

    const onResize = () => {
      if (!renderer || !showcase) return;
      camera.aspect = showcase.clientWidth / Math.max(1, showcase.clientHeight);
      camera.updateProjectionMatrix();
      renderer.setSize(showcase.clientWidth, showcase.clientHeight);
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
      renderer.setSize(showcase.clientWidth, showcase.clientHeight);

      icoGeo = new THREE.IcosahedronGeometry(2.8, 1);
      icoMat = new THREE.MeshBasicMaterial({
        color: '#415c07',
        wireframe: true,
        transparent: true,
        opacity: 0.12,
      });
      const mesh = new THREE.Mesh(icoGeo, icoMat);
      mesh.position.set(3.2, 0, 0);
      scene.add(mesh);

      const count = 160;
      const pos = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        pos[i * 3] = (Math.random() - 0.5) * 18;
        pos[i * 3 + 1] = (Math.random() - 0.5) * 9;
        pos[i * 3 + 2] = (Math.random() - 0.5) * 6;
      }
      ptsGeo = new THREE.BufferGeometry();
      ptsGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      ptsMat = new THREE.PointsMaterial({
        color: '#ca8a04',
        size: 0.08,
        transparent: true,
        opacity: 0.42,
      });
      const points = new THREE.Points(ptsGeo, ptsMat);
      scene.add(points);

      showcase.addEventListener('pointermove', onPointerMove);
      window.addEventListener('resize', onResize);

      const animate = () => {
        mesh.rotation.x += 0.003;
        mesh.rotation.y += 0.004;
        points.rotation.y -= 0.0012;

        camera.position.x += (pointer.x * 0.9 - camera.position.x) * 0.04;
        camera.position.y += (-pointer.y * 0.6 - camera.position.y) * 0.04;
        camera.lookAt(0, 0, 0);

        renderer!.render(scene, camera);
        frameId = window.requestAnimationFrame(animate);
      };
      animate();
    } catch {
      // Graceful fallback if WebGL is unavailable
    }

    return () => {
      window.cancelAnimationFrame(frameId);
      showcase.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      icoGeo?.dispose();
      icoMat?.dispose();
      ptsGeo?.dispose();
      ptsMat?.dispose();
      renderer?.dispose();
      ctx.revert();
    };
  }, []);

  const handleCardMove = (e: MouseEvent<HTMLElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    gsap.to(card, {
      rotateY: ((x / rect.width) - 0.5) * 10,
      rotateX: (0.5 - y / rect.height) * 10,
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


      {/* Three.js 3D Mission & Core Pillars Section */}
      <section
        ref={showcaseRef}
        className="relative overflow-hidden border-b border-slate-200 py-16 sm:py-20"
      >
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block rounded-full bg-urban-olive/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-urban-olive">
              About Us
            </span>
            <h2 className="font-display mt-3 text-3xl font-extrabold text-urban-navy sm:text-4xl">
              Modern Sanitation Backed by Experience
            </h2>
            <p className="mt-4 text-base leading-relaxed text-urban-muted">
              {BUSINESS.about}
            </p>

          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {CORE_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  onMouseMove={handleCardMove}
                  onMouseLeave={handleCardLeave}
                  style={{ transformStyle: 'preserve-3d' }}
                  className="about-pillar-card rounded-2xl border border-slate-200 bg-white/95 p-6 shadow-sm backdrop-blur-md transition-colors hover:border-urban-olive/50"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-urban-olive text-urban-yellow">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-display mt-4 text-lg font-bold text-urban-navy">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-urban-muted">
                    {pillar.detail}
                  </p>
                </div>


              );
            })}
          </div>
          <br /><br /><br />

        </div>
      </section>

      <About />

      {/* GSAP 4-Step Process Section */}
      <section ref={processRef} className="bg-urban-bg py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full bg-urban-olive/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-urban-olive">
              How We Work
            </span>
            <h2 className="font-display mt-3 text-3xl font-extrabold text-urban-navy sm:text-4xl">
              Our 4-Step Cleaning Process
            </h2>
          </div>

          <div className="relative mt-12">
            <div
              aria-hidden="true"
              className="about-step-line absolute top-11 left-0 hidden h-1 w-full origin-left bg-gradient-to-r from-urban-olive via-urban-yellow to-urban-olive md:block"
            />

            <div className="relative z-10 grid gap-6 md:grid-cols-4">
              {PROCESS_STEPS.map((item) => (
                <div
                  key={item.step}
                  onMouseMove={handleCardMove}
                  onMouseLeave={handleCardLeave}
                  style={{ transformStyle: 'preserve-3d' }}
                  className="about-step-card rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:border-urban-olive/50 hover:shadow-lg"
                >
                  <span className="font-display inline-flex h-11 w-11 items-center justify-center rounded-xl bg-urban-olive text-sm font-extrabold text-urban-yellow shadow-sm">
                    {item.step}
                  </span>
                  <h3 className="font-display mt-4 text-lg font-bold text-urban-navy">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-urban-muted">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <CtaBanner />

    </>
  );
}
