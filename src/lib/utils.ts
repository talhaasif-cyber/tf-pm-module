import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatSAR(amount: number): string {
  return `SAR ${amount.toLocaleString()}`;
}

export function formatCAD(amount: number): string {
  return `CAD $${amount.toLocaleString()}`;
}
