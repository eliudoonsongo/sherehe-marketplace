import { useState, useEffect } from 'react';
import { X, Check, Star, MapPin } from 'lucide-react';

export default function BookingDrawer({ listing, onClose }) {
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    setSelectedSlot(null);
    setConfirmed(false);
  }, [listing]);

  if (!listing) return null;
  const [c1, c2] = listing.gradient;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-ink/40" onClick={onClose} />

      <div className="relative w-full max-w-md h-full bg-cream shadow-2xl flex flex-col animate-[slideIn_0.25s_ease-out]">
        <style>{`
          @keyframes slideIn {
            from { transform: translateX(100%); }
            to { transform: translateX(0); }
          }
        `}</style>

        <div
          className="h-36 shrink-0 relative"
          style={{ background: `linear-gradient(135deg, ${c1}, ${c2})` }}
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/90 hover:bg-white transition-colors"
            aria-label="Close"
          >
            <X className="w-4 h-4 text-ink" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {confirmed ? (
            <div className="flex flex-col items-center text-center pt-10">
              <div className="w-14 h-14 rounded-full bg-forest-dim flex items-center justify-center mb-4">
                <Check className="w-6 h-6 text-forest" strokeWidth={2.5} />
              </div>
              <h2 className="font-display text-xl text-ink mb-1">Booking requested</h2>
              <p className="text-sm text-ink-dim max-w-xs">
                {listing.host} will confirm your spot for {listing.title} at{' '}
                <span className="text-ink font-medium">{selectedSlot}</span>. You'll get a
                notification once it's confirmed.
              </p>
              <button
                onClick={onClose}
                className="mt-6 px-5 py-2.5 rounded-full bg-ink text-cream text-sm font-medium hover:opacity-90 transition-opacity"
              >
                Done
              </button>
            </div>
          ) : (
            <>
              <h2 className="font-display text-2xl text-ink leading-snug">{listing.title}</h2>
              <p className="text-sm text-ink-dim mt-1">{listing.host}</p>

              <div className="flex items-center gap-4 mt-3 text-sm text-ink-dim">
                <span className="flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-terracotta text-terracotta" />
                  <span className="text-ink font-medium">{listing.rating}</span> ({listing.reviews})
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  {listing.location}
                </span>
              </div>

              <div className="mt-6">
                <h3 className="text-sm font-medium text-ink mb-3">Choose a time</h3>
                <div className="grid grid-cols-2 gap-2">
                  {listing.slots.map((slot) => (
                    <button
                      key={slot}
                      onClick={() => setSelectedSlot(slot)}
                      className={`px-3 py-2.5 rounded-xl text-sm border transition-colors text-left
                        ${selectedSlot === slot
                          ? 'bg-terracotta text-white border-terracotta'
                          : 'bg-white border-border text-ink hover:border-terracotta/50'}`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6 rounded-xl bg-terracotta-dim/40 border border-terracotta-dim px-4 py-3 text-xs text-ink-dim">
                You'll pay a small viewing/booking fee now to hold this slot. The host is only
                paid out once you confirm you attended.
              </div>
            </>
          )}
        </div>

        {!confirmed && (
          <div className="shrink-0 border-t border-border px-6 py-4 bg-cream">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-ink-dim">Total due now</span>
              <span className="font-display text-xl text-ink">
                KES {listing.price.toLocaleString()}
              </span>
            </div>
            <button
              disabled={!selectedSlot}
              onClick={() => setConfirmed(true)}
              className="w-full py-3 rounded-full text-sm font-medium transition-colors
                disabled:bg-border disabled:text-ink-dim disabled:cursor-not-allowed
                bg-terracotta text-white hover:opacity-90"
            >
              {selectedSlot ? `Confirm for ${selectedSlot}` : 'Select a time'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
