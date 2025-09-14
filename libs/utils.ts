import clsx, { ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...args: ClassValue[]) {
  return twMerge(clsx(args));
}

export function convertFirstLetterToUpperCase(data: string) {
  return data.charAt(0).toUpperCase() + data.slice(1);
}

export function simulateLoading(second: number) {
  return new Promise((resolve) =>
    setTimeout(() => {
      resolve(null);
    }, second * 1000)
  );
}
