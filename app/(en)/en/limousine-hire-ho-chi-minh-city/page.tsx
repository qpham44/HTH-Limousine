import ServicePage, { serviceMetadata } from '@/components/services/ServicePage';

const SLUG = 'thue-xe-limousine-tphcm';

export const metadata = serviceMetadata(SLUG, 'en');

export default function Page() {
  return <ServicePage slug={SLUG} locale="en" />;
}
