/**
 * SEO & Local Business Configuration
 *
 * Update this file with your business information for proper local SEO
 * and structured data generation. All fields are optional but recommended
 * for maximum SEO benefit.
 */

export const SEO_CONFIG = {
  // Business Information
  siteTitle: 'My Business',
  siteDescription: 'Your business description here',
  siteUrl: 'https://yourdomain.com',
  siteLogo: '/logo.svg',
  contactEmail: 'hello@example.com',
  contactPhone: '+1 (555) 123-4567',

  // Social Media & Web Presence
  socialLinks: {
    twitter: 'https://twitter.com/yourhandle',
    facebook: 'https://facebook.com/yourpage',
    linkedin: 'https://linkedin.com/company/yourcompany',
    instagram: 'https://instagram.com/yourhandle',
    youtube: 'https://youtube.com/@yourchannel',
    github: 'https://github.com/yourusername',
  },

  // Local Business Information (for local SEO)
  localBusiness: {
    name: 'Your Business Name',
    type: 'LocalBusiness', // e.g., 'Restaurant', 'Service', 'RetailStore'
    description: 'Brief description of your business',
    address: {
      streetAddress: '123 Main Street',
      addressLocality: 'City',
      addressRegion: 'State',
      postalCode: '12345',
      addressCountry: 'US',
    },
    telephone: '+1 (555) 123-4567',
    email: 'hello@example.com',
    // Geographic area served (useful for service businesses)
    areaServed: ['City Name', 'County Name'],
    // Price range for services (optional)
    priceRange: '$$', // $ | $$ | $$$ | $$$$
    // Opening hours (optional)
    openingHours: [
      {
        dayOfWeek: 'Monday',
        opens: '09:00',
        closes: '17:00',
      },
      {
        dayOfWeek: 'Tuesday',
        opens: '09:00',
        closes: '17:00',
      },
      {
        dayOfWeek: 'Wednesday',
        opens: '09:00',
        closes: '17:00',
      },
      {
        dayOfWeek: 'Thursday',
        opens: '09:00',
        closes: '17:00',
      },
      {
        dayOfWeek: 'Friday',
        opens: '09:00',
        closes: '17:00',
      },
      // Saturday and Sunday optional
    ],
  },

  // Author Information
  author: {
    name: 'Your Name',
    email: 'you@example.com',
    twitter: '@yourhandle',
  },

  // Keywords & Content Strategy
  keywords: ['keyword1', 'keyword2', 'keyword3'],

  // Google Analytics
  googleAnalyticsId: '', // e.g., 'G-XXXXXXXXXX'

  // Google Business Profile (formerly Google My Business)
  googleBusinessUrl: 'https://www.google.com/maps/place/Your+Business',
};

// Export structured data generators for use in pages
export const getLocalBusinessSchema = () => {
  const { localBusiness } = SEO_CONFIG;
  return {
    '@context': 'https://schema.org',
    '@type': localBusiness.type || 'LocalBusiness',
    name: localBusiness.name,
    description: localBusiness.description,
    telephone: localBusiness.telephone,
    email: localBusiness.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: localBusiness.address.streetAddress,
      addressLocality: localBusiness.address.addressLocality,
      addressRegion: localBusiness.address.addressRegion,
      postalCode: localBusiness.address.postalCode,
      addressCountry: localBusiness.address.addressCountry,
    },
    areaServed: localBusiness.areaServed,
    url: SEO_CONFIG.siteUrl,
    logo: SEO_CONFIG.siteLogo ? new URL(SEO_CONFIG.siteLogo, SEO_CONFIG.siteUrl).href : undefined,
    priceRange: localBusiness.priceRange,
    openingHoursSpecification: localBusiness.openingHours?.map((hours) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: hours.dayOfWeek,
      opens: hours.opens,
      closes: hours.closes,
    })),
  };
};

export const getOrganizationSchema = () => {
  const sameAsLinks = Object.values(SEO_CONFIG.socialLinks).filter(Boolean);

  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SEO_CONFIG.siteTitle,
    url: SEO_CONFIG.siteUrl,
    logo: SEO_CONFIG.siteLogo ? new URL(SEO_CONFIG.siteLogo, SEO_CONFIG.siteUrl).href : undefined,
    description: SEO_CONFIG.siteDescription,
    sameAs: sameAsLinks,
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: SEO_CONFIG.contactPhone,
      contactType: 'Customer Service',
      email: SEO_CONFIG.contactEmail,
    },
  };
};
