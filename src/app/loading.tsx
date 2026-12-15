import { BrandLoader } from '@/components/BrandLoader';
import { siteConfig } from '@/config/siteConfig';

export default function Loading() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 py-20">
      <BrandLoader size="lg" label={`Loading ${siteConfig.name}…`} />
    </div>
  );
}
