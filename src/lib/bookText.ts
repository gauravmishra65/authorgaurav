// Correct the known malformed quotation at the data boundary so every
// consumer (including SEO) agrees while the reviewed database patch awaits release.
export const ZERO_ACCOUNT_HINDI_QUOTE = '“सच धीमी घड़ी पर चलता है। झूठ तेज़ रफ़्तार पर।”';
export function normalizeBookText(text: string): string {
  return text.replace(/[\\"“]*सच धीमी घड़ी पर चलता है। झूठ तेज़ रफ़्तार पर।[\\"”)]+/g, ZERO_ACCOUNT_HINDI_QUOTE);
}
