const PREFIX = "checked-instructions:";
const MAX_AGE = 24 * 60 * 60 * 1000;

export type RecipeProgress = { checked: Set<string>; servings?: number };

type Entry = { savedAt: number; checked: string[]; servings?: number };

const isExpired = (entry: Entry) => Date.now() - entry.savedAt > MAX_AGE;

const isValidServings = (servings: unknown): servings is number =>
  typeof servings === "number" && servings >= 1;

function read(key: string): Entry | undefined {
  const raw = localStorage.getItem(key);
  if (!raw) return undefined;
  try {
    const entry = JSON.parse(raw) as Entry;
    if (typeof entry.savedAt === "number" && Array.isArray(entry.checked)) {
      return entry;
    }
  } catch {
    // fall through
  }
  return undefined;
}

function removeExpired() {
  for (let i = localStorage.length - 1; i >= 0; i--) {
    const key = localStorage.key(i);
    if (!key?.startsWith(PREFIX)) {
      continue;
    }
    const entry = read(key);
    if (!entry || isExpired(entry)) {
      localStorage.removeItem(key);
    }
  }
}

export function loadProgress(slug: string): RecipeProgress {
  try {
    removeExpired();
    const entry = read(PREFIX + slug);
    return {
      checked: new Set(entry?.checked ?? []),
      servings: isValidServings(entry?.servings) ? entry.servings : undefined,
    };
  } catch {
    return { checked: new Set() };
  }
}

export function saveProgress(slug: string, { checked, servings }: RecipeProgress) {
  try {
    const key = PREFIX + slug;
    if (checked.size === 0 && servings === undefined) {
      localStorage.removeItem(key);
    } else {
      const entry: Entry = { savedAt: Date.now(), checked: [...checked], servings };
      localStorage.setItem(key, JSON.stringify(entry));
    }
  } catch {
    // storage unavailable
  }
}
