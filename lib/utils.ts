













export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ');
}

export function getAbsoluteUrl(path = '') {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://hexing.example.com';
  return `${baseUrl}${path}`;
}