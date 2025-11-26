import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? 'https://dapscnect-backend-staging-b243.up.railway.app/api/v1';

const UTC_FORMATTER = new Intl.DateTimeFormat('en-US', {
  dateStyle: 'medium',
  timeStyle: 'short',
  timeZone: 'UTC'
});

export function formatUtcDate(dateString: string) {
  return UTC_FORMATTER.format(new Date(dateString));
}

export function maskEmail(email: string) {
  const [user, domain] = email.split('@');
  if (!domain) return email;
  const maskedUser = `${user.slice(0, 2)}***${user.slice(-1)}`;
  return `${maskedUser}@${domain}`;
}
