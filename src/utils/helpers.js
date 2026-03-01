import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge Tailwind classes safely.
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

/**
 * Calculate WPM using the standard formula: (correct characters / 5) / (minutes)
 */
export function calculateWPM(correctChars, timeElapsedSecs) {
  if (timeElapsedSecs === 0) return 0;
  const minutes = timeElapsedSecs / 60;
  return Math.round(correctChars / 5 / minutes);
}

/**
 * Calculate Characters Per Minute (CPM)
 */
export function calculateCPM(correctChars, timeElapsedSecs) {
  if (timeElapsedSecs === 0) return 0;
  const minutes = timeElapsedSecs / 60;
  return Math.round(correctChars / minutes);
}

/**
 * Calculate Accuracy percentage
 */
export function calculateAccuracy(correctChars, totalTyped) {
  if (totalTyped === 0) return 100;
  return Math.round((correctChars / totalTyped) * 100);
}

/**
 * Format milliseconds or seconds to mm:ss format
 */
export function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}
