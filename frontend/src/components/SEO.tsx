import Head from 'next/head';
import { SEOData } from '@/types';
import { SEO_DEFAULTS } from '@/constants';

interface SEOProps extends Partial<SEOData> {
  children?: React.ReactNode;
}

export const SEO: React.FC<SEOProps> = ({
  title = SEO_DEFAULTS.TITLE,
  description = SEO_DEFAULTS.DESCRIPTION,
  keywords = SEO_DEFAULTS.KEYWORDS,
  canonical,
  ogImage = SEO_DEFAULTS.OG_IMAGE,
  ogType = 'website',
  twitterCard = 'summary_large_image',
  jsonLd,
  children,
}) => {
  const fullTitle = title === SEO_DEFAULTS.TITLE ? title : `${title} | ${SEO_DEFAULTS.TITLE}`;
  const fullOgImage = ogImage.startsWith('http') ? ogImage : `${process.env.NEXT_PUBLIC_FRONTEND_URL}${ogImage}`;

  return (
    <Head>
      {/* Basic Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content="ECommerce Platform" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      
      {/* Canonical URL */}
      {canonical && <link rel="canonical" href={canonical} />}
      
      {/* Open Graph */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={ogType} />
      <meta property="og:image" content={fullOgImage} />
      <meta property="og:site_name" content="ECommerce Platform" />
      {canonical && <meta property="og:url" content={canonical} />}
      
      {/* Twitter Card */}
      <meta name="twitter:card" content={twitterCard} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={fullOgImage} />
      <meta name="twitter:site" content={SEO_DEFAULTS.TWITTER_HANDLE} />
      
      {/* Favicon */}
      <link rel="icon" href="/favicon.ico" />
      <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
      <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
      <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
      
      {/* JSON-LD Structured Data */}
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      
      {/* Additional head elements */}
      {children}
    </Head>
  );
};
