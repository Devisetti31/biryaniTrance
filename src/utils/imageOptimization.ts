import type { ResponsiveImageAsset } from '../assets/images';

export type ImageSourceInput = string | ResponsiveImageAsset | null | undefined;

export interface ResolvedImageProps {
  src: string;
  srcSet?: string;
  avifSrcSet?: string;
  webpSrcSet?: string;
  width?: number;
  height?: number;
}

const RESPONSIVE_CDN_WIDTHS = [400, 640, 800, 1200] as const;

function buildPexelsUrl(baseUrl: URL, width: number, format?: 'webp' | 'avif'): string {
  const url = new URL(baseUrl.origin + baseUrl.pathname);
  url.searchParams.set('auto', 'compress');
  url.searchParams.set('cs', 'tinysrgb');
  url.searchParams.set('w', String(width));
  if (format) {
    url.searchParams.set('fm', format);
  }
  return url.toString();
}

function buildUnsplashUrl(baseUrl: URL, width: number, format?: 'webp' | 'avif'): string {
  const url = new URL(baseUrl.toString());
  url.searchParams.set('w', String(width));
  url.searchParams.set('fit', url.searchParams.get('fit') || 'crop');
  url.searchParams.set('q', url.searchParams.get('q') || '75');
  if (format) {
    url.searchParams.delete('auto');
    url.searchParams.set('fm', format);
  } else {
    url.searchParams.set('auto', 'format');
  }
  return url.toString();
}

/**
 * Resolves a local ResponsiveImageAsset or external CDN image URL into
 * responsive multi-format srcSet attributes and intrinsic dimensions.
 */
export function resolveOptimizedImage(
  source: ImageSourceInput,
  fallbackWidth?: number,
  fallbackHeight?: number
): ResolvedImageProps | null {
  if (!source) return null;

  if (typeof source === 'object') {
    return {
      src: source.src,
      avifSrcSet: source.avifSrcSet,
      webpSrcSet: source.webpSrcSet,
      width: fallbackWidth ?? source.width,
      height: fallbackHeight ?? source.height,
    };
  }

  const trimmed = source.trim();
  if (!trimmed) return null;

  try {
    if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
      const parsed = new URL(trimmed);

      if (parsed.hostname === 'images.pexels.com') {
        return {
          src: buildPexelsUrl(parsed, 800),
          srcSet: RESPONSIVE_CDN_WIDTHS.map(
            (w) => `${buildPexelsUrl(parsed, w)} ${w}w`
          ).join(', '),
          avifSrcSet: RESPONSIVE_CDN_WIDTHS.map(
            (w) => `${buildPexelsUrl(parsed, w, 'avif')} ${w}w`
          ).join(', '),
          webpSrcSet: RESPONSIVE_CDN_WIDTHS.map(
            (w) => `${buildPexelsUrl(parsed, w, 'webp')} ${w}w`
          ).join(', '),
          width: fallbackWidth,
          height: fallbackHeight,
        };
      }

      if (parsed.hostname === 'images.unsplash.com') {
        return {
          src: buildUnsplashUrl(parsed, 800),
          srcSet: RESPONSIVE_CDN_WIDTHS.map(
            (w) => `${buildUnsplashUrl(parsed, w)} ${w}w`
          ).join(', '),
          avifSrcSet: RESPONSIVE_CDN_WIDTHS.map(
            (w) => `${buildUnsplashUrl(parsed, w, 'avif')} ${w}w`
          ).join(', '),
          webpSrcSet: RESPONSIVE_CDN_WIDTHS.map(
            (w) => `${buildUnsplashUrl(parsed, w, 'webp')} ${w}w`
          ).join(', '),
          width: fallbackWidth,
          height: fallbackHeight,
        };
      }
    }
  } catch {
    // Fall back to returning the raw string if URL parsing fails
  }

  return {
    src: trimmed,
    width: fallbackWidth,
    height: fallbackHeight,
  };
}
