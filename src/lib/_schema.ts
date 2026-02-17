/**
 * JSON-LD Schema generators for SEO
 * Used for structured data to improve search engine visibility
 */

export interface LocalBusinessSchema {
  name: string;
  description?: string;
  url: string;
  logo?: string;
  image?: string;
  telephone?: string;
  email?: string;
  address?: {
    streetAddress: string;
    addressLocality: string;
    addressRegion: string;
    postalCode: string;
    addressCountry: string;
  };
  areaServed?: string[];
  sameAs?: string[];
  priceRange?: string;
  openingHoursSpecification?: Array<{
    dayOfWeek: string;
    opens: string;
    closes: string;
  }>;
}

export interface OrganizationSchema {
  name: string;
  url: string;
  logo?: string;
  description?: string;
  sameAs?: string[];
}

export interface BreadcrumbSchema {
  name: string;
  url: string;
}

/**
 * Generate a LocalBusiness JSON-LD schema
 * Perfect for local SEO (restaurants, services, retail, etc.)
 */
export function generateLocalBusinessSchema(config: LocalBusinessSchema) {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: config.name,
    description: config.description,
    url: config.url,
    logo: config.logo,
    image: config.image,
    telephone: config.telephone,
    email: config.email,
    address: config.address
      ? {
          '@type': 'PostalAddress',
          streetAddress: config.address.streetAddress,
          addressLocality: config.address.addressLocality,
          addressRegion: config.address.addressRegion,
          postalCode: config.address.postalCode,
          addressCountry: config.address.addressCountry,
        }
      : undefined,
    areaServed: config.areaServed,
    sameAs: config.sameAs,
    priceRange: config.priceRange,
    openingHoursSpecification: config.openingHoursSpecification?.map((hours) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: hours.dayOfWeek,
      opens: hours.opens,
      closes: hours.closes,
    })),
  };
}

/**
 * Generate an Organization JSON-LD schema
 */
export function generateOrganizationSchema(config: OrganizationSchema) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: config.name,
    url: config.url,
    logo: config.logo,
    description: config.description,
    sameAs: config.sameAs,
  };
}

/**
 * Generate a Breadcrumb JSON-LD schema for navigation
 */
export function generateBreadcrumbSchema(items: BreadcrumbSchema[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

/**
 * Generate an Article JSON-LD schema for blog posts
 */
export function generateArticleSchema(config: {
  headline: string;
  description: string;
  image?: string;
  datePublished: string;
  dateModified?: string;
  author: string;
  url: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: config.headline,
    description: config.description,
    image: config.image,
    datePublished: config.datePublished,
    dateModified: config.dateModified || config.datePublished,
    author: {
      '@type': 'Person',
      name: config.author,
    },
    url: config.url,
  };
}

/**
 * Generate FAQPage schema for FAQ sections
 */
export function generateFAQSchema(faqs: Array<{ question: string; answer: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}
