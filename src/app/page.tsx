import { Hero } from '@/components/Hero';
import { Services } from '@/components/Services';
import { ProfileContact } from '@/components/ProfileContact';
import { ContactForm } from '@/components/ContactForm';
import { siteConfig } from '@/config/siteConfig';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <ProfileContact />
      <ContactForm />
    </>
  );
}