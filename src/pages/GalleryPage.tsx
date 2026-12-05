import PageBanner from '../components/PageBanner';
import FlipGallery from '../components/FlipGallery';
import LocationContact from '../components/LocationContact';

export default function GalleryPage() {
  return (
    <>
      <PageBanner
        title="Field Operations Gallery"
        subtitle="Photos and videos of our septic tank cleaning, vacuum tanker suction, and high-pressure jetting work across Hyderabad."
        breadcrumb="Gallery"
      />
      <FlipGallery />
      <LocationContact />
    </>
  );
}
