import React from 'react';
import { siteConfig } from '@/config/siteConfig';

export function Hero() {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-dark-50 via-white to-primary-50 dark:from-dark-950 dark:via-dark-900 dark:to-dark-800">
      <div className="absolute inset-0 bg-grid-pattern opacity-50" />
      
      <div className="absolute inset-0 bg-radial-gradient from-primary-500/10 via-transparent to-transparent dark:from-primary-500/5" />
      
      <div className="relative z-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="text-center animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-100/50 dark:bg-primary-900/30 border border-primary-200/50 dark:border-primary-800/50 text-primary-700 dark:text-primary-300 text-sm font-medium mb-8 animate-slide-up">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500"></span>
            </span>
            {siteConfig.tagline}
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight text-dark-900 dark:text-white mb-6 animate-slide-up">
            <span className="block">OPD &amp; IPD Software</span>
            <span className="block text-primary-600 dark:text-primary-400">Custom Business Solutions</span>
          </h1>

          <p className="text-lg sm:text-xl text-dark-600 dark:text-dark-300 max-w-3xl mx-auto mb-10 animate-slide-up" style={{ animationDelay: '100ms' }}>
            {siteConfig.name} builds software for clinics, hospitals and businesses. Based in Pune, Maharashtra, we serve clients in Nanded, across India and through remote international projects.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: '200ms' }}>
            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-primary-600 text-white font-semibold text-lg hover:bg-primary-700 transition-all duration-200 shadow-lg shadow-primary-500/25 hover:shadow-primary-500/40 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:focus:ring-offset-dark-900"
            >
              <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
              Discuss Your Project
            </a>
            <a
              href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(`Hello ${siteConfig.contactPerson},\n\nI visited ${siteConfig.website} and would like to inquire about your services.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white dark:bg-dark-800 border-2 border-dark-200 dark:border-dark-700 text-dark-900 dark:text-white font-semibold text-lg hover:bg-dark-50 dark:hover:bg-dark-700 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-dark-500 focus:ring-offset-2 dark:focus:ring-offset-dark-900"
            >
              <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.22-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.454.13-.454.134 0 .298.068.398.094.099.027 1.202.586 2.342 2.128 1.06 1.48 1.376 2.15 1.495 2.37.12.22.222.393.3.547.077.154.158.287.08.413-.077.133-.272.237-.458.237-.179 0-.39-.074-.556-.174-.482-.29-1.134-.916-1.584-1.62-.45-.703-.807-1.44-.807-2.128 0-.74.33-1.384.775-1.903.445-.519.96-.855 1.532-1.073.58-.22 1.424-.356 1.994-.367.277-.006.617.078.736.31.12.232.12.413 0 .581zM20.04 3.635c-.217 0-.42.035-.61.106-.384.14-.99.53-1.747 1.195-.856.747-1.537 1.678-1.91 2.273-.348.553-.518 1.053-.52 1.064-.007.047 1.036 2.214 1.99 3.48.445.595.835 1.083 1.15 1.457.315.374.57.708.764.982.194.274.34.492.438.662.272.373.305.612.128.792-.177.178-.533.33-.93.33h-.835c-.52 0-.993-.23-1.288-.562-.294-.332-.56-.757-.735-1.15-.176-.393-.306-.82-.338-1.28-.032-.457-.03-.904-.03-1.182 0-.277.063-.543.156-.792.093-.248.223-.47.383-.658.16-.188.37-.336.58-.487.21-.15.436-.276.657-.368.222-.092.537-.168.835-.22.298-.05.635-.08.87-.08.38 0 .69.03.93.11.31.11.557.3.723.535.315.45.325.998-.04 1.518-.385.55-1.09 1.085-1.62 1.378-.53.293-1.082.47-1.617.574-.62.124-1.207.124-1.81 0-.374-.063-.708-.157-1.016-.28-.308-.122-.61-.28-.904-.446-.293-.164-.61-.33-.93-.48-.32-.15-.655-.292-.988-.4-.332-.108-.71-.185-1.072-.226-.362-.04-.74-.045-1.116-.035-.375.01-.74.06-1.102.177-.36.115-.703.34-.998.55-.296.213-.545.485-.747.805-.203.32-.356.712-.356 1.177 0 .33.043.64.11.92.067.28.22.52.437.72.41.38.62.547.635.553.01.005 1.307.407 2.94 1.406 1.794 1.1 2.94 1.666 2.94 1.68 0 .006-.043.14-.043.14H5.072c-.186 0-.483-.07-.67-.178-.186-.108-.325-.278-.4-.463-.074-.185-.1-.42-.1-.654 0-.37.13-.756.41-1.06.279-.3.635-.547 1.04-.74.407-.19.853-.32 1.31-.37.327-.04.702-.04 1.04 0 .57.07 1.06.34 1.42.707.36.36.57.87.57 1.39 0 .63-.38 1.26-1.15 1.5-.7.22-1.58.26-2.19.19-.38-.04-.74-.13-1.08-.29-.34-.16-.64-.38-.9-.63l-.29-.29c-.55-.44-.71-1.15-.49-1.67.21-.52.82-1.04 1.55-1.3.72-.27 1.59-.34 2.27-.18.68.17 1.27.54 1.64 1.05.37.51.49 1.15.38 1.66-.1.5-.45 1.04-.94 1.46-.48.42-1.04.73-1.68.88-.5.1-1.04.12-1.58.06-.54-.06-1.06-.21-1.53-.48-.48-.27-.89-.62-1.23-1.04-.34-.41-.56-.91-.62-1.43-.06-.5.06-.98.29-1.38.23-.4.52-.76.89-1.07.37-.31.79-.56 1.24-.72.45-.16.9-.24 1.36-.24.21 0 .53.03.83.09.32.06.63.15.9.27.27.12.5.27.7.45.2.18.37.38.5.6.13.22.2.47.2.72 0 .37-.16.7-.47.97-.3.27-.7.45-1.15.55-.37.08-.78.1-1.19.07-.73-.05-1.33-.27-1.8-.64-.48-.37-.85-.84-1.09-1.36-.24-.53-.27-1.06-.1-1.55.18-.5.65-.93 1.24-1.22.59-.3 1.28-.45 2.04-.45.52 0 1.02.07 1.5.21.48.14.92.34 1.32.59.4.25.76.54 1.07.85.31.31.56.67.75 1.06.19.39.28.8.28 1.23 0 .68-.37 1.33-1.1 1.82-.73.49-1.58.73-2.54.73-.7 0-1.38-.1-2.01-.3-.62-.2-1.18-.48-1.63-.85-.45-.37-.8-.8-1.03-1.27-.23-.47-.34-.97-.34-1.5 0-.7.28-1.37.83-1.95.55-.58 1.24-1.03 2.07-1.33.83-.3 1.78-.4 2.83-.4.95 0 1.8.1 2.53.3.74.2 1.37.53 1.88 1.0.5.47.88 1.07 1.13 1.77.25.7.3 1.44.15 2.18-.15.73-.55 1.42-1.2 2.0-.64.58-1.42 1.05-2.32 1.35-.9.3-1.87.43-2.9.43-.65 0-1.26-.07-1.83-.2-.57-.13-1.09-.33-1.55-.58-.46-.25-.86-.56-1.2-.9-.34-.34-.6-.73-.78-1.16-.18-.43-.26-.88-.26-1.34 0-.57.18-1.11.55-1.62.37-.5.85-.9 1.44-1.18.59-.28 1.27-.42 2.04-.42.76 0 1.47.12 2.13.35.66.23 1.2.55 1.62.97.42.42.72.92.89 1.47.17.55.26 1.13.26 1.74 0 .51-.16 1.0-.48 1.45-.32.45-.75.82-1.28 1.1-.53.28-1.14.42-1.81.42-.43 0-.87-.05-1.32-.14-.44-.09-.86-.22-1.25-.39-.38-.17-.75-.37-1.1-.59-.35-.22-.68-.46-.98-.73-.3-.27-.57-.57-.8-.88-.23-.31-.42-.65-.56-1.02-.13-.37-.2-.75-.2-1.14 0-.66.2-1.28.6-1.86.4-.58.92-1.05 1.56-1.4.64-.35 1.38-.53 2.2-.53" />
              </svg>
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 animate-slide-up" style={{ animationDelay: '300ms' }}>
          {[
            { icon: 'users', label: 'Developed Projects', value: '5+' },
            { icon: 'check-circle', label: 'Successful Deployments', value: '10+' },
            { icon: 'clock', label: 'Uptime Guarantee', value: '99.9%' },
          ].map((stat, i) => (
            <div key={i} className="text-center p-6 rounded-2xl bg-white/50 dark:bg-dark-800/50 backdrop-blur-sm border border-dark-200/50 dark:border-dark-700/50 hover:border-primary-300/50 dark:hover:border-primary-700/50 transition-colors duration-300">
              <div className="text-3xl sm:text-4xl font-bold text-primary-600 dark:text-primary-400 mb-2">{stat.value}</div>
              <div className="text-dark-600 dark:text-dark-300">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-dark-400 dark:text-dark-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </div>
  );
}