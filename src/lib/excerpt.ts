/** Short previews keep the original wording and mark omitted text explicitly. */
export function excerpt(text: string, limit: number): string {
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (normalized.length <= limit) return normalized;
  const prefix = normalized.slice(0, limit);
  const lastSpace = prefix.lastIndexOf(' ');
  return `${(lastSpace > 0 ? prefix.slice(0, lastSpace) : prefix).trimEnd()}…`;
}
