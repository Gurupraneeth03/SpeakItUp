import { useState } from 'react';

const STATUS_FILTERS = ['All', 'Ready', 'Draft'];

export default function MyListingsSection({
  listings,
  onDeleteListing,
  onCreateNew,
}) {
  const [filter, setFilter] = useState('All');
  const [copiedId, setCopiedId] = useState('');

  const filteredListings =
    filter === 'All'
      ? listings
      : listings.filter((item) => item.status === filter);

  const handleCopyAd = async (listing) => {
    const combinedText = `${listing.teluguAd}\n\n${listing.englishAd}`;
    try {
      await navigator.clipboard.writeText(combinedText);
      setCopiedId(listing.id);
      setTimeout(() => {
        setCopiedId((current) => (current === listing.id ? '' : current));
      }, 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts; ignore silently.
    }
  };

  return (
    <div className="space-y-4">
      {/* Header & Filter Bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-ink">
            My Product Listings ({filteredListings.length})
          </h2>
          <p className="text-sm text-ink-muted">
            Review your bilingual WhatsApp ad drafts and copy them when ready.
          </p>
        </div>

        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter listings by status"
        >
          {STATUS_FILTERS.map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setFilter(status)}
              aria-pressed={filter === status}
              className={`btn px-3 py-1.5 text-xs ${
                filter === status ? 'btn-primary' : 'btn-secondary'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Empty State */}
      {filteredListings.length === 0 ? (
        <div className="card text-center">
          <p className="text-sm font-medium text-ink">
            No {filter !== 'All' ? filter.toLowerCase() : ''} listings yet.
          </p>
          <p className="mt-1 text-sm text-ink-muted">
            Create a new product listing to preview your bilingual WhatsApp ad.
          </p>
          <button
            type="button"
            onClick={onCreateNew}
            className="btn btn-primary mt-4"
          >
            Create New Listing
          </button>
        </div>
      ) : (
        <ul className="grid gap-4">
          {filteredListings.map((listing) => (
            <li key={listing.id} className="card space-y-3">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="badge badge-brand">{listing.category}</span>
                    <span
                      className={`badge ${
                        listing.status === 'Ready'
                          ? 'badge-whatsapp'
                          : 'badge-warning'
                      }`}
                    >
                      {listing.status}
                    </span>
                  </div>
                  <h3 className="mt-2 text-base font-semibold text-ink">
                    {listing.title}
                  </h3>
                  <p className="mt-0.5 text-sm text-ink-muted">
                    ₹{listing.price} · {listing.quantity} · {listing.deliveryArea}
                  </p>
                </div>
              </div>

              <div className="card-muted space-y-2 text-sm">
                <p className="telugu-text font-medium text-ink">
                  {listing.teluguAd}
                </p>
                <p className="border-t border-border pt-2 text-ink-muted">
                  {listing.englishAd}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => handleCopyAd(listing)}
                  className="btn btn-whatsapp"
                >
                  {copiedId === listing.id ? 'Copied Ad Text' : 'Copy WhatsApp Ad'}
                </button>
                <button
                  type="button"
                  onClick={() => onDeleteListing(listing.id)}
                  className="btn btn-secondary text-danger-600 hover:bg-danger-50"
                >
                  Remove
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
