import { useState } from 'react';
import AuthLayout from '../components/AuthLayout';
import PasswordField from '../components/PasswordField';
import { validateRegisterForm } from '../utils/authValidation';

const INITIAL_FORM = {
  fullName: '',
  businessName: '',
  phone: '',
  email: '',
  preferredLanguage: 'bilingual',
  password: '',
  confirmPassword: '',
};

const LANGUAGE_OPTIONS = [
  { value: 'bilingual', label: 'Telugu + English (Recommended)' },
  { value: 'telugu', label: 'Telugu Only' },
  { value: 'english', label: 'English Only' },
];

export default function RegisterPage({ onNavigate }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submittedNotice, setSubmittedNotice] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (submittedNotice) {
      setSubmittedNotice('');
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateRegisterForm(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSubmittedNotice('');
      return;
    }

    setSubmittedNotice(
      'Seller profile validated. Account creation will connect to Firebase Authentication once the backend auth service is added.'
    );
  };

  return (
    <AuthLayout
      badge="Seller Registration"
      title="Create your SpeakItUp seller account"
      subtitle="Set up your home business profile to start turning Telugu & Tenglish voice notes into WhatsApp ads."
      teluguSubtitle="మీ ఇంటి వ్యాపారం కోసం కొత్త విక్రేత ఖాతాను సృష్టించండి."
      onBackHome={() => onNavigate('landing')}
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="register-full-name"
              className="block text-sm font-medium text-ink"
            >
              Your Name
            </label>
            <input
              id="register-full-name"
              name="fullName"
              type="text"
              value={formData.fullName}
              onChange={handleChange}
              autoComplete="name"
              placeholder="Lakshmi Devi"
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={
                errors.fullName ? 'register-full-name-error' : undefined
              }
              className={`input-field mt-1.5 ${
                errors.fullName
                  ? 'border-danger-600 focus:border-danger-600 focus:outline-danger-50'
                  : ''
              }`}
            />
            {errors.fullName && (
              <p
                id="register-full-name-error"
                role="alert"
                className="mt-1.5 text-xs font-medium text-danger-600"
              >
                {errors.fullName}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="register-business-name"
              className="block text-sm font-medium text-ink"
            >
              Business / Shop Name
            </label>
            <input
              id="register-business-name"
              name="businessName"
              type="text"
              value={formData.businessName}
              onChange={handleChange}
              autoComplete="organization"
              placeholder="Lakshmi Homemade Pickles"
              aria-invalid={Boolean(errors.businessName)}
              aria-describedby={
                errors.businessName ? 'register-business-name-error' : undefined
              }
              className={`input-field mt-1.5 ${
                errors.businessName
                  ? 'border-danger-600 focus:border-danger-600 focus:outline-danger-50'
                  : ''
              }`}
            />
            {errors.businessName && (
              <p
                id="register-business-name-error"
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
              htmlFor="register-phone"
              className="block text-sm font-medium text-ink"
            >
              WhatsApp Mobile Number
            </label>
            <input
              id="register-phone"
              name="phone"
              type="tel"
              inputMode="numeric"
              value={formData.phone}
              onChange={handleChange}
              autoComplete="tel"
              placeholder="9876543210"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={
                errors.phone ? 'register-phone-error' : 'register-phone-hint'
              }
              className={`input-field mt-1.5 ${
                errors.phone
                  ? 'border-danger-600 focus:border-danger-600 focus:outline-danger-50'
                  : ''
              }`}
            />
            {errors.phone ? (
              <p
                id="register-phone-error"
                role="alert"
                className="mt-1.5 text-xs font-medium text-danger-600"
              >
                {errors.phone}
              </p>
            ) : (
              <p id="register-phone-hint" className="mt-1.5 text-xs text-ink-subtle">
                10-digit Indian mobile number
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="register-language"
              className="block text-sm font-medium text-ink"
            >
              Preferred Ad Language
            </label>
            <select
              id="register-language"
              name="preferredLanguage"
              value={formData.preferredLanguage}
              onChange={handleChange}
              className="input-field mt-1.5"
            >
              {LANGUAGE_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="register-email"
            className="block text-sm font-medium text-ink"
          >
            Email Address
          </label>
          <input
            id="register-email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            autoComplete="email"
            placeholder="lakshmi@example.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'register-email-error' : undefined}
            className={`input-field mt-1.5 ${
              errors.email
                ? 'border-danger-600 focus:border-danger-600 focus:outline-danger-50'
                : ''
            }`}
          />
          {errors.email && (
            <p
              id="register-email-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-danger-600"
            >
              {errors.email}
            </p>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <PasswordField
            id="register-password"
            name="password"
            label="Password"
            value={formData.password}
            onChange={handleChange}
            autoComplete="new-password"
            placeholder="Minimum 8 characters"
            hint="At least 8 characters"
            error={errors.password}
          />

          <PasswordField
            id="register-confirm-password"
            name="confirmPassword"
            label="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
            autoComplete="new-password"
            placeholder="Re-enter password"
            error={errors.confirmPassword}
          />
        </div>

        {submittedNotice && (
          <div
            role="status"
            className="rounded-button border border-whatsapp-100 bg-whatsapp-50 px-3.5 py-3 text-xs leading-relaxed text-whatsapp-700 sm:text-sm"
          >
            {submittedNotice}
          </div>
        )}

        <button type="submit" className="btn btn-whatsapp w-full">
          Create Seller Account
        </button>
      </form>

      <div className="mt-6 border-t border-border pt-5 text-center text-sm text-ink-muted">
        Already have a seller account?{' '}
        <button
          type="button"
          onClick={() => onNavigate('login')}
          className="font-semibold text-brand-700 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
        >
          Sign in
        </button>
      </div>
    </AuthLayout>
  );
}
