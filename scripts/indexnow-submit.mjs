#!/usr/bin/env node
import { SITE_URL, canonicalPath } from '../src/lib/url.ts';
const key = '2cde870b3d8e51281ed6a8d1146efaa6';
const keyLocation = `${SITE_URL}/${key}.txt`;
const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const inputs = args.filter(arg => arg !== '--dry-run');
if (!inputs.length) throw new Error('Usage: npm run indexnow -- [--dry-run] <changed-path-or-url> [...]');
const urlList = [...new Set(inputs.map(input => {
  const url = new URL(input, SITE_URL);
  if (url.origin !== SITE_URL || url.username || url.password || url.search || url.hash || /^\/(admin(?:\/|$)|reader-circle\/welcome)/.test(url.pathname)) {
    throw new Error('Submit only public, canonical authorgaurav.com URLs without queries or fragments.');
  }
  url.pathname = canonicalPath(url.pathname);
  return url.href;
}))];
if (urlList.length > 10000) throw new Error('IndexNow accepts at most 10,000 URLs per request.');
const body = {host:new URL(SITE_URL).hostname,key,keyLocation,urlList};
if (dryRun) {
  console.log(JSON.stringify({dryRun:true,urlList},null,2));
} else {
  const verification = await fetch(keyLocation);
  if (!verification.ok || (await verification.text()).trim() !== key) throw new Error('The deployed IndexNow key file could not be verified. No URLs submitted.');
  const response = await fetch('https://api.indexnow.org/indexnow', {method:'POST',headers:{'Content-Type':'application/json; charset=utf-8'},body:JSON.stringify(body)});
  if (![200,202].includes(response.status)) throw new Error(`IndexNow returned HTTP ${response.status}.`);
  console.log(`IndexNow accepted ${urlList.length} changed URLs (HTTP ${response.status}). This confirms receipt, not indexing.`);
}
