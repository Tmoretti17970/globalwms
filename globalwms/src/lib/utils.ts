/**
 * Utility functions for GlobalWMS
 */

export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(" ");
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(date);
}

export function generateId(): string {
  return crypto.randomUUID();
}

export function formatLocation(location: {
  zone: string;
  aisle: string;
  rack: string;
  shelf: string;
  bin: string;
}): string {
  return `${location.zone}-${location.aisle}-${location.rack}-${location.shelf}-${location.bin}`;
}
