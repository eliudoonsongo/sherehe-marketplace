export default function CategoryFilter({ categories, active, onSelect }) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1 -mx-4 px-4 md:mx-0 md:px-0 scrollbar-none">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onSelect(cat)}
          className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium border transition-colors
            ${active === cat
              ? 'bg-ink text-cream border-ink'
              : 'bg-white text-ink-dim border-border hover:border-ink/30'}`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
