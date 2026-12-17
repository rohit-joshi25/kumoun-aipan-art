import { useEffect } from 'react';
import { BRAND } from '../../data/brand';

function upsertMeta(selector, attrName, attrValue, content) {
  let tag = document.head.querySelector(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export default function Seo({ title, description, path = '/' }) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | ${BRAND.name}`
      : `${BRAND.name} — Traditional Handmade Kumaoni Aipan Artwork`;
    const metaDescription =
      description ||
      'Kumoun Aipan Art celebrates traditional Kumaoni Aipan art from Uttarakhand—handcrafted frames, devotional pieces, wall clocks, and personalised gifts.';
    const canonicalUrl =
      typeof window !== 'undefined' && window.location?.origin
        ? `${window.location.origin}${path}`
        : `${BRAND.siteUrl}${path}`;

    document.title = fullTitle;
    upsertMeta('meta[name="description"]', 'name', 'description', metaDescription);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', metaDescription);
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', metaDescription);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);
  }, [title, description, path]);

  return null;
}
