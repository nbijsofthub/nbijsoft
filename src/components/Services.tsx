import React from 'react';
import Link from 'next/link';
import { siteConfig } from '@/config/siteConfig';

const servicePageLinks: Record<string, string> = {
  'Custom Business Software Development': '/services/custom-business-software/',
  'OPD Management Software Solutions': '/services/opd-software/',
  'IPD Management Software Solutions': '/services/ipd-software/',
  'Custom Web Design & High-Performance Development': '/services/web-development/',
};

const serviceDetails: Record<string, { description: string; features: string[]; icon: React.ReactNode }> = {
  'Custom Business Software Development': {
    description: 'Software tailored to how your business works — billing, inventory, appointments, reports and customer management in one simple place. For clinics, shops, institutes, service businesses and growing teams.',
    features: [
      'Billing, Inventory & Reports',
      'Customer / Patient Management',
      'Staff & Role Management',
      'Works on Mobile & Computer',
      'Secure Cloud Backup',
      'Easy to Learn & Use',
    ],
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
  },
  'OPD Management Software Solutions': {
    description: 'nBijCare — our OPD management product for clinics & outpatient departments: streamline scheduling, patient registration, prescription management, and real-time queue monitoring.',
    features: [
      'Smart Appointment Scheduling',
      'Digital Patient Registration',
      'E-Prescription & Billing',
      'Queue Management Display',
      'Doctor Dashboard & Analytics',
      'Multi-location Support',
    ],
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
      </svg>
    ),
  },
  'IPD Management Software Solutions': {
    description: 'For hospitals & inpatient wards: bed allocation, nursing workflows, clinical documentation, discharge planning, and revenue cycle integration.',
    features: [
      'Bed Management & Allocation',
      'Nursing Care Plans',
      'Clinical Documentation',
      'Discharge Summary Automation',
      'Inventory & Pharmacy Integration',
      'Revenue Cycle Management',
    ],
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  'Custom Web Design & High-Performance Development': {
    description: 'Bespoke web applications built with modern architecture — responsive, accessible, and optimized for Core Web Vitals from day one.',
    features: [
      'Next.js & React Architecture',
      'Tailwind CSS Design System',
      'WCAG 2.1 AA Accessibility',
      'Edge-Ready Static Export',
      'SEO-Optimized Structure',
      'Performance Monitoring',
    ],
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
  },
  'Tailored Cloud Deployment and SaaS Software Solutions': {
    description: 'End-to-end cloud-native deployment on Azure with CI/CD pipelines, auto-scaling, security hardening, and multi-tenant SaaS architecture.',
    features: [
      'Azure Static Web Apps Deployment',
      'GitHub Actions CI/CD',
      'Auto-scaling Infrastructure',
      'Multi-tenant SaaS Architecture',
      'Security & Compliance',
      '24/7 Monitoring & Alerts',
    ],
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
      </svg>
    ),
  },
  'Domain & Hosting Solutions': {
    description: 'Reliable hosting and domain management so you can focus on your business.',
    features: [
      'Domain Registration & Management',
      'Cloud Hosting (AWS/Azure/GCP)',
      'SSL Certificates',
      'Automated Backups',
      'CDN Integration',
      '99.9% Uptime SLA',
    ],
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
      </svg>
    ),
  },
};

function getServiceIcon(iconName: string) {
  const icons: Record<string, React.ReactNode> = {
    palette: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17a4 4 0 118 0h-8z" />
      </svg>
    ),
    bolt: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    shield: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    smartphone: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
    "message-circle": (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
    "bar-chart": (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    globe: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
      </svg>
    ),
    server: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
      </svg>
    ),
    "share-2": (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
      </svg>
    ),
  };
  return icons[iconName] || icons.globe;
}

