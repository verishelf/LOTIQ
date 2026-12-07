import type { MetadataRoute } from 'next';
import { siteUrl } from '../lib/seo';

const routes = [
  '/', '/product', '/product/inventory', '/product/recon', '/product/ai-operations',
  '/solutions/action-center', '/solutions/analytics', '/solutions/integrations', '/solutions/service-recovery',
  '/demo', '/blog', '/blog/best-dealership-software', '/blog/best-dealership-inventory-software', '/blog/best-auto-recon-software',
  '/blog/dealership-fixed-ops-kpis', '/blog/dealership-service-drive-workflow', '/blog/used-car-reconditioning-checklist',
  '/resources/dealership-operations-software', '/resources/automotive-recon-software',
  '/resources/dealership-recon-delay-checklist', '/resources/dealership-service-follow-up-workflow',
  '/resources/luxury-exotic-dealership-operations',
  '/es', '/es/precios', '/es/recursos/software-operaciones-concesionarios', '/es/recursos/software-reacondicionamiento-automotriz',
  '/fr', '/fr/prix', '/pt', '/pt/precos',
  '/pricing/essentials', '/pricing/growth', '/pricing/group',
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((path) => ({ url: new URL(path, siteUrl).toString(), changeFrequency: path === '/' ? 'weekly' : 'monthly', priority: path === '/' ? 1 : path.startsWith('/pricing') ? 0.8 : 0.7 }));
}
