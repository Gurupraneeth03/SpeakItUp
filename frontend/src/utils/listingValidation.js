import { normalizeIndianPhone } from './authValidation';

const INDIAN_MOBILE_REGEX = /^[6-9]\d{9}$/;

export const LISTING_CATEGORIES = [
  'Homemade Snacks & Pickles',
  'Sarees & Handloom',
  'Pooja & Crafts',
  'Organic & Farm Produce',
  'Other Home Products',
];

export const AD_LANGUAGE_OPTIONS = [
  { value: 'bilingual', label: 'Telugu + English (Recommended)' },
  { value: 'telugu', label: 'Telugu Only' },
  { value: 'english', label: 'English Only' },
];

/**
 * Validates the seller Create Listing form.
 *
 * @param {{
 *   title: string,
 *   category: string,
 *   price: string,
 *   quantity: string,
 *   deliveryArea: string,
 * }} values
 * @returns {Record<string, string>} Field-level validation errors.
 */
export function validateListingForm(values) {
  const errors = {};
  const title = values.title.trim();
  const priceNumber = Number(values.price);
  const quantity = values.quantity.trim();
  const deliveryArea = values.deliveryArea.trim();

  if (!title) {
    errors.title = 'Please enter a product name.';
  } else if (title.length < 3) {
    errors.title = 'Product name must be at least 3 characters.';
  }

  if (!values.category) {
    errors.category = 'Please select a product category.';
  }

  if (!String(values.price).trim()) {
    errors.price = 'Please enter the price in ₹.';
  } else if (Number.isNaN(priceNumber) || priceNumber <= 0) {
    errors.price = 'Enter a valid price greater than ₹0.';
  }

  if (!quantity) {
    errors.quantity = 'Please enter the pack size or quantity (e.g. 500g, 1 saree).';
  }

  if (!deliveryArea) {
    errors.deliveryArea = 'Please enter delivery area or pickup details.';
  }

  return errors;
}

/**
 * Validates the seller Profile form.
 *
 * @param {{
 *   fullName: string,
 *   businessName: string,
 *   phone: string,
 *   city: string,
 * }} values
 * @returns {Record<string, string>} Field-level validation errors.
 */
export function validateProfileForm(values) {
  const errors = {};
  const fullName = values.fullName.trim();
  const businessName = values.businessName.trim();
  const normalizedPhone = normalizeIndianPhone(values.phone);
  const city = values.city.trim();

  if (!fullName || fullName.length < 2) {
    errors.fullName = 'Please enter your name (at least 2 characters).';
  }

  if (!businessName || businessName.length < 2) {
    errors.businessName = 'Please enter your business name (at least 2 characters).';
  }

  if (!values.phone.trim()) {
    errors.phone = 'Please enter your WhatsApp mobile number.';
  } else if (!INDIAN_MOBILE_REGEX.test(normalizedPhone)) {
    errors.phone = 'Enter a valid 10-digit Indian mobile number.';
  }

  if (!city) {
    errors.city = 'Please enter your city or service area.';
  }

  return errors;
}