export function Services() {
  return (
    <section id="services" className="py-20 sm:py-28 lg:py-32 bg-white dark:bg-dark-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <span className="inline-block px-3 py-1 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-medium mb-4">
            Our Expertise
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-dark-900 dark:text-white mb-4">
            Software Solutions for{' '}
            <span className="text-primary-600 dark:text-primary-400">Growing Businesses</span>
          </h2>
          <p className="text-lg text-dark-600 dark:text-dark-300 max-w-2xl mx-auto">
            Whatever your business — a clinic, shop, institute, service company or growing team — tell us the problem. We turn it into simple, reliable software that saves time and manual work.
          </p>
        </div>

        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-800 via-primary-600 to-primary-700 dark:from-primary-900 dark:via-primary-800 dark:to-primary-900 p-8 sm:p-10 mb-16 animate-slide-up">
          <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-white/10" aria-hidden="true" />
          <div className="absolute -bottom-24 -left-10 w-56 h-56 rounded-full bg-white/10" aria-hidden="true" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-white/15 border border-white/25 text-white text-sm font-medium mb-4">
                Featured Product
              </span>
              <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-2">
                {siteConfig.featuredProduct.name}
                <span className="block text-xl sm:text-2xl font-semibold text-primary-100 mt-1">
                  {siteConfig.featuredProduct.tagline}
                </span>
              </h3>
              <p className="text-primary-50/90 text-lg leading-relaxed mb-8 max-w-xl">
                {siteConfig.featuredProduct.description}
              </p>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white text-primary-700 font-semibold text-lg hover:bg-primary-50 transition-all duration-200 shadow-lg focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-primary-700"
              >
                Enquire about {siteConfig.featuredProduct.name}
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>

            <div className="space-y-4">
              <img
                src="/nbijcare-opd.svg"
                alt="nBijCare OPD dashboard — patient queue, appointments, completed consultations and e-prescriptions for clinics"
                className="w-full h-auto drop-shadow-2xl"
                loading="lazy"
              />
              <div className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 p-6">
              <p className="text-sm font-semibold uppercase tracking-wider text-primary-100 mb-4">What {siteConfig.featuredProduct.name} includes</p>
              <ul className="space-y-3" role="list">
                {siteConfig.featuredProduct.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-white">
                    <svg className="w-5 h-5 text-primary-200 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
          {siteConfig.services.map((service, index) => {
            const details = serviceDetails[service];
            return (
              <article
                key={service}
                className="group relative p-6 rounded-2xl bg-white dark:bg-dark-900 border border-dark-200 dark:border-dark-800 hover:border-primary-300/50 dark:hover:border-primary-700/50 hover:shadow-xl hover:shadow-primary-500/10 transition-all duration-500 animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
                
                <div className="relative z-10">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 mb-5 group-hover:scale-110 transition-transform duration-300">
                    {details.icon}
                  </div>
                  
                  <h3 className="text-xl font-semibold text-dark-900 dark:text-white mb-3 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-300">
                    {service}
                  </h3>
                  
                  <p className="text-dark-600 dark:text-dark-400 mb-5 text-sm leading-relaxed">
                    {details.description}
                  </p>
                  
                  <ul className="space-y-2" role="list">
                    {details.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-dark-600 dark:text-dark-400 group-hover:text-dark-700 dark:group-hover:text-dark-300 transition-colors duration-200">
                        <svg className="w-4 h-4 text-primary-500 dark:text-primary-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  {servicePageLinks[service] && (
                    <Link
                      href={servicePageLinks[service]}
                      className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary-700 hover:text-primary-800 dark:text-primary-300 dark:hover:text-primary-200"
                    >
                      Learn about this service
                      <span aria-hidden="true">→</span>
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        <section className="mb-24 rounded-3xl bg-primary-50 dark:bg-dark-900 p-8 sm:p-10" aria-labelledby="service-area-title">
          <h2 id="service-area-title" className="text-2xl sm:text-3xl font-bold text-dark-900 dark:text-white mb-4">
            OPD and IPD software in Pune, serving Nanded and beyond
          </h2>
          <p className="max-w-4xl text-dark-600 dark:text-dark-300 leading-relaxed">
            nBijSoft is based in Pune, Maharashtra. We help clinics and hospitals explore OPD and IPD software, and build custom software around each business&apos;s own workflows. Projects can be discussed with teams in Nanded, across India, and remotely outside India.
          </p>
        </section>

        {/* Why Choose Us Section */}
        <div>
          <div className="text-center mb-12 animate-fade-in">
            <span className="inline-block px-3 py-1 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-medium mb-4">
              Why Choose Us
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-dark-900 dark:text-white mb-4">
              Why Choose <span className="text-primary-600 dark:text-primary-400">nBijSoft Digital Solutions</span>
            </h2>
            <p className="text-lg text-dark-600 dark:text-dark-300 max-w-2xl mx-auto">
              We deliver more than just code — we build partnerships that drive your digital success.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {siteConfig.whyChooseUs.map((item, index) => (
              <div
                key={item.title}
                className="group p-6 rounded-2xl bg-white dark:bg-dark-900 border border-dark-200 dark:border-dark-800 hover:border-primary-300/50 dark:hover:border-primary-700/50 hover:shadow-xl hover:shadow-primary-500/10 transition-all duration-500 animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 mb-5 group-hover:scale-110 transition-transform duration-300">
                  {getServiceIcon(item.icon)}
                </div>
                
                <h3 className="text-xl font-semibold text-dark-900 dark:text-white mb-3 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-300">
                  {item.title}
                </h3>
                
                <p className="text-dark-600 dark:text-dark-400 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}