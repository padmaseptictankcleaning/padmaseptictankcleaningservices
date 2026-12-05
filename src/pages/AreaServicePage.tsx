import { CheckCircle2, MapPin, Phone } from 'lucide-react';
import ActionButton from '../components/ActionButton';
import PageBanner from '../components/PageBanner';
import Services from '../components/Services';
import LocationContact from '../components/LocationContact';
import { BUSINESS } from '../data/business';
import type { AreaPageConfig } from '../data/pages';

export default function AreaServicePage({ area }: { area: AreaPageConfig }) {
  return (
    <>
      <PageBanner
        title={area.title}
        subtitle={area.subtitle}
        breadcrumb={area.areaName}
      />

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl font-extrabold text-urban-navy sm:text-3xl">
              Trusted Septic Tank &amp; Jetting Service in {area.areaName}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-urban-muted">
              {area.description}
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                `Fast Tanker Dispatch in ${area.areaName}`,
                'High-Suction Vacuum & Sludge Removal',
                'High-Pressure Water Jetting',
                'Hygienic & Eco-Safe Waste Disposal',
              ].map((item) => (
                <div key={item} className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-urban-bg p-3">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-urban-olive" />
                  <span className="text-sm font-semibold text-urban-navy">{item}</span>
                </div>
              ))}
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <ActionButton href={BUSINESS.phones.mobilePrimary.href} variant="call">
                <Phone className="h-4 w-4" />
                <span>Call {BUSINESS.phones.mobilePrimary.display}</span>
              </ActionButton>
              <ActionButton href={BUSINESS.phones.mobileSecondary.href} variant="call">
                <Phone className="h-4 w-4" />
                <span>{BUSINESS.phones.mobileSecondary.display}</span>
              </ActionButton>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-urban-bg p-6">
              <h3 className="font-display flex items-center gap-2 text-lg font-bold text-urban-navy">
                <MapPin className="h-5 w-5 text-urban-olive" />
                <span>Nearby Areas Covered Around {area.areaName}</span>
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {area.landmarks.map((lm) => (
                  <span
                    key={lm}
                    className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-urban-slate"
                  >
                    {lm}
                  </span>
                ))}
              </div>
              <p className="mt-5 text-xs text-urban-muted">
                Dispatched from our headquarters at {BUSINESS.address.full}.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Services />
      <LocationContact />
    </>
  );
}
