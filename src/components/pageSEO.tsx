import { Helmet } from 'react-helmet-async';
import { FC } from 'react';

interface SEOProps {
  title: string;
  description: string;
  keywords: string;
  ogImage?: string;
  canonicalPath: string;          // e.g. "/digital-marketing-course-in-madurai"
}

export const PageSEO: FC<SEOProps> = ({
  title,
  description,
  keywords,
  ogImage = '/inymart.png',
  canonicalPath,
}) => {
  const baseUrl = 'https://www.inymartacademy.com';
  const url = `${baseUrl}${canonicalPath}`;

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <link rel="canonical" href={url} />

      {/* Open Graph */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={`${baseUrl}${ogImage}`} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content="website" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={`${baseUrl}${ogImage}`} />
    </Helmet>
  );
};