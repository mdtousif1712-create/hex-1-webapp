import { brand } from '@/constants/site';
import { getAbsoluteUrl } from './utils';

export const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: brand.legalName,
  url: getAbsoluteUrl(),
  sameAs: [
    'https://www.instagram.com/',
    'https://www.pinterest.com/',
    'https://www.youtube.com/'
  ],
  description: brand.description
};
