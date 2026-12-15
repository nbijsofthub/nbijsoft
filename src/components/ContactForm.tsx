'use client';

import React from 'react';
import { useState, useEffect, useRef, FormEvent } from 'react';
import { siteConfig } from '@/config/siteConfig';
import { validateEmail, validatePhone, generateWhatsAppUrl, formatPhoneNumber } from '@/lib/utils';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';
import { BrandLoader } from '@/components/BrandLoader';

interface FormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  service?: string;
  message?: string;
}

interface Toast {
  type: 'success' | 'error';
  title: string;
  message: string;
  duration: number;
}

export function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting'>('idle');
  const [toast, setToast] = useState<Toast | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const syncedHeaderRef = useRef('');

  const closeToast = () => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast(null);
  };

  const showToast = (type: Toast['type'], title: string, message: string, duration: number = 6000) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast({ type, title, message, duration });
    toastTimerRef.current = setTimeout(() => setToast(null), duration);
  };

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const extractProjectDescription = (text: string): string => {
    const lines = text.split('\n');
    const markerIndex = lines.findIndex((line) => /^\s*project\s+details\s*:/i.test(line));

    if (markerIndex === -1) {
      return lines
        .filter((line) => !/^\s*(name|email|phone|service interested)\s*:/i.test(line))
        .join('\n')
        .trim();
    }

    const afterColon = lines[markerIndex].replace(/^\s*project\s+details\s*:/i, '');
    const rest = [afterColon, ...lines.slice(markerIndex + 1)];
    const endIndex = rest.findIndex((line) => line.trim().toLowerCase().startsWith('please contact me'));
    return (endIndex === -1 ? rest : rest.slice(0, endIndex)).join('\n').trim();
  };

  const buildTemplateHeader = (fields: FormData): string => {
    return [
      `Name: ${fields.name}`,
      `Email: ${fields.email}`,
      `Phone: ${fields.phone}`,
      `Service Interested: ${fields.service}`,
      '',
      'Project Details:',
      '',
    ].join('\n');
  };

  const validateForm = (requireEmail: boolean = true): boolean => {
    const newErrors: FormErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.email.trim()) {
      if (requireEmail) {
        newErrors.email = 'Email is required';
      }
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!validatePhone(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }
    
    if (!formData.service) {
      newErrors.service = 'Please select a service';
    }
    
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (extractProjectDescription(formData.message).length < 20) {
      newErrors.message = `Please add your project details (at least 20 characters — currently ${extractProjectDescription(formData.message).length})`;
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const buildWhatsAppMessage = (): string => {
    const text = formData.message.trim();
    const closing = 'Please contact me regarding this enquiry. Thank you!';

    if (/^Name:/m.test(text) && /^Project Details:/m.test(text)) {
      return text.toLowerCase().includes(closing.toLowerCase()) ? text : `${text}\n\n${closing}`;
    }

    return [
      `Hello ${siteConfig.name},`,
      '',
      `I have a new enquiry from your website (${siteConfig.website}):`,
      '',
      `Name: ${formData.name}`,
      `Email: ${formData.email || '-'}`,
      `Phone: ${formData.phone}`,
      `Service Interested: ${formData.service}`,
      '',
      'Project Details:',
      extractProjectDescription(text),
      '',
      closing,
    ].join('\n');
  };

  const handleSendWhatsApp = () => {
    if (!validateForm(false)) return;
    showToast('success', 'Opening WhatsApp', `Your enquiry is ready for ${formatPhoneNumber(siteConfig.contactNumber)} — just press Send there.`);
    window.open(generateWhatsAppUrl(buildWhatsAppMessage()), '_blank', 'noopener,noreferrer');
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) return;

    const visitorName = formData.name.trim().split(' ')[0];
    setStatus('submitting');

    let sentViaApi = false;
    try {
      const apiResponse = await fetch('/api/send-enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, message: extractProjectDescription(formData.message) }),
      });

      if (apiResponse.status === 400) {
        setStatus('idle');
        showToast('error', 'Could not send your enquiry', 'Please check the form details and try again.', 8000);
        return;
      }

      if (apiResponse.ok) {
        const apiResult = await apiResponse.json();
        sentViaApi = apiResult.success === true || apiResult.success === 'true';
      }
    } catch {
      sentViaApi = false;
    }

    try {
      if (sentViaApi) {
        sentViaApi = true;
      } else if (siteConfig.web3formsAccessKey) {
        const formDataToSubmit = new FormData();
        formDataToSubmit.append('access_key', siteConfig.web3formsAccessKey);
        formDataToSubmit.append('subject', `New Enquiry from ${siteConfig.website}: ${formData.service}`);
        formDataToSubmit.append('from_name', formData.name);
        formDataToSubmit.append('email', formData.email);
        formDataToSubmit.append('phone', formData.phone);
        formDataToSubmit.append('service', formData.service);
        formDataToSubmit.append('message', extractProjectDescription(formData.message));

        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          body: formDataToSubmit,
        });

        const result = await response.json();
        if (!response.ok || !result.success) {
          throw new Error(result.message || 'Failed to submit form');
        }
      } else {
        const response = await fetch(`https://formsubmit.co/ajax/${siteConfig.email}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            service: formData.service,
            message: extractProjectDescription(formData.message),
            _replyto: formData.email,
            _subject: `New Enquiry from ${siteConfig.website}: ${formData.service}`,
            _template: 'table',
          }),
        });

        const result = await response.json().catch(() => ({}));
        if (!response.ok || !(result.success === true || result.success === 'true')) {
          throw new Error(result.message || 'Failed to submit form');
        }
      }

      setFormData({ name: '', email: '', phone: '', service: '', message: '' });
      syncedHeaderRef.current = '';
      setStatus('idle');
      showToast(
        'success',
        'Enquiry submitted',
        `Thank you${visitorName ? `, ${visitorName}` : ''}! Your enquiry was accepted by our email provider. If you do not hear from us within 24 hours, please contact us on WhatsApp.`,
        6000
      );
    } catch (error) {
      setStatus('idle');
      showToast(
        'error',
        'Could not send your enquiry',
        `Please try again, or WhatsApp us at ${formatPhoneNumber(siteConfig.contactNumber)}.`,
        8000
      );
      console.error('Form submission error:', error);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;

    if (name === 'name' || name === 'email' || name === 'phone' || name === 'service') {
      const updatedFields = { ...formData, [name]: value };
      const header = buildTemplateHeader(updatedFields);
      let message = formData.message;

      if (!message) {
        message = header;
      } else if (syncedHeaderRef.current && message.startsWith(syncedHeaderRef.current)) {
        message = header + message.slice(syncedHeaderRef.current.length);
      }

      syncedHeaderRef.current = header;
      setFormData({ ...updatedFields, message });
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }

    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28 lg:py-32 bg-white dark:bg-dark-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div className="animate-slide-up">
            <span className="inline-block px-3 py-1 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-medium mb-4">
              Contact Us
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-dark-900 dark:text-white mb-4">
              Start Your Project
            </h2>
            <p className="text-lg text-dark-600 dark:text-dark-300 mb-8 leading-relaxed">
              Have a project in mind? Fill out the form, then choose how to send it — enquiry by email or on WhatsApp.
              We'll get back to you within 24 hours. For urgent inquiries, reach out via WhatsApp or give us a call.
            </p>

            <div className="space-y-4">
              {[
                { icon: 'mail', label: 'Email', value: siteConfig.email, href: `mailto:${siteConfig.email}` },
                { icon: 'phone', label: 'Phone', value: siteConfig.contactNumber, href: `tel:${siteConfig.contactNumber}` },
                { icon: 'map', label: 'Address', value: siteConfig.address, href: '#' },
              ].map((item, index) => (
                <a key={index} href={item.href} className="flex items-center gap-4 p-4 rounded-xl bg-dark-50 dark:bg-dark-800 border border-dark-200 dark:border-dark-700 hover:border-primary-300/50 dark:hover:border-primary-700/50 transition-colors duration-200 group">
                  <div className="w-10 h-10 rounded-lg bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                      <svg className="w-5 h-5 text-primary-600 dark:text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        {index === 0 && (
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        )}
                        {index === 1 && (
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        )}
                        {index === 2 && (
                          <>
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                          </>
                        )}
                      </svg>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-dark-500 dark:text-dark-400 uppercase tracking-wider">{item.label}</p>
                    <p className="text-dark-900 dark:text-white font-medium group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-200">{item.value}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div className="animate-slide-up" style={{ animationDelay: '100ms' }}>
            <div className="bg-white dark:bg-dark-900 rounded-2xl border border-dark-200 dark:border-dark-800 p-6 sm:p-8 shadow-xl shadow-dark-900/5">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2">
                      Full Name <span className="text-primary-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-xl border transition-colors duration-200 bg-white dark:bg-dark-800 text-dark-900 dark:text-white placeholder-dark-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent ${errors.name ? 'border-red-500 focus:ring-red-500' : 'border-dark-300 dark:border-dark-600 hover:border-dark-400 dark:hover:border-dark-500'}`}
                      placeholder="John Doe"
                      aria-invalid={errors.name ? 'true' : 'false'}
                      aria-describedby={errors.name ? 'name-error' : undefined}
                      disabled={status === 'submitting'}
                    />
                    {errors.name && (
                      <p id="name-error" className="mt-1.5 text-sm text-red-500" role="alert">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2">
                      Email Address <span className="text-primary-500">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-xl border transition-colors duration-200 bg-white dark:bg-dark-800 text-dark-900 dark:text-white placeholder-dark-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent ${errors.email ? 'border-red-500 focus:ring-red-500' : 'border-dark-300 dark:border-dark-600 hover:border-dark-400 dark:hover:border-dark-500'}`}
                      placeholder="john@example.com"
                      aria-invalid={errors.email ? 'true' : 'false'}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                      disabled={status === 'submitting'}
                    />
                    {errors.email && (
                      <p id="email-error" className="mt-1.5 text-sm text-red-500" role="alert">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2">
                      Phone Number <span className="text-primary-500">*</span>
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-xl border transition-colors duration-200 bg-white dark:bg-dark-800 text-dark-900 dark:text-white placeholder-dark-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent ${errors.phone ? 'border-red-500 focus:ring-red-500' : 'border-dark-300 dark:border-dark-600 hover:border-dark-400 dark:hover:border-dark-500'}`}
                      placeholder="+91 98765 43210"
                      aria-invalid={errors.phone ? 'true' : 'false'}
                      aria-describedby={errors.phone ? 'phone-error' : undefined}
                      disabled={status === 'submitting'}
                    />
                    {errors.phone && (
                      <p id="phone-error" className="mt-1.5 text-sm text-red-500" role="alert">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="service" className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2">
                      Service Interest <span className="text-primary-500">*</span>
                    </label>
                    <select
                      id="service"
                      name="service"
                      required
                      value={formData.service}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-xl border transition-colors duration-200 bg-white dark:bg-dark-800 text-dark-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent ${errors.service ? 'border-red-500 focus:ring-red-500' : 'border-dark-300 dark:border-dark-600 hover:border-dark-400 dark:hover:border-dark-500'}`}
                      aria-invalid={errors.service ? 'true' : 'false'}
                      aria-describedby={errors.service ? 'service-error' : undefined}
                      disabled={status === 'submitting'}
                    >
                      <option value="">Select a service</option>
                      {siteConfig.services.map((service) => (
                        <option key={service} value={service}>{service}</option>
                      ))}
                    </select>
                    {errors.service && (
                      <p id="service-error" className="mt-1.5 text-sm text-red-500" role="alert">{errors.service}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2">
                    Project Details <span className="text-primary-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className={`w-full px-4 py-3 rounded-xl border transition-colors duration-200 bg-white dark:bg-dark-800 text-dark-900 dark:text-white placeholder-dark-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none ${errors.message ? 'border-red-500 focus:ring-red-500' : 'border-dark-300 dark:border-dark-600 hover:border-dark-400 dark:hover:border-dark-500'}`}
                    placeholder="Describe your project requirements, timeline, and any specific needs..."
                    aria-invalid={errors.message ? 'true' : 'false'}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                    disabled={status === 'submitting'}
                  />
                  {errors.message && (
                    <p id="message-error" className="mt-1.5 text-sm text-red-500" role="alert">{errors.message}</p>
                  )}
                  {!errors.message && (
                    <p className="mt-1.5 text-xs text-dark-500 dark:text-dark-400">
                      Tip: fill your name, email and phone, and select a service — an editable template will appear here. Just add your project details below it.
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="w-full py-4 px-6 rounded-xl bg-primary-600 text-white font-semibold text-lg hover:bg-primary-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:focus:ring-offset-dark-900 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {status === 'submitting' ? (
                      <>
                        <BrandLoader size="sm" onColoredBackground />
                        Sending...
                      </>
                    ) : (
                      'Send Enquiry'
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleSendWhatsApp}
                    className="w-full py-4 px-6 rounded-xl bg-green-600 text-white font-semibold text-lg hover:bg-green-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 dark:focus:ring-offset-dark-900 flex items-center justify-center gap-2"
                  >
                    <WhatsAppIcon className="w-5 h-5" />
                    Send on WhatsApp
                  </button>
                </div>

                <p className="text-xs text-dark-500 dark:text-dark-400 text-center">
                  By submitting this form, you agree to our <a href="#" className="text-primary-600 dark:text-primary-400 hover:underline">Privacy Policy</a> and <a href="#" className="text-primary-600 dark:text-primary-400 hover:underline">Terms of Service</a>.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>

      {toast && (
        <div
          className="fixed top-20 right-4 sm:right-6 z-[100] w-[calc(100%-2rem)] max-w-sm animate-slide-down"
          role="alert"
          aria-live="polite"
        >
          <div
            className={`relative overflow-hidden rounded-2xl border bg-white dark:bg-dark-900 shadow-2xl ${
              toast.type === 'success'
                ? 'border-green-300 dark:border-green-800 shadow-green-500/10'
                : 'border-red-300 dark:border-red-800 shadow-red-500/10'
            }`}
          >
            <div className="flex items-start gap-3 p-4">
              <div
                className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
                  toast.type === 'success'
                    ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400'
                    : 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400'
                }`}
              >
                {toast.type === 'success' ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 8v5m0 3.5h.01" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-dark-900 dark:text-white">{toast.title}</p>
                <p className="text-sm text-dark-600 dark:text-dark-300 mt-0.5">{toast.message}</p>
              </div>
              <button
                type="button"
                onClick={closeToast}
                aria-label="Dismiss notification"
                className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-dark-500 dark:text-dark-400 hover:bg-dark-100 dark:hover:bg-dark-800 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="h-1 bg-dark-100 dark:bg-dark-800">
              <div
                className={`h-full animate-toast-progress ${toast.type === 'success' ? 'bg-green-500' : 'bg-red-500'}`}
                style={{ animationDuration: `${toast.duration}ms` }}
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}