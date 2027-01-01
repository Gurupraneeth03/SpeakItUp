import { useState } from 'react';
import {
  AD_LANGUAGE_OPTIONS,
  validateProfileForm,
} from '../../utils/listingValidation';

export default function ProfileSection({ profile, onUpdateProfile }) {
  const [formData, setFormData] = useState(profile);
  const [errors, setErrors] = useState({});
  const [savedNotice, setSavedNotice] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (savedNotice) {
      setSavedNotice('');
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateProfileForm(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSavedNotice('');
      return;
    }

    onUpdateProfile({
      ...formData,
      fullName: formData.fullName.trim(),
      businessName: formData.businessName.trim(),
      phone: formData.phone.trim(),
      city: formData.city.trim(),
    });
    setSavedNotice(
      'Seller profile updated for this session. Cloud Firestore persistence will be connected once the backend is set up.'
    );
  };

  return (
    <section className="card" aria-labelledby="profile-heading">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="badge badge-brand">Seller Profile</span>
          <h2 id="profile-heading" className="mt-2 text-lg font-semibold text-ink">
            Business &amp; WhatsApp Preferences
          </h2>
        </div>
      </div>

      <p className="mt-1 text-sm text-ink-muted">
        Keep your business name, WhatsApp contact number, and default ad
        language up to date.
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="profile-full-name"
              className="block text-sm font-medium text-ink"
            >
              Seller Name
            </label>
            <input
              id="profile-full-name"
              name="fullName"
              type="text"
              value={formData.fullName}
              onChange={handleChange}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={
                errors.fullName ? 'profile-full-name-error' : undefined
              }
              className={`input-field mt-1.5 ${
                errors.fullName
                  ? 'border-danger-600 focus:border-danger-600 focus:outline-danger-50'
                  : ''
              }`}
            />
            {errors.fullName && (
              <p
                id="profile-full-name-error"
                role="alert"
                className="mt-1.5 text-xs font-medium text-danger-600"
              >
                {errors.fullName}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="profile-business-name"
              className="block text-sm font-medium text-ink"
            >
              Business / Shop Name
            </label>
            <input
              id="profile-business-name"
              name="businessName"
              type="text"
              value={formData.businessName}
              onChange={handleChange}
              aria-invalid={Boolean(errors.businessName)}
              aria-describedby={
                errors.businessName ? 'profile-business-name-error' : undefined
              }
              className={`input-field mt-1.5 ${
                errors.businessName
                  ? 'border-danger-600 focus:border-danger-600 focus:outline-danger-50'
                  : ''
              }`}
            />
            {errors.businessName && (
              <p
                id="profile-business-name-error"
                role="alert"
                className="mt-1.5 text-xs font-medium text-danger-600"
              >
                {errors.businessName}
              </p>
            )}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="profile-phone"
              className="block text-sm font-medium text-ink"
            >
              WhatsApp Mobile Number
            </label>
            <input
              id="profile-phone"
              name="phone"
              type="tel"
              inputMode="numeric"
              value={formData.phone}
              onChange={handleChange}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={
                errors.phone ? 'profile-phone-error' : undefined
              }
              className={`input-field mt-1.5 ${
                errors.phone
                  ? 'border-danger-600 focus:border-danger-600 focus:outline-danger-50'
                  : ''
              }`}
            />
            {errors.phone && (
              <p
                id="profile-phone-error"
                role="alert"
                className="mt-1.5 text-xs font-medium text-danger-600"
              >
                {errors.phone}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="profile-city"
              className="block text-sm font-medium text-ink"
            >
              City / Delivery Area
            </label>
            <input
              id="profile-city"
              name="city"
              type="text"
              value={formData.city}
              onChange={handleChange}
              aria-invalid={Boolean(errors.city)}
              aria-describedby={errors.city ? 'profile-city-error' : undefined}
              className={`input-field mt-1.5 ${
                errors.city
                  ? 'border-danger-600 focus:border-danger-600 focus:outline-danger-50'
                  : ''
              }`}
            />
            {errors.city && (
              <p
                id="profile-city-error"
                role="alert"
                className="mt-1.5 text-xs font-medium text-danger-600"
              >
                {errors.city}
              </p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="profile-language"
            className="block text-sm font-medium text-ink"
          >
            Preferred Ad Language
          </label>
          <select
            id="profile-language"
            name="preferredLanguage"
            value={formData.preferredLanguage}
            onChange={handleChange}
            className="input-field mt-1.5 sm:max-w-xs"
          >
            {AD_LANGUAGE_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {savedNotice && (
          <div
            role="status"
            className="rounded-button border border-whatsapp-100 bg-whatsapp-50 px-3.5 py-3 text-xs leading-relaxed text-whatsapp-700 sm:text-sm"
          >
            {savedNotice}
          </div>
        )}

        <button type="submit" className="btn btn-primary w-full sm:w-auto">
          Save Profile Changes
        </button>
      </form>
    </section>
  );
}
