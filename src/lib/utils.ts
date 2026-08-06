import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatWhatsAppUrl(phone: string, message: string): string {
  return `https://wa.me/${phone}?text=${message}`;
}

export function formatPhoneUrl(phone: string): string {
  return `tel:${phone}`;
}
