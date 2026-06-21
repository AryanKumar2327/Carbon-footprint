// ===========================
// YATRASAHAYAK — UTILITY FUNCTIONS
// ===========================

import { Currency } from '@/types';

const USD_RATE = 0.012; // 1 INR = 0.012 USD

export function formatCurrency(amountINR: number, currency: Currency): string {
  if (currency === 'USD') {
    const usd = amountINR * USD_RATE;
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(usd);
  }
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amountINR);
}

export function inrToUsd(inr: number): number {
  return Math.round(inr * USD_RATE);
}

export function usdToInr(usd: number): number {
  return Math.round(usd / USD_RATE);
}

export function getAmountInCurrency(inr: number, currency: Currency): number {
  return currency === 'USD' ? inrToUsd(inr) : inr;
}

export function formatNumber(n: number): string {
  return new Intl.NumberFormat('en-IN').format(n);
}

export function budgetPercent(used: number, total: number): number {
  if (total <= 0) return 0;
  return Math.min(100, Math.round((used / total) * 100));
}

export function getBudgetStatus(used: number, total: number): 'safe' | 'warning' | 'danger' {
  const pct = budgetPercent(used, total);
  if (pct < 80) return 'safe';
  if (pct < 100) return 'warning';
  return 'danger';
}

export function ratingToStars(rating: number): string {
  return '★'.repeat(Math.floor(rating)) + (rating % 1 >= 0.5 ? '½' : '') + '☆'.repeat(5 - Math.ceil(rating));
}

export function generateTripId(): string {
  return `trip_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

export function getCurrentMonth(): string {
  const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  return months[new Date().getMonth()];
}

export function hoursToReadable(hours: number): string {
  if (hours < 1) return `${Math.round(hours * 60)} min`;
  const h = Math.floor(hours);
  const m = Math.round((hours - h) * 60);
  if (m === 0) return `${h}h`;
  return `${h}h ${m}m`;
}

export const MONTHS = [
  'January','February','March','April','May','June',
  'July','August','September','October','November','December'
];

export const MONTH_SHORT = [
  'Jan','Feb','Mar','Apr','May','Jun',
  'Jul','Aug','Sep','Oct','Nov','Dec'
];
