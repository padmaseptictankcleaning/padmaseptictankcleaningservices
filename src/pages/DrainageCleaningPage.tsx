import { CheckCircle2, Phone, Waves } from 'lucide-react';
import ActionButton from '../components/ActionButton';
import PageBanner from '../components/PageBanner';
import LocationContact from '../components/LocationContact';
import { BUSINESS } from '../data/business';

export default function DrainageCleaningPage() {
  return (
    <>
      <PageBanner
        title="Drainage Cleaning & High-Pressure Jetting"
        subtitle="Fast, thorough clearing of blocked drainage lines, sewer pipes, and stormwater drains in Hyderabad."
        breadcrumb="Drainage Cleaning"
      />

      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-urban-olive text-urban-yellow">
              <Waves className="h-6 w-6" />
            </div>
            <h2 className="font-display mt-4 text-3xl font-extrabold text-urban-navy">
              High-Pressure Water Jetting &amp; Pipeline Unblocking
            </h2>
            <p className="mt-4 text-base leading-relaxed text-urban-muted">
              Our advanced high-pressure jetting equipment clears hardened grease, silt, scale, and stubborn blockages inside domestic, apartment, and commercial drainage lines without damaging your pipes.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                'Clears choked main sewer & drain lines',
                'Removes grease, sludge & root buildup',
                'Safe for PVC, stoneware & RCC pipes',
                'Odor-free, rapid line restoration',
              ].map((pt) => (
                <div key={pt} className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-urban-bg p-3.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-urban-olive" />
                  <span className="text-sm font-semibold text-urban-navy">{pt}</span>
                </div>
              ))}
            </div>
            <div className="mt-7">
              <ActionButton href={BUSINESS.phones.mobilePrimary.href} variant="call">
                <Phone className="h-4 w-4" />
                <span>Book Drainage Cleaning: {BUSINESS.phones.mobilePrimary.display}</span>
              </ActionButton>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-urban-navy shadow-sm">
              <video
                src="/media/video-4.mp4"
                controls
                preload="metadata"
                playsInline
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="bg-white p-4">
                <h3 className="font-display text-sm font-bold text-urban-navy">
                  Drainage &amp; Pipeline Flushing in Action
                </h3>
                <p className="mt-1 text-xs text-urban-muted">
                  Real field operation clearing blockages and restoring smooth drainage flow.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <LocationContact />
    </>
  );
}
