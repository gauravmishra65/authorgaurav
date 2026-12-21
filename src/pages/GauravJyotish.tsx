import Seo from '../components/Seo';
import JyotishSection from '../components/jyotish/JyotishSection';
import { APP, PLANS, copy } from '../data/gauravJyotish';
import { SITE_URL, canonicalUrl } from '../lib/url';

// SoftwareApplication schema, with the Google Play link and the price range
// of the three plans.
function buildJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: APP.fullName,
    alternateName: APP.hindiName,
    operatingSystem: 'Android',
    applicationCategory: 'LifestyleApplication',
    description: APP.seoDescription,
    url: canonicalUrl(APP.path),
    image: `${SITE_URL}${APP.iconLarge}`,
    inLanguage: ['en', 'hi'],
    author: { '@type': 'Person', name: 'Gaurav Mishra', url: canonicalUrl('/about') },
    featureList: copy.en.features.items.map((f) => f.title),
    ...(APP.playStoreUrl ? { installUrl: APP.playStoreUrl } : {}),
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'USD',
      lowPrice: Math.min(...PLANS.map((plan) => plan.usd)),
      highPrice: Math.max(...PLANS.map((plan) => plan.usd)),
      offerCount: PLANS.length,
    },
  };
}

export default function GauravJyotish() {
  return (
    <>
      <Seo title={APP.seoTitle} description={APP.seoDescription} path={APP.path} image={APP.ogImage} jsonLd={buildJsonLd()} />
      <JyotishSection copy={copy.en} headingLevel="h1" />
      <JyotishSection copy={copy.hi} headingLevel="h2" />
    </>
  );
}
