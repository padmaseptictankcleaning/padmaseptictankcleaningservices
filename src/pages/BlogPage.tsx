import { useEffect, useRef, useState, type MouseEvent } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as THREE from 'three';
import { Calendar, Clock, ArrowRight, X, Phone, BookOpen } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import ActionButton from '../components/ActionButton';
import LocationContact from '../components/LocationContact';
import { BLOG_POSTS, type BlogPost } from '../data/blog';
import { BUSINESS } from '../data/business';
import CtaBanner from '../components/CtaBanner';

gsap.registerPlugin(ScrollTrigger);

const CATEGORIES = ['All', ...Array.from(new Set(BLOG_POSTS.map((p) => p.category)))];

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const modalRef = useRef<HTMLDivElement | null>(null);

  const filteredPosts =
    selectedCategory === 'All'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.category === selectedCategory);

  const featuredPost = selectedCategory === 'All' ? filteredPosts[0] : null;
  const gridPosts = selectedCategory === 'All' ? filteredPosts.slice(1) : filteredPosts;

  // Three.js 3D floating geometric constellation
  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;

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

      const nodeCount = 70;
      const pts = new Float32Array(nodeCount * 3);
      for (let i = 0; i < nodeCount; i++) {
        pts[i * 3] = (Math.random() - 0.5) * 18;
        pts[i * 3 + 1] = (Math.random() - 0.5) * 10;
        pts[i * 3 + 2] = (Math.random() - 0.5) * 6;
      }

      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute('position', new THREE.BufferAttribute(pts, 3));
      const pMat = new THREE.PointsMaterial({
        color: '#415c07',
        size: 0.14,
        transparent: true,
        opacity: 0.3,
      });
      geometries.push(pGeo);
      materials.push(pMat);
      const cloud = new THREE.Points(pGeo, pMat);
      scene.add(cloud);

      const ringGeo = new THREE.IcosahedronGeometry(2.6, 1);
      const ringMat = new THREE.MeshBasicMaterial({
        color: '#ca8a04',
        wireframe: true,
        transparent: true,
        opacity: 0.12,
      });
      geometries.push(ringGeo);
      materials.push(ringMat);
      const poly = new THREE.Mesh(ringGeo, ringMat);
      poly.position.set(-3.5, 0.5, -1);
      scene.add(poly);

      section.addEventListener('pointermove', onPointerMove);
      window.addEventListener('resize', onResize);

      const animate = () => {
        cloud.rotation.y += 0.0012;
        poly.rotation.x += 0.0025;
        poly.rotation.y -= 0.003;

        camera.position.x += (pointer.x * 0.9 - camera.position.x) * 0.04;
        camera.position.y += (-pointer.y * 0.6 - camera.position.y) * 0.04;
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
    };
  }, []);

  // GSAP stagger reveal on category change
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.blog-card-anim',
        { y: 28, scale: 0.96, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.65,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [selectedCategory]);

  // GSAP modal entrance
  useEffect(() => {
    if (!activePost || !modalRef.current) return;
    gsap.fromTo(
      modalRef.current,
      { y: 24, scale: 0.95, opacity: 0 },
      { y: 0, scale: 1, opacity: 1, duration: 0.35, ease: 'power3.out' }
    );
  }, [activePost]);

  const handleCardMove = (e: MouseEvent<HTMLElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    gsap.to(card, {
      rotateY: x * 8,
      rotateX: -y * 8,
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


      <section
        ref={sectionRef}
        className="relative overflow-hidden bg-urban-bg py-16 sm:py-24"
      >
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Category Filter Bar */}
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>

              <h2 className="font-display mt-2 text-2xl font-extrabold text-urban-navy sm:text-3xl">
                Latest Guides &amp; Maintenance Tips
              </h2>
            </div>


          </div>

          {/* Featured Editorial Article */}
          {featuredPost && (
            <article
              onMouseMove={handleCardMove}
              onMouseLeave={handleCardLeave}
              style={{ transformStyle: 'preserve-3d' }}
              className="blog-card-anim mb-8 grid overflow-hidden rounded-3xl border border-slate-200 bg-white/95 shadow-lg backdrop-blur-md lg:grid-cols-12"
            >
              <div className="flex flex-col justify-between bg-urban-navy p-8 text-white lg:col-span-5">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-urban-yellow px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-urban-navy">
                    <BookOpen className="h-3.5 w-3.5" />
                    Featured Guide
                  </span>
                  <h3 className="font-display mt-5 text-2xl font-extrabold leading-snug text-white sm:text-3xl">
                    {featuredPost.title}
                  </h3>
                </div>
                <div className="mt-6 flex items-center gap-4 text-xs font-semibold text-slate-300">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5 text-urban-yellow" />
                    {featuredPost.date}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-urban-yellow" />
                    {featuredPost.readTime}
                  </span>
                </div>
              </div>

              <div className="flex flex-col justify-between p-8 lg:col-span-7">
                <div>
                  <span className="rounded-md bg-urban-olive/10 px-2.5 py-1 text-xs font-bold text-urban-olive">
                    {featuredPost.category}
                  </span>
                  <p className="mt-4 text-base leading-relaxed text-urban-slate">
                    {featuredPost.excerpt}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-urban-muted">
                    {featuredPost.content[0]}
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-5">
                  <button
                    type="button"
                    onClick={() => setActivePost(featuredPost)}
                    className="inline-flex items-center gap-2 rounded-md bg-urban-olive px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-urban-olive-dark"
                  >
                    <span>Read Full Article</span>
                    <ArrowRight className="h-4 w-4 text-urban-yellow" />
                  </button>
                </div>
              </div>
            </article>
          )}

          {/* Remaining Articles Grid */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {gridPosts.map((post) => (
              <article
                key={post.id}
                onMouseMove={handleCardMove}
                onMouseLeave={handleCardLeave}
                style={{ transformStyle: 'preserve-3d' }}
                className="blog-card-anim group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white/95 p-6 shadow-sm backdrop-blur-md transition-shadow hover:border-urban-olive/50 hover:shadow-xl"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-urban-olive via-urban-yellow to-urban-olive transition-transform duration-300 group-hover:scale-x-100"
                />

                <div>
                  <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-urban-muted">
                    <span className="rounded-md bg-urban-olive px-2.5 py-1 text-urban-yellow">
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {post.date}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="font-display mt-4 text-xl font-bold text-urban-navy group-hover:text-urban-olive">
                    {post.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-urban-muted">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    onClick={() => setActivePost(post)}
                    className="inline-flex items-center gap-2 text-sm font-bold text-urban-olive transition hover:text-urban-olive-dark"
                  >
                    <span>Read Full Article</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {activePost && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-urban-navy/85 p-4 backdrop-blur-sm"
          onClick={() => setActivePost(null)}
        >
          <div
            ref={modalRef}
            className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActivePost(null)}
              aria-label="Close article"
              className="absolute top-4 right-4 rounded-full bg-urban-bg p-2 text-urban-navy hover:bg-slate-200"
            >
              <X className="h-5 w-5" />
            </button>

            <span className="inline-block rounded-md bg-urban-olive px-2.5 py-1 text-xs font-bold text-urban-yellow">
              {activePost.category}
            </span>
            <h3 className="font-display mt-3 pr-8 text-2xl font-extrabold text-urban-navy">
              {activePost.title}
            </h3>
            <p className="mt-1 text-xs font-medium text-urban-muted">
              {activePost.date} • {activePost.readTime}
            </p>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-urban-slate sm:text-base">
              {activePost.content.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="mt-7 border-t border-slate-200 pt-5">
              <ActionButton href={BUSINESS.phones.mobilePrimary.href} variant="call">
                <Phone className="h-4 w-4" />
                <span>Call {BUSINESS.phones.mobilePrimary.display}</span>
              </ActionButton>
            </div>
          </div>
        </div>
      )}

      <CtaBanner />
    </>
  );
}
