export function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(" ");
}

// Fisher–Yates shuffle on a copy, so the caller's array is left untouched.
export function shuffle<T>(array: T[]): T[] {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

// localStorage helpers
export const getLocalStorage = (key: string, defaultValue = null) =>
  JSON.parse(localStorage.getItem(key) || JSON.stringify(defaultValue));
export const setLocalStorage = (key: string, value: any) =>
  localStorage.setItem(key, JSON.stringify(value));
