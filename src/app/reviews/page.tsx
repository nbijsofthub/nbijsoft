import type { Metadata } from 'next';
import Link from 'next/link';
import { siteConfig } from '@/config/siteConfig';

export const metadata: Metadata = {
  title: 'Share Your Experience',
  description: 'Share feedback with nBijSoft Digital Solutions.',
  alternates: { canonical: '/reviews/' },
  robots: {
    index: Boolean(siteConfig.googleReviewUrl),
    follow: true,
  },
};

export default function ReviewsPage() {
  return (
    <article className="bg-white dark:bg-dark-950">
      <div className="container py-16 sm:py-20 lg:py-24">
        <section className="mx-auto max-w-3xl rounded-3xl bg-primary-50 dark:bg-dark-900 px-6 py-12 text-center sm:px-12 sm:py-16">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-primary-700 dark:text-primary-300">
            nBijSoft Digital Solutions
          </p>
          <h1 className="mb-5 text-3xl font-bold tracking-tight text-dark-900 dark:text-white sm:text-4xl">
            Your feedback matters
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-dark-600 dark:text-dark-300">
            If you have worked with us, we welcome your honest feedback. It helps us improve our software and services for every customer.
          </p>

          {siteConfig.googleReviewUrl ? (
            <a
              href={siteConfig.googleReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-xl bg-primary-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-primary-700"
            >
              Leave a Google review
            </a>
          ) : (
            <div
              role="status"
              className="mx-auto max-w-xl rounded-2xl border border-primary-200 bg-white/70 px-5 py-4 text-sm leading-relaxed text-dark-700 dark:border-dark-700 dark:bg-dark-800 dark:text-dark-200"
            >
              Our Google review link is not available yet. You can share feedback with our team by email while we set it up.
            </div>
          )}

          <div className="mt-6 flex flex-col items-center justify-center gap-4 sm:flex-row">
            {!siteConfig.googleReviewUrl && (
              <a
                href={`mailto:${siteConfig.email}?subject=${encodeURIComponent('Feedback for nBijSoft Digital Solutions')}`}
                className="font-semibold text-primary-700 underline decoration-primary-300 underline-offset-4 hover:text-primary-800 dark:text-primary-300 dark:hover:text-primary-200"
              >
                Email your feedback
              </a>
            )}
            <Link
              href="/#contact"
              className="font-semibold text-primary-700 underline decoration-primary-300 underline-offset-4 hover:text-primary-800 dark:text-primary-300 dark:hover:text-primary-200"
            >
              Contact our team
            </Link>
          </div>
        </section>
      </div>
    </article>
  );
}
