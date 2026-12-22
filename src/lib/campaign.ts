const campaignKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'] as const;
export type Campaign = Partial<Record<typeof campaignKeys[number], string>>;
const storageKey = 'author-campaign';

/** Campaign labels only: no click IDs, email addresses or full landing URLs. */
export function campaignFromSearch(search: string): Campaign {
  const params = new URLSearchParams(search);
  return Object.fromEntries(campaignKeys.flatMap(key => {
    const value = params.get(key);
    return value && /^[a-z0-9][a-z0-9_-]{0,79}$/i.test(value) ? [[key, value]] : [];
  }));
}

export function currentCampaign(): Campaign {
  if (typeof window === 'undefined') return {};
  const current = campaignFromSearch(window.location.search);
  try {
    if (Object.keys(current).length) {
      sessionStorage.setItem(storageKey, JSON.stringify(current));
      return current;
    }
    const stored: unknown = JSON.parse(sessionStorage.getItem(storageKey) ?? '{}');
    if (!stored || typeof stored !== 'object' || Array.isArray(stored)) return {};
    return campaignFromSearch(new URLSearchParams(Object.entries(stored).filter((entry): entry is [string, string] => typeof entry[1] === 'string')).toString());
  } catch { return current; }
}

export function referrerOrigin(referrer: string): string | null {
  try {
    const url = new URL(referrer);
    return ['http:', 'https:'].includes(url.protocol) ? url.origin : null;
  } catch { return null; }
}
