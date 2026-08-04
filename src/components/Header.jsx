import { Search, MapPin, Menu } from 'lucide-react';

export default function Header({ query, onQueryChange }) {
  return (
    <header className="sticky top-0 z-30 bg-cream/95 backdrop-blur border-b border-border">
      <div className="max-w-6xl mx-auto px-4 md:px-8 h-20 flex items-center gap-4">
        <span className="font-display text-2xl text-ink shrink-0" style={{ fontWeight: 600 }}>
          Sherehe
        </span>

        <div className="hidden md:flex flex-1 max-w-md items-center gap-2 bg-white border border-border rounded-full px-4 py-2.5">
          <Search className="w-4 h-4 text-ink-dim shrink-0" />
          <input
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search experiences, services..."
            className="flex-1 bg-transparent outline-none text-sm placeholder:text-ink-dim/70"
          />
        </div>

        <div className="hidden sm:flex items-center gap-1.5 text-sm text-ink-dim ml-auto">
          <MapPin className="w-4 h-4" />
          Nairobi
        </div>

        <button className="p-2 rounded-full border border-border md:hidden ml-auto" aria-label="Menu">
          <Menu className="w-4 h-4" />
        </button>
      </div>

      <div className="md:hidden px-4 pb-3">
        <div className="flex items-center gap-2 bg-white border border-border rounded-full px-4 py-2.5">
          <Search className="w-4 h-4 text-ink-dim shrink-0" />
          <input
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search experiences, services..."
            className="flex-1 bg-transparent outline-none text-sm placeholder:text-ink-dim/70"
          />
        </div>
      </div>
    </header>
  );
}
