import Hero from '../components/Hero';
import Stats from '../components/Stats';
import Services from '../components/Services';
import About from '../components/About';
import FlipGallery from '../components/FlipGallery';
import Reviews from '../components/Reviews';
import LocationContact from '../components/LocationContact';
import CtaBanner from '../components/CtaBanner';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <Services />
      <About />
      <FlipGallery />
      <Reviews />
      <LocationContact />
      <CtaBanner />
    </>
  );
}
