import { useEffect } from 'react';
import { BadgeCheck } from 'lucide-react';
import { ApiConnect, ApiFeatures } from './api/ApiProduct';
import ApiTemplates from './api/ApiTemplates';
import { ApiBilling, ApiCta, ApiFaq, ApiRequirements } from './api/ApiTrust';
import { COMPANY } from './api/apiConfig';
import './api/api.css';

const DESCRIPTION =
  'Zyqora is an approved Meta Tech Provider for the official WhatsApp Business Platform (Cloud API). Connect with Facebook, send approved templates, run campaigns with delivery and read reports, and manage replies in a shared inbox.';

/** Adds structured data for the Official API offering while the home page is shown. */
function useStructuredData() {
  useEffect(() => {
    const ld = document.createElement('script');
    ld.type = 'application/ld+json';
    ld.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Organization',
          name: COMPANY.legalName,
          brand: 'Zyqora',
          email: COMPANY.email,
          telephone: COMPANY.phoneTel,
          address: {
            '@type': 'PostalAddress',
            streetAddress: '100 Feet Rd, HAL 2nd Stage, Indiranagar',
            addressLocality: 'Bengaluru',
            addressRegion: 'Karnataka',
            postalCode: '560038',
            addressCountry: 'IN',
          },
        },
        {
          '@type': 'SoftwareApplication',
          name: 'Zyqora for the WhatsApp Business Platform',
          applicationCategory: 'BusinessApplication',
          description: DESCRIPTION,
          publisher: { '@type': 'Organization', name: COMPANY.legalName },
        },
      ],
    });
    document.head.appendChild(ld);
    return () => ld.remove();
  }, []);
}

/** The Official WhatsApp Business API story, shown on the home page. */
export default function OfficialApi() {
  useStructuredData();
  return (
    <div id="official-api" className="relative scroll-mt-20">
      {/* divider band */}
      <div className="relative isolate overflow-hidden border-y border-white/10 py-14 sm:py-20">
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-cyan-500/[0.12] via-blue-600/[0.12] to-violet-600/[0.14]" />
        <div className="zq-aurora absolute left-1/2 top-1/2 -z-10 h-[300px] w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/20 blur-[110px]" />
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1.5 text-xs font-semibold text-cyan-200 sm:text-sm">
            <BadgeCheck className="h-4 w-4" /> Official WhatsApp Business API
          </div>
          <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            Prefer the official route? <span className="zq-text-gradient">We&rsquo;re an approved Meta Tech Provider.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-gray-400 sm:text-lg">
            Run WhatsApp on Meta&rsquo;s Cloud API with Zyqora. Our business verification with Meta is complete, and you connect in minutes.
          </p>
          <a href="#pricing" className="mt-6 inline-block text-sm text-gray-500 transition-colors hover:text-cyan-300">
            Looking for the no-API desktop app instead? See pricing &rarr;
          </a>
        </div>
      </div>

      <ApiConnect />
      <ApiTemplates />
      <ApiFeatures />
      <ApiBilling />
      <ApiRequirements />
      <ApiFaq />
      <ApiCta />
    </div>
  );
}
