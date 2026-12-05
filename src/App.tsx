import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { SplitText } from 'gsap/SplitText';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import AreaServicePage from './pages/AreaServicePage';
import DrainageCleaningPage from './pages/DrainageCleaningPage';
import ManholeCleaningPage from './pages/ManholeCleaningPage';
import GalleryPage from './pages/GalleryPage';
import ContactPage from './pages/ContactPage';
import BlogPage from './pages/BlogPage';
import LegalPage from './pages/LegalPage';
import { AREA_PAGES } from './data/pages';
import { BUSINESS } from './data/business';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, SplitText);

function normalizePath(path: string): string {
  if (!path || path === '/') return '/';
  return path.endsWith('/') ? path.slice(0, -1) : path;
}

export default function App() {
  const [path, setPath] = useState(() => normalizePath(window.location.pathname));

  const navigate = (to: string) => {
    const next = normalizePath(to);
    if (next !== path) {
      window.history.pushState({}, '', next);
      setPath(next);
    }
    gsap.to(window, {
      duration: 0.7,
      scrollTo: { y: 0, autoKill: true },
      ease: 'power2.out',
    });
  };

  useEffect(() => {
    const onPopState = () => setPath(normalizePath(window.location.pathname));
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const matchedArea = AREA_PAGES.find((a) => a.slug === path);
    if (matchedArea) {
      document.title = `${matchedArea.title} | ${BUSINESS.name}`;
      return;
    }
    const titles: Record<string, string> = {
      '/': `${BUSINESS.name} - Septic Tank Cleaning, Vacuum & Jetting Service`,
      '/about': `About Us | ${BUSINESS.name}`,
      '/services': `Our Services | ${BUSINESS.name}`,
      '/drainage-cleaning': `Drainage Cleaning | ${BUSINESS.name}`,
      '/manhole-cleaning': `Manhole Cleaning | ${BUSINESS.name}`,
      '/gallery': `Field Gallery | ${BUSINESS.name}`,
      '/blog': `Blog | ${BUSINESS.name}`,
      '/contact': `Contact Us | ${BUSINESS.name}`,
      '/privacy-policy': `Privacy Policy | ${BUSINESS.name}`,
      '/disclaimer': `Disclaimer | ${BUSINESS.name}`,
      '/terms-and-conditions': `Terms and Conditions | ${BUSINESS.name}`,
    };
    document.title = titles[path] ?? `${BUSINESS.name} - Septic Tank Cleaning Service`;
  }, [path]);

  useEffect(() => {
    let cancelled = false;
    const splitInstances: SplitText[] = [];

    const ctx = gsap.context(() => {
      // Initial page-load text stagger for hero / above-the-fold elements
      const heroEls = gsap.utils.toArray<HTMLElement>('.hero-animate');
      if (heroEls.length > 0) {
        gsap.fromTo(
          heroEls,
          { y: 26, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out', clearProps: 'transform' }
        );
      }

      // Scroll-triggered clip-path reveal for images
      gsap.utils.toArray<HTMLElement>('.image').forEach((el) => {
        gsap.to(el, {
          clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
          duration: 1.2,
          ease: 'power3.inOut',
          scrollTrigger: el,
        });
      });

      ScrollTrigger.refresh();
    });

    // Responsive SplitText line animations with ScrollTrigger on section h2 headings
    document.fonts.ready.then(() => {
      if (cancelled) return;
      const headings = gsap.utils.toArray<HTMLElement>('main section:not(:first-child) h2');
      headings.forEach((heading) => {
        heading.classList.add('split');
        const split = SplitText.create(heading, {
          type: 'words,lines',
          mask: 'lines',
          linesClass: 'line',
          autoSplit: true,
          onSplit: (instance) => {
            return gsap.from(instance.lines, {
              yPercent: 120,
              duration: 0.8,
              ease: 'power3.out',
              stagger: 0.1,
              scrollTrigger: {
                trigger: heading,
                start: 'top 92%',
                once: true,
              },
            });
          },
        });
        splitInstances.push(split);
      });
      ScrollTrigger.refresh();
    });

    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;
      const hash = anchor.getAttribute('href');
      if (!hash) return;
      e.preventDefault();
      if (hash === '#') {
        gsap.to(window, { duration: 0.8, scrollTo: { y: 0, autoKill: true }, ease: 'power3.inOut' });
        return;
      }
      const dest = document.querySelector<HTMLElement>(hash);
      if (dest) {
        gsap.to(window, {
          duration: 0.9,
          scrollTo: { y: dest, offsetY: 80, autoKill: true },
          ease: 'power3.inOut',
        });
      }
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      cancelled = true;
      document.removeEventListener('click', handleAnchorClick);
      splitInstances.forEach((s) => s.revert());
      ctx.revert();
    };
  }, [path]);

  const matchedArea = AREA_PAGES.find((a) => a.slug === path);

  const renderPage = () => {
    if (matchedArea) return <AreaServicePage area={matchedArea} />;
    switch (path) {
      case '/about':
        return <AboutPage />;
      case '/services':
        return <ServicesPage />;
      case '/drainage-cleaning':
        return <DrainageCleaningPage />;
      case '/manhole-cleaning':
        return <ManholeCleaningPage />;
      case '/gallery':
        return <GalleryPage />;
      case '/blog':
        return <BlogPage />;
      case '/contact':
        return <ContactPage />;
      case '/privacy-policy':
        return <LegalPage doc="privacy" />;
      case '/disclaimer':
        return <LegalPage doc="disclaimer" />;
      case '/terms-and-conditions':
        return <LegalPage doc="terms" />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen bg-urban-bg text-urban-slate">
      <Navbar currentPath={path} onNavigate={navigate} />
      <main>{renderPage()}</main>
      <Footer onNavigate={navigate} />
    </div>
  );
}
