import { useState, useMemo } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CategoryFilter from './components/CategoryFilter';
import ListingCard from './components/ListingCard';
import BookingDrawer from './components/BookingDrawer';
import { categories, listings } from './data/listings';

export default function App() {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeListing, setActiveListing] = useState(null);

  const filtered = useMemo(() => {
    return listings.filter((l) => {
      const matchesCategory = activeCategory === 'All' || l.category === activeCategory;
      const matchesQuery =
        query.trim() === '' ||
        l.title.toLowerCase().includes(query.toLowerCase()) ||
        l.host.toLowerCase().includes(query.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [query, activeCategory]);

  return (
    <div className="min-h-screen bg-cream text-ink">
      <Header query={query} onQueryChange={setQuery} />
      <Hero />

      <main className="max-w-6xl mx-auto px-4 md:px-8 pb-16">
        <CategoryFilter
          categories={categories}
          active={activeCategory}
          onSelect={setActiveCategory}
        />

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((listing) => (
            <ListingCard key={listing.id} listing={listing} onBook={setActiveListing} />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-ink-dim py-16">
            No listings match "{query}" in {activeCategory}.
          </p>
        )}
      </main>

      <BookingDrawer listing={activeListing} onClose={() => setActiveListing(null)} />
    </div>
  );
}
