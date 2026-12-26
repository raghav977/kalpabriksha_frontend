import { Metadata } from 'next';
import { siteConfig } from '@/config/siteConfig';
import { getMediaUrl } from '@/utils/helper';
import { pageSeo, type SeoPath } from '@/config/seo';

interface SEOConfig {
  title?: string;
  description?: string;
  keywords?: string[];
  ogImage?: string;
  noIndex?: boolean;
  canonicalUrl?: string;
  type?: 'website' | 'article' | 'profile';
  publishedTime?: string;
  modifiedTime?: string;
  author?: string;
  section?: string;
}

export const BASE_URL = siteConfig.domain;

// Set NEXT_PUBLIC_GOOGLE_VERIFICATION to the code Google Search Console gives you
const googleCode = process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION;
const googleVerification = googleCode?.startsWith('your-') ? undefined : googleCode;

/**
 * Generate metadata for pages with SEO best practices
 */
export function generateMetadata({
  title,
  description,
  keywords = [],
  ogImage,
  noIndex = false,
  canonicalUrl,
  type = 'website',
  publishedTime,
  modifiedTime,
  author,
  section,
}: SEOConfig): Metadata {
  const fullTitle = title 
    ? `${title} | ${siteConfig.name}` 
    : `${siteConfig.name} | ${siteConfig.motto}`;
  
  const metaDescription = description || siteConfig.description;
  const defaultKeywords = ['engineering consultancy', 'hydropower', 'renewable energy', 'Nepal', 'KES'];
  const allKeywords = [...defaultKeywords, ...keywords];
  
  const ogImageUrl = ogImage || `${BASE_URL}/og-image.jpg`;
  const canonical = canonicalUrl || BASE_URL;

  return {
    title: { absolute: fullTitle },
    description: metaDescription,
    keywords: allKeywords.join(', '),
    authors: [{ name: author || siteConfig.name }],
    creator: siteConfig.name,
    publisher: siteConfig.name,
    metadataBase: new URL(BASE_URL),
    alternates: {
      canonical: canonical,
    },
    robots: {
      index: !noIndex,
      follow: !noIndex,
      googleBot: {
        index: !noIndex,
        follow: !noIndex,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    openGraph: {
      type: type,
      locale: 'en_US',
      url: canonical,
      title: fullTitle,
      description: metaDescription,
      siteName: siteConfig.name,
      images: [
        {
          url: ogImageUrl,
          alt: fullTitle,
        },
      ],
      ...(type === 'article' && {
        publishedTime,
        modifiedTime,
        authors: author ? [author] : undefined,
        section,
      }),
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: metaDescription,
      images: [ogImageUrl],
    },
    verification: {
      google: googleVerification,
    },
    other: {
      'geo.region': 'NP',
      'geo.placename': 'Kathmandu, Nepal',
    },
  };
}

/** Metadata for one of the fixed public pages listed in config/seo.ts */
export function pageMetadata(path: SeoPath): Metadata {
  return generateMetadata({ ...pageSeo[path], canonicalUrl: `${BASE_URL}${path === '/' ? '' : path}` });
}

/**
 * Metadata for a page whose content comes from the API.
 * Falls back to the plain title if the API cannot be reached.
 */
export async function contentMetadata<T>(
  apiPath: string,
  pagePath: string,
  fallbackTitle: string,
  read: (data: T) => { title: string; description?: string; image?: string | null }
): Promise<Metadata> {
  const data = await fetchPublic<T>(apiPath);
  const canonicalUrl = `${BASE_URL}${pagePath}`;
  if (!data) return generateMetadata({ title: fallbackTitle, canonicalUrl });

  const { title, description, image } = read(data);
  const text = description?.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  return generateMetadata({
    title,
    description: text && text.length > 160 ? `${text.slice(0, 157)}...` : text,
    ogImage: getMediaUrl(image) || undefined,
    canonicalUrl,
  });
}

/** Reads a public API endpoint on the server. Returns null on any failure. */
export async function fetchPublic<T>(path: string): Promise<T | null> {
  const base = process.env.NEXT_PUBLIC_API_URL?.trim();
  if (!base) return null;
  try {
    const response = await fetch(`${base}${path}`, { next: { revalidate: 3600 }, signal: AbortSignal.timeout(8000) });
    return response.ok ? await response.json() : null;
  } catch {
    return null;
  }
}

/**
 * Generate JSON-LD structured data for organization
 */
export function generateOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    alternateName: ['KES', siteConfig.legalName],
    url: BASE_URL,
    logo: `${BASE_URL}/logo.jpg`,
    description: siteConfig.description,
    address: {
      '@type': 'PostalAddress',
      streetAddress: siteConfig.contact.address.split(',')[0],
      addressLocality: 'Kathmandu',
      addressCountry: 'NP',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: siteConfig.contact.phones[0],
      contactType: 'customer service',
      email: siteConfig.contact.email,
    },
    sameAs: [
      siteConfig.social.facebook,
      siteConfig.social.linkedin,
    ].filter((url) => url.startsWith('http')),
    areaServed: 'Nepal',
    knowsAbout: [
      'Hydropower',
      'Hydrology',
      'Geology',
      'Hydrogeology',
      'Water resources',
      'Climate change',
      'Sustainability',
      'Renewable energy',
    ],
  };
}

/**
 * Generate JSON-LD structured data for a blog post
 */
export function generateArticleSchema(article: {
  title: string;
  description: string;
  image?: string;
  author: string;
  publishedTime: string;
  modifiedTime?: string;
  slug: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    image: article.image || `${BASE_URL}/og-image.jpg`,
    author: {
      '@type': 'Person',
      name: article.author,
    },
    publisher: {
      '@type': 'Organization',
      name: siteConfig.name,
      logo: {
        '@type': 'ImageObject',
        url: `${BASE_URL}/logo.jpg`,
      },
    },
    datePublished: article.publishedTime,
    dateModified: article.modifiedTime || article.publishedTime,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${BASE_URL}/blog/${article.slug}`,
    },
  };
}

/**
 * Generate JSON-LD structured data for a project
 */
export function generateProjectSchema(project: {
  name: string;
  description?: string;
  image?: string;
  location?: string;
  status: string;
  client: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Project',
    name: project.name,
    description: project.description,
    image: project.image,
    location: project.location,
    status: project.status,
    provider: {
      '@type': 'Organization',
      name: siteConfig.name,
    },
    sponsor: {
      '@type': 'Organization',
      name: project.client,
    },
  };
}

/**
 * Generate breadcrumb structured data
 */
export function generateBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${BASE_URL}${item.url}`,
    })),
  };
}

/**
 * Generate service structured data
 */
export function generateServiceSchema(service: {
  name: string;
  description: string;
  url: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.description,
    provider: {
      '@type': 'Organization',
      name: siteConfig.name,
    },
    areaServed: {
      '@type': 'Country',
      name: 'Nepal',
    },
    url: `${BASE_URL}${service.url}`,
  };
}
