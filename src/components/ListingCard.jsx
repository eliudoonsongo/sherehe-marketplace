import { Star, Clock } from 'lucide-react';

export default function ListingCard({ listing, onBook }) {
  const [c1, c2] = listing.gradient;

  return (
    <button
      onClick={() => onBook(listing)}
      className="group text-left bg-white border border-border rounded-2xl overflow-hidden hover:shadow-lg hover:shadow-ink/5 transition-shadow"
    >
      <div
        className="h-40 relative"
        style={{ background: `linear-gradient(135deg, ${c1}, ${c2})` }}
      >
        <span className="absolute top-3 left-3 text-xs font-medium bg-white/90 text-ink px-2.5 py-1 rounded-full">
          {listing.category}
        </span>
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-lg leading-snug text-ink group-hover:text-terracotta transition-colors">
            {listing.title}
          </h3>
        </div>
        <p className="text-sm text-ink-dim mt-0.5">{listing.host} · {listing.location}</p>

        <div className="flex items-center gap-3 mt-3 text-sm text-ink-dim">
          <span className="flex items-center gap-1">
            <Star className="w-3.5 h-3.5 fill-terracotta text-terracotta" />
            <span className="text-ink font-medium">{listing.rating}</span>
            ({listing.reviews})
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {listing.duration}
          </span>
        </div>

        <div className="mt-3 pt-3 border-t border-border flex items-baseline gap-1">
          <span className="font-display text-lg text-ink">KES {listing.price.toLocaleString()}</span>
          <span className="text-xs text-ink-dim">/ {listing.unit}</span>
        </div>
      </div>
    </button>
  );
}
