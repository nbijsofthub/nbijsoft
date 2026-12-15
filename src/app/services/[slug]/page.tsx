import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { servicePages } from '@/config/servicePages';
import { siteConfig } from '@/config/siteConfig';

const baseUrl = `https://${siteConfig.website}`;
const organizationId = `${baseUrl}/#organization`;

type ServicePageProps = {
  params: { slug: string };
};

function getServicePage(slug: string) {
  return servicePages.find((service) => service.slug === slug);
}

export function generateStaticParams() {
  return servicePages.map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: ServicePageProps): Metadata {
  const service = getServicePage(params.slug);
  if (!service) notFound();

  const url = `${baseUrl}/services/${service.slug}/`;

  return {
    title: { absolute: service.title },
    description: service.description,
    alternates: { canonical: `/services/${service.slug}/` },
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      url,
      siteName: siteConfig.name,
      title: service.title,
      description: service.description,
      images: [{ url: '/og-image.png', width: 1200, height: 630, alt: service.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: service.title,
      description: service.description,
      images: ['/og-image.png'],
    },
  };
}

export default function ServiceLandingPage({ params }: ServicePageProps) {
  const service = getServicePage(params.slug);
  if (!service) notFound();

  const url = `${baseUrl}/services/${service.slug}/`;
  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: service.title,
        serviceType: service.serviceType,
        description: service.description,
        url,
        provider: { '@id': organizationId },
        areaServed: siteConfig.serviceAreas,
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${baseUrl}/#services` },
          { '@type': 'ListItem', position: 3, name: service.serviceType, item: url },
        ],
      },
    ],
  };

  return (
    <article className="bg-white dark:bg-dark-950">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd).replace(/</g, '\\u003c') }}
      />
      <div className="container py-16 sm:py-20 lg:py-24">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-dark-500 dark:text-dark-400">
          <Link href="/" className="hover:text-primary-600 dark:hover:text-primary-400">Home</Link>
          <span aria-hidden="true"> / </span>
          <Link href="/#services" className="hover:text-primary-600 dark:hover:text-primary-400">Services</Link>
          <span aria-hidden="true"> / </span>
          <span aria-current="page">{service.serviceType}</span>
        </nav>

        <header className="max-w-4xl mb-14">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary-700 dark:text-primary-300 mb-4">
            {service.serviceType}
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-dark-900 dark:text-white mb-6">
            {service.heading}
          </h1>
          <p className="text-lg sm:text-xl leading-relaxed text-dark-600 dark:text-dark-300">
            {service.intro}
          </p>
        </header>

        <section aria-labelledby="software-capabilities" className="mb-14 rounded-3xl bg-primary-50 dark:bg-dark-900 p-8 sm:p-10">
          <h2 id="software-capabilities" className="text-2xl font-bold text-dark-900 dark:text-white mb-6">
            Capabilities to discuss
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2 text-dark-700 dark:text-dark-300">
            {service.features.map((feature) => (
              <li key={feature} className="flex items-start gap-3">
                <span aria-hidden="true" className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-primary-600" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </section>

        <div className="grid gap-10 md:grid-cols-3 mb-16">
          {service.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-xl font-semibold text-dark-900 dark:text-white mb-3">{section.heading}</h2>
              <p className="leading-relaxed text-dark-600 dark:text-dark-300">{section.body}</p>
            </section>
          ))}
        </div>

        <section className="rounded-3xl bg-dark-900 dark:bg-dark-800 px-8 py-10 sm:px-12 sm:py-12 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">Discuss your requirements with nBijSoft</h2>
          <p className="max-w-2xl mx-auto text-dark-300 mb-7">
            We are based in Pune and can discuss projects in Nanded, across Maharashtra and India, or remotely with clients worldwide.
          </p>
          <Link
            href="/#contact"
            className="inline-flex items-center justify-center rounded-xl bg-primary-600 px-6 py-3 font-semibold text-white hover:bg-primary-700 transition-colors"
          >
            Contact our team
          </Link>
        </section>
      </div>
    </article>
  );
}
