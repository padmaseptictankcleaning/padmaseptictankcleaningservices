import PageBanner from '../components/PageBanner';
import { BUSINESS } from '../data/business';

export type LegalDocType = 'privacy' | 'disclaimer' | 'terms';

interface LegalSection {
  heading: string;
  body: string;
}

const LEGAL_DOCS: Record<
  LegalDocType,
  { title: string; subtitle: string; breadcrumb: string; sections: LegalSection[] }
> = {
  privacy: {
    title: 'Privacy Policy',
    subtitle: `How ${BUSINESS.name} collects, uses, and protects your contact information.`,
    breadcrumb: 'Privacy Policy',
    sections: [
      {
        heading: '1. Information We Collect',
        body: `When you call ${BUSINESS.name} or submit a booking request on our website, we collect only the details needed to dispatch a tanker or respond to your inquiry—such as your name, phone number, locality/address in Hyderabad, and the requested service type.`,
      },
      {
        heading: '2. How We Use Your Information',
        body: 'Your contact details are used strictly to schedule septic tank cleaning, vacuum cleaning, high-pressure water jetting, or STP maintenance services, provide pricing estimates, and communicate arrival updates.',
      },
      {
        heading: '3. Data Sharing & Security',
        body: 'We do not sell, rent, or trade customer phone numbers or addresses to third-party marketers. Information is shared only with our authorized field crew for completing your requested service.',
      },
      {
        heading: '4. Contact for Privacy Questions',
        body: `If you wish to update or remove your contact details from our dispatch records, please call us at ${BUSINESS.phones.mobilePrimary.display} or ${BUSINESS.phones.mobileSecondary.display}, or visit our office at ${BUSINESS.address.full}.`,
      },
    ],
  },
  disclaimer: {
    title: 'Disclaimer',
    subtitle: `Important service and website information for ${BUSINESS.name}.`,
    breadcrumb: 'Disclaimer',
    sections: [
      {
        heading: '1. General Information',
        body: `The content on this website is provided by ${BUSINESS.name} for general informational purposes regarding septic tank cleaning, sludge removal, vacuum cleaning, and high-pressure water jetting services in Hyderabad.`,
      },
      {
        heading: '2. On-Site Assessment & Pricing',
        body: 'Final service pricing, tanker capacity requirements, and completion timelines depend on on-site factors such as tank volume, sludge density, hose distance, and pipeline accessibility. Exact quotes are confirmed before work begins.',
      },
      {
        heading: '3. External Links & Maps',
        body: 'This website includes links to Google Maps and WhatsApp for customer convenience. We are not responsible for the availability or privacy practices of external third-party platforms.',
      },
      {
        heading: '4. Service Coverage',
        body: `Dispatch times vary based on traffic and crew availability across Saidabad and Greater Hyderabad. For urgent assistance, please call ${BUSINESS.phones.mobilePrimary.display}.`,
      },
    ],
  },
  terms: {
    title: 'Terms and Conditions',
    subtitle: `Service terms for booking ${BUSINESS.name}.`,
    breadcrumb: 'Terms & Conditions',
    sections: [
      {
        heading: '1. Service Booking & Access',
        body: 'Customers must ensure safe and clear access for our vacuum tanker and suction hoses to reach the septic tank, manhole, or drainage line at the scheduled appointment time.',
      },
      {
        heading: '2. Scope of Work',
        body: `${BUSINESS.name} performs septic tank cleaning, sludge removal, vacuum cleaning, STP cleaning, and high-pressure water jetting using standard equipment. Structural tank repairs or civil construction are outside routine cleaning scope unless explicitly agreed.`,
      },
      {
        heading: '3. Payments & Cancellations',
        body: 'Service charges are payable upon completion of work unless prior commercial/apartment billing terms are arranged. Please notify us in advance if you need to reschedule or cancel a booked tanker.',
      },
      {
        heading: '4. Environmental & Safety Compliance',
        body: 'Our crew follows safe, hygienic operating practices and disposes of extracted waste responsibly. Customers must inform our team of any hazardous chemicals or non-standard waste prior to pumping.',
      },
    ],
  },
};

export default function LegalPage({ doc }: { doc: LegalDocType }) {
  const data = LEGAL_DOCS[doc];

  return (
    <>
      <PageBanner title={data.title} subtitle={data.subtitle} breadcrumb={data.breadcrumb} />

      <section className="bg-urban-bg py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
            {data.sections.map((sec) => (
              <div key={sec.heading} className="border-b border-slate-100 pb-5 last:border-b-0 last:pb-0">
                <h2 className="font-display text-lg font-bold text-urban-navy sm:text-xl">
                  {sec.heading}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-urban-slate sm:text-base">
                  {sec.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
