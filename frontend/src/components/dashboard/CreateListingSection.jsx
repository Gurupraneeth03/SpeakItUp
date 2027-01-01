import { useState } from 'react';
import {
  LISTING_CATEGORIES,
  validateListingForm,
} from '../../utils/listingValidation';

const INITIAL_FORM = {
  voiceLanguage: 'tenglish',
  transcriptNote: '',
  title: '',
  category: LISTING_CATEGORIES[0],
  price: '',
  quantity: '',
  deliveryArea: '',
};

const VOICE_LANGUAGES = [
  { value: 'tenglish', label: 'Tenglish (Telugu + English)' },
  { value: 'telugu', label: 'Telugu' },
  { value: 'english', label: 'English' },
];

export default function CreateListingSection({ onCreateListing, onViewListings }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [statusMessage, setStatusMessage] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (statusMessage) {
      setStatusMessage('');
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateListingForm(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatusMessage('');
      return;
    }

    const priceValue = Number(formData.price);
    const title = formData.title.trim();
    const quantity = formData.quantity.trim();
    const deliveryArea = formData.deliveryArea.trim();

    onCreateListing({
      id: `listing-${Date.now()}`,
      title,
      category: formData.category,
      price: priceValue,
      quantity,
      deliveryArea,
      voiceLanguage: formData.voiceLanguage,
      transcriptNote: formData.transcriptNote.trim(),
      status: 'Draft',
      teluguAd: `${title} (${quantity}) — ₹${priceValue}. ${deliveryArea} లో డెలివరీ అందుబాటులో ఉంది.`,
      englishAd: `${title} (${quantity}) — ₹${priceValue}. Delivery available in ${deliveryArea}.`,
    });

    setFormData(INITIAL_FORM);
    setStatusMessage(
      'Listing added to My Listings (local session preview). Backend persistence and AI ad generation will connect in upcoming steps.'
    );
  };

  return (
    <div className="space-y-6">
      {/* Voice Capture Preview Card */}
      <section className="card-muted" aria-labelledby="voice-capture-heading">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="badge badge-brand">Step 1 · Voice Input</span>
            <h2
              id="voice-capture-heading"
              className="mt-2 text-base font-semibold text-ink sm:text-lg"
            >
              Describe your product in Telugu or Tenglish
            </h2>
          </div>
          <span className="badge badge-warning">Mic Integration Next</span>
        </div>

        <p className="mt-1.5 text-sm text-ink-muted">
          Choose your spoken language below. Browser voice recording and
          speech-to-text transcription will be connected in an upcoming task;
          for now you can preview how listings are structured using the form
          below.
        </p>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end">
          <div className="sm:w-64">
            <label
              htmlFor="listing-voice-language"
              className="block text-xs font-semibold uppercase tracking-wider text-ink-subtle"
            >
              Spoken Language
            </label>
            <select
              id="listing-voice-language"
              name="voiceLanguage"
              value={formData.voiceLanguage}
              onChange={handleChange}
              className="input-field mt-1.5"
            >
              {VOICE_LANGUAGES.map((lang) => (
                <option key={lang.value} value={lang.value}>
                  {lang.label}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            disabled
            className="btn btn-secondary sm:shrink-0"
            title="Voice recording will be enabled in the next milestone"
          >
            Start Voice Recording (Coming Soon)
          </button>
        </div>
      </section>

      {/* Structured Product Details Form */}
      <section className="card" aria-labelledby="listing-details-heading">
        <span className="badge badge-whatsapp">Step 2 · Product Details</span>
        <h2
          id="listing-details-heading"
          className="mt-2 text-base font-semibold text-ink sm:text-lg"
        >
          Enter or review product facts
        </h2>
        <p className="mt-1 text-sm text-ink-muted">
          Only facts you provide are used — no prices or delivery terms are
          ever guessed.
        </p>

        <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="listing-title"
                className="block text-sm font-medium text-ink"
              >
                Product Name
              </label>
              <input
                id="listing-title"
                name="title"
                type="text"
                value={formData.title}
                onChange={handleChange}
                placeholder="Homemade Avakaya Pickle"
                aria-invalid={Boolean(errors.title)}
                aria-describedby={errors.title ? 'listing-title-error' : undefined}
                className={`input-field mt-1.5 ${
                  errors.title
                    ? 'border-danger-600 focus:border-danger-600 focus:outline-danger-50'
                    : ''
                }`}
              />
              {errors.title && (
                <p
                  id="listing-title-error"
                  role="alert"
                  className="mt-1.5 text-xs font-medium text-danger-600"
                >
                  {errors.title}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="listing-category"
                className="block text-sm font-medium text-ink"
              >
                Category
              </label>
              <select
                id="listing-category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                aria-invalid={Boolean(errors.category)}
                className="input-field mt-1.5"
              >
                {LISTING_CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="listing-price"
                className="block text-sm font-medium text-ink"
              >
                Price (₹)
              </label>
              <input
                id="listing-price"
                name="price"
                type="number"
                min="1"
                step="1"
                inputMode="numeric"
                value={formData.price}
                onChange={handleChange}
                placeholder="250"
                aria-invalid={Boolean(errors.price)}
                aria-describedby={errors.price ? 'listing-price-error' : undefined}
                className={`input-field mt-1.5 ${
                  errors.price
                    ? 'border-danger-600 focus:border-danger-600 focus:outline-danger-50'
                    : ''
                }`}
              />
              {errors.price && (
                <p
                  id="listing-price-error"
                  role="alert"
                  className="mt-1.5 text-xs font-medium text-danger-600"
                >
                  {errors.price}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="listing-quantity"
                className="block text-sm font-medium text-ink"
              >
                Pack Size / Quantity
              </label>
              <input
                id="listing-quantity"
                name="quantity"
                type="text"
                value={formData.quantity}
                onChange={handleChange}
                placeholder="500g jar"
                aria-invalid={Boolean(errors.quantity)}
                aria-describedby={
                  errors.quantity ? 'listing-quantity-error' : undefined
                }
                className={`input-field mt-1.5 ${
                  errors.quantity
                    ? 'border-danger-600 focus:border-danger-600 focus:outline-danger-50'
                    : ''
                }`}
              />
              {errors.quantity && (
                <p
                  id="listing-quantity-error"
                  role="alert"
                  className="mt-1.5 text-xs font-medium text-danger-600"
                >
                  {errors.quantity}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="listing-delivery"
              className="block text-sm font-medium text-ink"
            >
              Delivery Area / Pickup Details
            </label>
            <input
              id="listing-delivery"
              name="deliveryArea"
              type="text"
              value={formData.deliveryArea}
              onChange={handleChange}
              placeholder="Vijayawada same-day delivery"
              aria-invalid={Boolean(errors.deliveryArea)}
              aria-describedby={
                errors.deliveryArea ? 'listing-delivery-error' : undefined
              }
              className={`input-field mt-1.5 ${
                errors.deliveryArea
                  ? 'border-danger-600 focus:border-danger-600 focus:outline-danger-50'
                  : ''
              }`}
            />
            {errors.deliveryArea && (
              <p
                id="listing-delivery-error"
                role="alert"
                className="mt-1.5 text-xs font-medium text-danger-600"
              >
                {errors.deliveryArea}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="listing-transcript-note"
              className="block text-sm font-medium text-ink"
            >
              Voice Note / Extra Details (Optional)
            </label>
            <textarea
              id="listing-transcript-note"
              name="transcriptNote"
              rows={3}
              value={formData.transcriptNote}
              onChange={handleChange}
              placeholder="e.g. Made with cold-pressed groundnut oil, no preservatives."
              className="input-field mt-1.5 min-h-24 resize-y"
            />
          </div>

          {statusMessage && (
            <div
              role="status"
              className="flex flex-col gap-2 rounded-button border border-whatsapp-100 bg-whatsapp-50 px-3.5 py-3 text-xs text-whatsapp-700 sm:flex-row sm:items-center sm:justify-between sm:text-sm"
            >
              <span>{statusMessage}</span>
              <button
                type="button"
                onClick={onViewListings}
                className="self-start font-semibold underline underline-offset-4 hover:text-whatsapp-700 sm:shrink-0"
              >
                View My Listings
              </button>
            </div>
          )}

          <button type="submit" className="btn btn-primary w-full sm:w-auto">
            Save Draft Listing
          </button>
        </form>
      </section>
    </div>
  );
}
