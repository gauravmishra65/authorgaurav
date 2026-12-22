import { Download } from 'lucide-react';
import { trackEvent } from '../lib/analytics';

export default function MediaTextDownload({ text, filename, label }: { text: string; filename: string; label: string }) {
  return <a
    href={`data:text/plain;charset=utf-8,${encodeURIComponent(text)}`}
    download={filename}
    onClick={() => trackEvent('media_kit_download', { asset: filename })}
    className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm text-gold-text underline underline-offset-4"
  ><Download size={16} aria-hidden="true" />{label}</a>;
}
