import { siteConfig } from '@/config/siteConfig';

export function generateWhatsAppUrl(customMessage?: string): string {
  const phoneNumber = siteConfig.whatsappNumber;
  const defaultMessage = `Hello ${siteConfig.contactPerson},\n\nI visited ${siteConfig.website} and would like to inquire about your services.`;
  const message = customMessage || defaultMessage;
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
}

export function formatPhoneNumber(phone: string): string {
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length === 10) {
    return `+91 ${cleaned.slice(0, 5)} ${cleaned.slice(5)}`;
  }
  return phone;
}

export function validateEmail(email: string): boolean {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

export function validatePhone(phone: string): boolean {
  const cleaned = phone.replace(/\D/g, '');
  return cleaned.length >= 10;
}