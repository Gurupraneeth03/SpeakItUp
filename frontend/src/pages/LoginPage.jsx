import { useState } from 'react';
import AuthLayout from '../components/AuthLayout';
import PasswordField from '../components/PasswordField';
import { validateLoginForm } from '../utils/authValidation';

const INITIAL_FORM = {
  email: '',
  password: '',
};

export default function LoginPage({ onNavigate }) {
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
    const validationErrors = validateLoginForm(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSubmittedNotice('');
      return;
    }

    setSubmittedNotice(
      'Details validated. Seller sign-in will connect to Firebase Authentication once the backend auth service is added.'
    );
  };

  return (
    <AuthLayout
      badge="Seller Sign In"
      title="Welcome back to SpeakItUp"
      subtitle="Sign in to manage your product voice notes and WhatsApp ads."
      teluguSubtitle="మీ SpeakItUp విక్రేత ఖాతాలోకి సైన్ ఇన్ అయి, మీ ఉత్పత్తి ప్రకటనలను కొనసాగించండి."
      onBackHome={() => onNavigate('landing')}
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <label
            htmlFor="login-email"
            className="block text-sm font-medium text-ink"
          >
            Email Address
          </label>
          <input
            id="login-email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            autoComplete="email"
            placeholder="lakshmi@example.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'login-email-error' : undefined}
            className={`input-field mt-1.5 ${
              errors.email
                ? 'border-danger-600 focus:border-danger-600 focus:outline-danger-50'
                : ''
            }`}
          />
          {errors.email && (
            <p
              id="login-email-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-danger-600"
            >
              {errors.email}
            </p>
          )}
        </div>

        <PasswordField
          id="login-password"
          name="password"
          label="Password"
          value={formData.password}
          onChange={handleChange}
          autoComplete="current-password"
          placeholder="Enter your password"
          error={errors.password}
        />

        {submittedNotice && (
          <div
            role="status"
            className="rounded-button border border-whatsapp-100 bg-whatsapp-50 px-3.5 py-3 text-xs leading-relaxed text-whatsapp-700 sm:text-sm"
          >
            {submittedNotice}
          </div>
        )}

        <button type="submit" className="btn btn-primary w-full">
          Sign In as Seller
        </button>
      </form>

      <div className="mt-6 border-t border-border pt-5 text-center text-sm text-ink-muted">
        New to SpeakItUp?{' '}
        <button
          type="button"
          onClick={() => onNavigate('register')}
          className="font-semibold text-brand-700 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
        >
          Create a seller account
        </button>
      </div>
    </AuthLayout>
  );
}
