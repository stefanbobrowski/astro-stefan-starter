# SEO Configuration & Setup

This Astro starter includes comprehensive SEO features for local business websites.

## Quick Setup

### 1. Configure Your Business Info

Edit **`src/data/seo.config.ts`** with your business details:

```typescript
export const SEO_CONFIG = {
  siteTitle: 'Your Business Name',
  siteDescription: 'Your business description',
  siteUrl: 'https://yourdomain.com',
  contactEmail: 'hello@yourdomain.com',
  contactPhone: '+1 (555) 123-4567',
  // ... add local business info
};
```

### 2. Update Environment Variables

Create `.env` from `.env.example`:

```bash
cp .env.example .env
```

Update with your details:

```env
PUBLIC_SITE_URL=https://yourdomain.com
PUBLIC_BUSINESS_NAME=Your Business
PUBLIC_CONTACT_EMAIL=hello@yourdomain.com
PUBLIC_CONTACT_PHONE=+1 (555) 123-4567
```

### 3. Update robots.txt

Edit **`public/robots.txt`** and replace `https://yoursite.com` with your domain.

### 4. Replace OG Image (Optional)

- Default: `public/og-image.svg`
- Recommended size: 1200x630px
- Can use JPG, PNG, or SVG

## Using SEO Features in Pages

### Local Business Schema (Best for Home Page)

```astro
---
import SEOLayout from '@layouts/SEOLayout.astro';
import { getLocalBusinessSchema } from '@data/seo.config';

const schema = getLocalBusinessSchema();
---

<SEOLayout title="Home" schema={schema}>
  <!-- Your content -->
</SEOLayout>
```

### Organization Schema

```astro
---
import { getOrganizationSchema } from '@data/seo.config';

const schema = getOrganizationSchema();
---

<SEOLayout title="About" schema={schema}>
  <!-- Your content -->
</SEOLayout>
```

### Article Schema (For Blog Posts)

```astro
---
import { generateArticleSchema } from '@lib/_schema';

const schema = generateArticleSchema({
  headline: 'Article Title',
  description: 'Short description',
  datePublished: '2024-02-16',
  author: 'Your Name',
  url: 'https://yourdomain.com/blog/article',
});
---

<SEOLayout
  title="Article Title"
  description="Short description"
  type="article"
  schema={schema}
  publishedTime="2024-02-16"
>
  <!-- Your article -->
</SEOLayout>
```

### FAQ Schema

```astro
---
import { generateFAQSchema } from '@lib/_schema';

const faqs = [
  { question: 'Q1?', answer: 'A1' },
  { question: 'Q2?', answer: 'A2' },
];

const schema = generateFAQSchema(faqs);
---

<SEOLayout schema={schema}>
  <!-- Your FAQ content -->
</SEOLayout>
```

### Breadcrumb Schema

```astro
---
import { generateBreadcrumbSchema } from '@lib/_schema';

const breadcrumbs = [
  { name: 'Home', url: 'https://yourdomain.com' },
  { name: 'Services', url: 'https://yourdomain.com/services' },
];

const schema = generateBreadcrumbSchema(breadcrumbs);
---

<SEOLayout schema={schema}>
  <!-- Your content -->
</SEOLayout>
```

## SEO Features Included

✅ **Meta Tags** - Title, description, Open Graph, Twitter Cards  
✅ **Structured Data** - JSON-LD schemas for Google  
✅ **Sitemaps** - Auto-generated at `/sitemap-index.xml`  
✅ **Robots.txt** - Controls search engine crawling  
✅ **Local Business** - LocalBusiness schema with contact info  
✅ **Social Links** - Integrated with Organization schema  
✅ **Canonical URLs** - Prevents duplicate content  
✅ **OG Images** - Social media preview support

## Available Schema Generators

Import from `@lib/_schema`:

- `generateLocalBusinessSchema(config)` - For service/retail businesses
- `generateOrganizationSchema(config)` - For company info
- `generateArticleSchema(config)` - For blog posts
- `generateFAQSchema(faqs)` - For FAQ sections
- `generateBreadcrumbSchema(items)` - For navigation

## Formatting

Use Prettier to auto-format code:

```bash
npm run format        # Format all files
npm run format:check  # Check formatting
```

## Additional Resources

- [Schema.org Documentation](https://schema.org/)
- [Google Search Documentation](https://developers.google.com/search)
- [Astro Docs - SEO](https://docs.astro.build/en/guides/integrations-guide/sitemap/)
