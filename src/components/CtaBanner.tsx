import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as THREE from 'three';
import { Phone, MessageCircle, MapPin } from 'lucide-react';
import ActionButton from './ActionButton';
import { BUSINESS } from '../data/business';

gsap.registerPlugin(ScrollTrigger);

export default function CtaBanner() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.cta-kinetic',
        { y: 28, scale: 0.96, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: section,
            start: 'top 85%',
            once: true,
          },
        }
      );

      gsap.to('.cta-logo-float', {
        y: -6,
        duration: 2.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, sectionRef);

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
      45,
      section.clientWidth / Math.max(1, section.clientHeight),
      0.1,
      100
    );
    camera.position.set(0, 1.5, 10);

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

      const rings: THREE.Mesh[] = [];
      for (let i = 0; i < 4; i++) {
        const geo = new THREE.TorusGeometry(2.2 + i * 1.1, 0.025, 12, 80);
        const mat = new THREE.MeshBasicMaterial({
          color: i % 2 === 0 ? '#415c07' : '#ca8a04',
          transparent: true,
          opacity: 0.22 - i * 0.03,
        });
        geometries.push(geo);
        materials.push(mat);
        const ring = new THREE.Mesh(geo, mat);
        ring.rotation.x = Math.PI / 2.6;
        scene.add(ring);
        rings.push(ring);
      }

      section.addEventListener('pointermove', onPointerMove);
      window.addEventListener('resize', onResize);

      let t = 0;
      const animate = () => {
        t += 0.015;
        rings.forEach((ring, idx) => {
          const pulse = 1 + Math.sin(t + idx * 0.9) * 0.06;
          ring.scale.set(pulse, pulse, 1);
          ring.rotation.z += 0.002 * (idx % 2 === 0 ? 1 : -1);
        });

        camera.position.x += (pointer.x * 0.9 - camera.position.x) * 0.04;
        camera.position.y += (1.5 - pointer.y * 0.6 - camera.position.y) * 0.04;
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

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-t border-slate-200 bg-white py-20 sm:py-24"
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <img
          src="/logo.png"
          alt={BUSINESS.name}
          className="cta-logo-float cta-kinetic mx-auto h-20 w-20 object-contain drop-shadow-md"
        />



        <h2 className="cta-kinetic font-display mt-4 text-3xl font-extrabold leading-tight text-urban-navy sm:text-5xl">
          Fast, Clean &amp; Reliable Septic Tank Cleaning
        </h2>

        <p className="cta-kinetic mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-urban-muted sm:text-base">
          Serving homes, apartments, and commercial properties from our Saidabad headquarters with modern vacuum tankers and high-pressure water jetting.
        </p>

        <div className="cta-kinetic mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <ActionButton href={BUSINESS.phones.mobilePrimary.href} variant="call">
            <Phone className="h-4 w-4" />
            <span>Call {BUSINESS.phones.mobilePrimary.display}</span>
          </ActionButton>

          <ActionButton
            href={BUSINESS.phones.mobilePrimary.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle className="h-4 w-4 text-urban-yellow" />
            <span>WhatsApp</span>
          </ActionButton>
        </div>

      </div>
    </section>
  );
}
