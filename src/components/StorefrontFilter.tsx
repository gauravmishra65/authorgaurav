import type { PurchaseMarket } from '../lib/purchaseLinks';

export default function StorefrontFilter({ value, onChange }: { value: PurchaseMarket; onChange: (value: PurchaseMarket) => void }) {
  return <div role="group" aria-label="Shop by storefront" className="flex flex-wrap gap-2 mb-3">
    {(['All', 'India', 'Singapore'] as const).map(market => <button key={market} type="button" aria-pressed={value === market} onClick={() => onChange(market)} className={`min-h-11 rounded-sm border px-3 py-2 text-sm transition-colors ${value === market ? 'bg-ink text-gold-lt border-gold' : 'border-current/40'}`}>{market === 'All' ? 'All retailers' : market}</button>)}
  </div>;
}
