import { CheckCircle2, Phone, ShieldCheck } from 'lucide-react';
import ActionButton from '../components/ActionButton';
import PageBanner from '../components/PageBanner';
import LocationContact from '../components/LocationContact';
import { BUSINESS } from '../data/business';

export default function ManholeCleaningPage() {
  return (
    <>
      <PageBanner
        title="Manhole & Chamber Cleaning Services"
        subtitle="Safe, mechanized vacuum suction and desilting for manholes, inspection chambers, and STP pits across Hyderabad."
        breadcrumb="Manhole Cleaning"
      />

      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-urban-olive text-urban-yellow">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h2 className="font-display mt-4 text-3xl font-extrabold text-urban-navy">
              Hygienic Manhole Desilting &amp; Vacuum Extraction
            </h2>
            <p className="mt-4 text-base leading-relaxed text-urban-muted">
              Overflowing or silted manholes and inspection chambers cause foul odors and backflow across your property. Padma Septic Tank Cleaners uses heavy-duty vacuum suction tankers and high-pressure jetting to clean chambers safely and dispose of waste responsibly.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                'Mechanized vacuum sludge extraction',
                'Inspection chamber & trap clearing',
                'Apartment, commercial & society lines',
                'Eco-responsible, compliant disposal',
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
                <span>Book Manhole Cleaning: {BUSINESS.phones.mobilePrimary.display}</span>
              </ActionButton>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-urban-navy shadow-sm">
              <img
                src="/media/manhole-cleaning.jpg"
                alt="Manhole desilting and inspection chamber cleaning"
                className="image aspect-[4/3] w-full scale-[1.04] object-cover object-center"
              />
              <div className="bg-white p-4">
                <h3 className="font-display text-sm font-bold text-urban-navy">
                  Heavy-Duty Vacuum Hose Extraction
                </h3>
                <p className="mt-1 text-xs text-urban-muted">
                  Direct suction line operating safely inside deep chambers.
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
