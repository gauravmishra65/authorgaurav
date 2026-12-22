import { describe, it, expect } from 'vitest';
import { campaignFromSearch, currentCampaign, referrerOrigin } from './campaign';

describe('campaign attribution', () => {
  it('retains campaign labels and rejects personal data and click identifiers', () => {
    expect(campaignFromSearch('?utm_source=google&utm_medium=cpc&utm_campaign=shadow-code-en&utm_content=edition-link&gclid=private&email=person@example.com')).toEqual({utm_source:'google',utm_medium:'cpc',utm_campaign:'shadow-code-en',utm_content:'edition-link'});
    expect(campaignFromSearch('?utm_campaign=person%40example.com&utm_source=https://private.example&token=secret')).toEqual({});
  });
  it('ignores malformed storage and limits stored properties', () => {
    sessionStorage.setItem('author-campaign','invalid json');
    expect(currentCampaign()).toEqual({});
    sessionStorage.setItem('author-campaign',JSON.stringify({utm_source:'bing',email:'person@example.com',gclid:'private'}));
    expect(currentCampaign()).toEqual({utm_source:'bing'});
    sessionStorage.clear();
  });
  it('keeps only the referring origin, never private paths, queries or fragments', () => {
    expect(referrerOrigin('https://example.com/person/private?email=person@example.com#token')).toBe('https://example.com');
    expect(referrerOrigin('')).toBeNull();
    expect(referrerOrigin('javascript:alert(1)')).toBeNull();
  });
});
