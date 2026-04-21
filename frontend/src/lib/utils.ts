export function getStrapiURL() {
  return process.env.NEXT_PUBLIC_STRAPI_URL ?? "http://localhost:1337";
}

export function getStrapiMediaURL(url: string | null) {
  if (url == null) return null;
  const absoluteUrl = url.startsWith("/") ? url : `/${url}`;
  return `${getStrapiURL()}${absoluteUrl}`;
}
