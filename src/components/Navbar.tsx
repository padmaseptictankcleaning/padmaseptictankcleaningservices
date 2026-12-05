import { useEffect, useRef, useState, type MouseEvent } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Phone, Menu, X, ChevronDown } from 'lucide-react';
import ActionButton from './ActionButton';
import { BUSINESS } from '../data/business';
import { AREA_PAGES } from '../data/pages';

gsap.registerPlugin(ScrollTrigger);

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export default function Navbar({ currentPath, onNavigate }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);

  const moveBlob = (target: HTMLElement) => {
    const navEl = navRef.current;
    if (!navEl) return;
    const nav = navEl.getBoundingClientRect();
    const rect = target.getBoundingClientRect();
    gsap.to('.blob', {
      left: rect.left - nav.left - 8,
      width: rect.width + 16,
      opacity: 1,
      duration: 0.4,
      ease: 'power2.out',
    });
  };

  const snapBlobToActive = () => {
    const navEl = navRef.current;
    if (!navEl) return;
    const activeEl = navEl.querySelector<HTMLElement>('[data-active="true"]');
    if (activeEl) {
      moveBlob(activeEl);
    } else {
      gsap.to('.blob', { opacity: 0, duration: 0.25 });
    }
  };

  useEffect(() => {
    snapBlobToActive();
    window.addEventListener('resize', snapBlobToActive);
    return () => window.removeEventListener('resize', snapBlobToActive);
  }, [currentPath]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const showAnim = gsap
        .from('.main-tool-bar', {
          yPercent: -100,
          paused: true,
          duration: 0.2,
        })
        .progress(1);

      ScrollTrigger.create({
        start: 'top top',
        end: 'max',
        onUpdate: (self) => {
          if (self.direction === -1) {
            showAnim.play();
          } else {
            showAnim.reverse();
          }
        },
      });
    });

    return () => ctx.revert();
  }, []);

  const handleNav = (e: MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    setOpen(false);
    onNavigate(path);
  };

  const isServicesActive =
    currentPath === '/services' || AREA_PAGES.some((a) => a.slug === currentPath);

  const linkClass = (active: boolean) =>
    `relative z-10 px-1.5 py-1.5 text-sm font-semibold transition ${active ? 'text-urban-olive' : 'text-urban-slate hover:text-urban-olive'
    }`;

  return (
    <header className="main-tool-bar sticky top-0 z-40 border-b border-slate-200 bg-white shadow-xs">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a href="/" onClick={(e) => handleNav(e, '/')} className="flex items-center gap-3">
          <img
            src="/logo.png"
            alt={BUSINESS.name}
            className="h-12 w-12 object-contain"
          />
          <div>
            <span className="font-display block text-base font-bold tracking-tight text-urban-navy sm:text-lg">
              {BUSINESS.name}
            </span>

          </div>
        </a>

        <nav
          ref={navRef}
          onMouseLeave={snapBlobToActive}
          className="relative hidden items-center gap-5 lg:flex"
        >
          {/* GSAP sliding blob */}
          <span
            aria-hidden="true"
            className="blob pointer-events-none absolute top-1/2 left-0 z-0 h-9 -translate-y-1/2 rounded-full bg-urban-olive/12 opacity-0"
          />

          <a
            href="/"
            data-active={currentPath === '/'}
            onMouseEnter={(e) => moveBlob(e.currentTarget)}
            onClick={(e) => handleNav(e, '/')}
            className={linkClass(currentPath === '/')}
          >
            Home
          </a>
          <a
            href="/about"
            data-active={currentPath === '/about'}
            onMouseEnter={(e) => moveBlob(e.currentTarget)}
            onClick={(e) => handleNav(e, '/about')}
            className={linkClass(currentPath === '/about')}
          >
            About
          </a>

          <div
            className="relative group"
            onMouseEnter={(e) => {
              const trigger = e.currentTarget.querySelector<HTMLElement>('[data-nav-trigger="services"]');
              if (trigger) moveBlob(trigger);
            }}
          >
            <a
              href="/services"
              data-nav-trigger="services"
              data-active={isServicesActive}
              onClick={(e) => handleNav(e, '/services')}
              className={`inline-flex items-center gap-1 ${linkClass(isServicesActive)}`}
            >
              <span>Services</span>
              <ChevronDown className="h-4 w-4" />
            </a>
            <div className="invisible absolute left-0 top-full z-50 w-72 rounded-lg border border-slate-200 bg-white p-2 opacity-0 shadow-xl transition-all group-hover:visible group-hover:opacity-100">
              <a
                href="/services"
                onClick={(e) => handleNav(e, '/services')}
                className="block rounded-md px-3.5 py-2 text-sm font-bold text-urban-navy transition hover:bg-urban-bg hover:text-urban-olive"
              >
                All Septic &amp; Jetting Services
              </a>
              <div className="my-1 border-t border-slate-100" />
              {AREA_PAGES.map((area) => (
                <a
                  key={area.slug}
                  href={area.slug}
                  onClick={(e) => handleNav(e, area.slug)}
                  className="block rounded-md px-3.5 py-2 text-sm font-medium text-urban-slate transition hover:bg-urban-bg hover:text-urban-olive"
                >
                  {area.title}
                </a>
              ))}
            </div>
          </div>



          <a href="/blog" data-active={currentPath === '/blog'} onMouseEnter={(e) => moveBlob(e.currentTarget)} onClick={(e) => handleNav(e, '/blog')} className={linkClass(currentPath === '/blog')}>
            Blog
          </a>
          <a href="/contact" data-active={currentPath === '/contact'} onMouseEnter={(e) => moveBlob(e.currentTarget)} onClick={(e) => handleNav(e, '/contact')} className={linkClass(currentPath === '/contact')}>
            Contact
          </a>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <ActionButton href={BUSINESS.phones.mobilePrimary.href} variant="call">
            <Phone className="h-4 w-4" />
            <span>{BUSINESS.phones.mobilePrimary.display}</span>
          </ActionButton>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          className="inline-flex items-center justify-center rounded-md p-2 text-urban-slate hover:bg-slate-100 lg:hidden"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-2">
            <a href="/" onClick={(e) => handleNav(e, '/')} className="rounded-md px-3 py-2 text-sm font-semibold text-urban-slate hover:bg-urban-bg">
              Home
            </a>
            <a href="/about" onClick={(e) => handleNav(e, '/about')} className="rounded-md px-3 py-2 text-sm font-semibold text-urban-slate hover:bg-urban-bg">
              About
            </a>
            <button
              type="button"
              onClick={() => setServicesOpen((v) => !v)}
              className="flex items-center justify-between rounded-md px-3 py-2 text-left text-sm font-semibold text-urban-slate hover:bg-urban-bg"
            >
              <span>Services</span>
              <ChevronDown className={`h-4 w-4 transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
            </button>
            {servicesOpen && (
              <div className="ml-4 flex flex-col gap-1 border-l border-slate-200 pl-3">
                <a href="/services" onClick={(e) => handleNav(e, '/services')} className="py-1.5 text-xs font-bold text-urban-navy">
                  All Services
                </a>
                {AREA_PAGES.map((area) => (
                  <a key={area.slug} href={area.slug} onClick={(e) => handleNav(e, area.slug)} className="py-1.5 text-xs font-medium text-urban-muted">
                    {area.title}
                  </a>
                ))}
              </div>
            )}
            <a href="/drainage-cleaning" onClick={(e) => handleNav(e, '/drainage-cleaning')} className="rounded-md px-3 py-2 text-sm font-semibold text-urban-slate hover:bg-urban-bg">
              Drainage Cleaning
            </a>
            <a href="/manhole-cleaning" onClick={(e) => handleNav(e, '/manhole-cleaning')} className="rounded-md px-3 py-2 text-sm font-semibold text-urban-slate hover:bg-urban-bg">
              Manhole Cleaning
            </a>
            <a href="/gallery" onClick={(e) => handleNav(e, '/gallery')} className="rounded-md px-3 py-2 text-sm font-semibold text-urban-slate hover:bg-urban-bg">
              Gallery
            </a>
            <a href="/blog" onClick={(e) => handleNav(e, '/blog')} className="rounded-md px-3 py-2 text-sm font-semibold text-urban-slate hover:bg-urban-bg">
              Blog
            </a>
            <a href="/contact" onClick={(e) => handleNav(e, '/contact')} className="rounded-md px-3 py-2 text-sm font-semibold text-urban-slate hover:bg-urban-bg">
              Contact
            </a>
            <ActionButton href={BUSINESS.phones.mobilePrimary.href} variant="call" fullWidth className="mt-2">
              <Phone className="h-4 w-4" />
              <span>Call {BUSINESS.phones.mobilePrimary.display}</span>
            </ActionButton>
          </nav>
        </div>
      )}
    </header>
  );
}
