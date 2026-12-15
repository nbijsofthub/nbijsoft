import React from 'react';
import { siteConfig } from '@/config/siteConfig';
import { formatPhoneNumber } from '@/lib/utils';

export function ProfileContact() {
  return (
    <section id="profile" className="py-20 sm:py-28 lg:py-32 bg-dark-50 dark:bg-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div className="animate-slide-up">
            <span className="inline-block px-3 py-1 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-medium mb-4">
              Company Profile
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-dark-900 dark:text-white mb-4">
              {siteConfig.name}
            </h2>
            <p className="text-lg text-dark-600 dark:text-dark-300 mb-8 leading-relaxed">
              {siteConfig.type} — We help other businesses digitize their work. From billing and appointments to websites and cloud apps, we build simple software around your process, so your team spends less time on manual work and more time serving customers.
              Our product {siteConfig.featuredProduct.name} already powers outpatient (OPD) operations for clinics, and we bring the same practical approach to shops, institutes and service businesses.
            </p>

            <div className="space-y-4 mb-8">
              {[
                { label: 'Contact Person', value: siteConfig.contactPerson },
                { label: 'Phone', value: formatPhoneNumber(siteConfig.contactNumber) },
                { label: 'Email', value: siteConfig.email },
                { label: 'Website', value: siteConfig.website },
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-4 p-4 rounded-xl bg-white dark:bg-dark-800 border border-dark-200 dark:border-dark-700 hover:border-primary-300/50 dark:hover:border-primary-700/50 transition-colors duration-200">
                  <div className="w-10 h-10 rounded-lg bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-primary-600 dark:text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      {index === 0 && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />}
                      {index === 1 && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />}
                      {index === 2 && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />}
                      {index === 3 && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />}
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-dark-500 dark:text-dark-400 uppercase tracking-wider">{item.label}</p>
                    <p className="text-dark-900 dark:text-white font-medium">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-xl bg-white dark:bg-dark-800 border border-dark-200 dark:border-dark-700">
              <p className="text-xs font-medium text-dark-500 dark:text-dark-400 uppercase tracking-wider mb-2">Address</p>
              <address className="text-dark-900 dark:text-white not-italic leading-relaxed">{siteConfig.address}</address>
            </div>
          </div>

          <div className="animate-slide-up" style={{ animationDelay: '100ms' }}>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 via-transparent to-transparent rounded-3xl blur-2xl" />
              <div className="relative p-8 rounded-3xl bg-white dark:bg-dark-800 border border-dark-200 dark:border-dark-700 overflow-hidden">
                <h3 className="text-2xl font-bold text-dark-900 dark:text-white mb-6">Get in Touch</h3>
                <p className="text-dark-600 dark:text-dark-400 mb-6">
                  Ready to simplify how your business runs? Tell us what you need — we&apos;ll suggest the right software and build it for you.
                </p>
                
                <div className="grid grid-cols-2 gap-4">
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="group flex items-center gap-3 p-4 rounded-xl bg-primary-50 dark:bg-primary-900/20 border border-primary-100 dark:border-primary-800 hover:bg-primary-100 dark:hover:bg-primary-900/30 transition-colors duration-200"
                  >
                    <div className="w-10 h-10 rounded-lg bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                      <svg className="w-5 h-5 text-primary-600 dark:text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-dark-500 dark:text-dark-400 uppercase tracking-wider">Email Us</p>
                      <p className="text-dark-900 dark:text-white font-medium">{siteConfig.email}</p>
                    </div>
                  </a>

                  <a
                    href={`tel:${siteConfig.contactNumber}`}
                    className="group flex items-center gap-3 p-4 rounded-xl bg-primary-50 dark:bg-primary-900/20 border border-primary-100 dark:border-primary-800 hover:bg-primary-100 dark:hover:bg-primary-900/30 transition-colors duration-200"
                  >
                    <div className="w-10 h-10 rounded-lg bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                      <svg className="w-5 h-5 text-primary-600 dark:text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-dark-500 dark:text-dark-400 uppercase tracking-wider">Call Us</p>
                      <p className="text-dark-900 dark:text-white font-medium">{formatPhoneNumber(siteConfig.contactNumber)}</p>
                    </div>
                  </a>

                  <a
                    href={`https://${siteConfig.website}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 p-4 rounded-xl bg-primary-50 dark:bg-primary-900/20 border border-primary-100 dark:border-primary-800 hover:bg-primary-100 dark:hover:bg-primary-900/30 transition-colors duration-200"
                  >
                    <div className="w-10 h-10 rounded-lg bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                      <svg className="w-5 h-5 text-primary-600 dark:text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-dark-500 dark:text-dark-400 uppercase tracking-wider">Visit Website</p>
                      <p className="text-dark-900 dark:text-white font-medium">{siteConfig.website}</p>
                    </div>
                  </a>

                  <a
                    href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(`Hello ${siteConfig.contactPerson},\n\nI visited ${siteConfig.website} and would like to inquire about your services.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 p-4 rounded-xl bg-green-50 dark:bg-green-900/20 border border-green-100 dark:border-green-800 hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors duration-200"
                  >
                    <div className="w-10 h-10 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                      <svg className="w-5 h-5 text-green-600 dark:text-green-400" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.22-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.454.13-.454.134 0 .298.068.398.094.099.027 1.202.586 2.342 2.128 1.06 1.48 1.376 2.15 1.495 2.37.12.22.222.393.3.547.077.154.158.287.08.413-.077.133-.272.237-.458.237-.179 0-.39-.074-.556-.174-.482-.29-1.134-.916-1.584-1.62-.45-.703-.807-1.44-.807-2.128 0-.74.33-1.384.775-1.903.445-.519.96-.855 1.532-1.073.58-.22 1.424-.356 1.994-.367.277-.006.617.078.736.31.12.232.12.413 0 .581zM20.04 3.635c-.217 0-.42.035-.61.106-.384.14-.99.53-1.747 1.195-.856.747-1.537 1.678-1.91 2.273-.348.553-.518 1.053-.52 1.064-.007.047 1.036 2.214 1.99 3.48.445.595.835 1.083 1.15 1.457.315.374.57.708.764.982.194.274.34.492.438.662.272.373.305.612.128.792-.177.178-.533.33-.93.33h-.835c-.52 0-.993-.23-1.288-.562-.294-.332-.56-.757-.735-1.15-.176-.393-.306-.82-.338-1.28-.032-.457-.03-.904-.03-1.182 0-.277.063-.543.156-.792.093-.248.223-.47.383-.658.16-.188.37-.336.58-.487.21-.15.436-.276.657-.368.222-.092.537-.168.835-.22.298-.05.635-.08.87-.08.38 0 .69.03.93.11.31.11.557.3.723.535.315.45.325.998-.04 1.518-.385.55-1.09 1.085-1.62 1.378-.53.293-1.082.47-1.617.574-.62.124-1.207.124-1.81 0-.374-.063-.708-.157-1.016-.28-.308-.122-.61-.28-.904-.446-.293-.164-.61-.33-.93-.48-.32-.15-.655-.292-.988-.4-.332-.108-.71-.185-1.072-.226-.362-.04-.74-.045-1.116-.035-.375.01-.74.06-1.102.177-.36.115-.703.34-.998.55-.296.213-.545.485-.747.805-.203.32-.356.712-.356 1.177 0 .33.043.64.11.92.067.28.22.52.437.72.41.38.62.547.635.553.01.005 1.307.407 2.94 1.406 1.794 1.1 2.94 1.666 2.94 1.68 0 .006-.043.14-.043.14H5.072c-.186 0-.483-.07-.67-.178-.186-.108-.325-.278-.4-.463-.074-.185-.1-.42-.1-.654 0-.37.13-.756.41-1.06.279-.3.635-.547 1.04-.74.407-.19.853-.32 1.31-.37.327-.04.702-.04 1.04 0 .57.07 1.06.34 1.42.707.36.36.57.87.57 1.39 0 .63-.38 1.26-1.15 1.5-.7.22-1.58.26-2.19.19-.38-.04-.74-.13-1.08-.29-.34-.16-.64-.38-.9-.63l-.29-.29c-.55-.44-.71-1.15-.49-1.67.21-.52.82-1.04 1.55-1.3.72-.27 1.59-.34 2.27-.18.68.17 1.27.54 1.64 1.05.37.51.49 1.15.38 1.66-.1.5-.45 1.04-.94 1.46-.48.42-1.04.73-1.68.88-.5.1-1.04.12-1.58.06-.54-.06-1.06-.21-1.53-.48-.48-.27-.89-.62-1.23-1.04-.34-.41-.56-.91-.62-1.43-.06-.5.06-.98.29-1.38.23-.4.52-.76.89-1.07.37-.31.79-.56 1.24-.72.45-.16.9-.24 1.36-.24.21 0 .53.03.83.09.32.06.63.15.9.27.27.12.5.27.7.45.2.18.37.38.5.6.13.22.2.47.2.72 0 .37-.16.7-.47.97-.3.27-.7.45-1.15.55-.37.08-.78.1-1.19.07-.73-.05-1.33-.27-1.8-.64-.48-.37-.85-.84-1.09-1.36-.24-.53-.27-1.06-.1-1.55.18-.5.65-.93 1.24-1.22.59-.3 1.28-.45 2.04-.45.52 0 1.02.07 1.5.21.48.14.92.34 1.32.59.4.25.76.54 1.07.85.31.31.56.67.75 1.06.19.39.28.8.28 1.23 0 .68-.37 1.33-1.1 1.82-.73.49-1.58.73-2.54.73-.7 0-1.38-.1-2.01-.3-.62-.2-1.18-.48-1.63-.85-.45-.37-.8-.8-1.03-1.27-.23-.47-.34-.97-.34-1.5 0-.7.28-1.37.83-1.95.55-.58 1.24-1.03 2.07-1.33.83-.3 1.78-.4 2.83-.4.95 0 1.8.1 2.53.3.74.2 1.37.53 1.88 1.0.5.47.88 1.07 1.13 1.77.25.7.3 1.44.15 2.18-.15.73-.55 1.42-1.2 2.0-.64.58-1.42 1.05-2.32 1.35-.9.3-1.87.43-2.9.43-.65 0-1.26-.07-1.83-.2-.57-.13-1.09-.33-1.55-.58-.46-.25-.86-.56-1.2-.9-.34-.34-.6-.73-.78-1.16-.18-.43-.26-.88-.26-1.34 0-.57.18-1.11.55-1.62.37-.5.85-.9 1.44-1.18.59-.28 1.27-.42 2.04-.42.76 0 1.47.12 2.13.35.66.23 1.2.55 1.62.97.42.42.72.92.89 1.47.17.55.26 1.13.26 1.74 0 .51-.16 1.0-.48 1.45-.32.45-.75.82-1.28 1.1-.53.28-1.14.42-1.81.42-.43 0-.87-.05-1.32-.14-.44-.09-.86-.22-1.25-.39-.38-.17-.75-.37-1.1-.59-.35-.22-.68-.46-.98-.73-.3-.27-.57-.57-.8-.88-.23-.31-.42-.65-.56-1.02-.13-.37-.2-.75-.2-1.14 0-.66.2-1.28.6-1.86.4-.58.92-1.05 1.56-1.4.64-.35 1.38-.53 2.2-.53" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-dark-500 dark:text-dark-400 uppercase tracking-wider">WhatsApp Chat</p>
                      <p className="text-dark-900 dark:text-white font-medium">Instant Reply</p>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}