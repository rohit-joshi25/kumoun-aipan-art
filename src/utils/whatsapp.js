import { BRAND } from '../data/brand';

/**
 * Formats a numeric price in Indian Rupees (INR).
 */
export function formatCurrencyINR(amount) {
  if (typeof amount !== 'number' || Number.isNaN(amount)) {
    return null;
  }
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Returns formatted price string supporting fixed, starting, and request pricing.
 * - pricingType: 'fixed' -> "₹1,499"
 * - pricingType: 'starting' -> "Starting from ₹999"
 * - pricingType: 'request' (or unset) -> priceLabel || "Price on Request"
 */
export function getProductPriceText(product) {
  const mode = product?.pricingType;
  const fixedFormatted = formatCurrencyINR(product?.price);
  const startingFormatted = formatCurrencyINR(product?.startingPrice);

  if (mode === 'fixed' && fixedFormatted) {
    return fixedFormatted;
  }
  if (mode === 'starting' && (startingFormatted || fixedFormatted)) {
    return `Starting from ${startingFormatted || fixedFormatted}`;
  }
  if (!mode && fixedFormatted) {
    return fixedFormatted;
  }
  if (!mode && startingFormatted) {
    return `Starting from ${startingFormatted}`;
  }
  return product?.priceLabel || 'Ask price on WhatsApp';
}

/**
 * Builds a clean wa.me URL with prefilled UTF-8 encoded text.
 */
export function buildWhatsAppLink(message, phoneNumber = BRAND.whatsappNumber) {
  const cleanPhone = String(phoneNumber || '').replace(/[^\d]/g, '');
  const encoded = encodeURIComponent(message);
  if (!cleanPhone) {
    return `https://wa.me/?text=${encoded}`;
  }
  return `https://wa.me/${cleanPhone}?text=${encoded}`;
}

/**
 * Resolves the canonical public URL for a product page.
 */
export function getProductUrl(slug) {
  if (typeof window !== 'undefined' && window.location?.origin) {
    return `${window.location.origin}/product/${slug}`;
  }
  return `${BRAND.siteUrl}/product/${slug}`;
}

/**
 * Dynamically generates a WhatsApp order message using product name, ID, price, quantity, and URL.
 */
export function buildProductWhatsAppUrl(product, quantity = 1) {
  const priceText = getProductPriceText(product);
  const productUrl = getProductUrl(product.slug);

  const lines = [
    `Namaste ${BRAND.name},`,
    `I would like to order / enquire about this handmade piece:`,
    '',
    `• Product Name: ${product.name}`,
    `• Product ID: ${product.id}`,
    `• Price: ${priceText}`,
    `• Quantity: ${quantity}`,
    `• Product Link: ${productUrl}`,
  ];

  if (product.customisable) {
    lines.push('• Customisation: Please share customisation options and timeline.');
  }

  lines.push('', 'Looking forward to hearing from you.');

  return buildWhatsAppLink(lines.join('\n'));
}

/**
 * Dynamically generates a WhatsApp enquiry message from the Custom Order form.
 */
export function buildCustomOrderWhatsAppUrl(form) {
  const lines = [
    `Namaste ${BRAND.name},`,
    `I would like to request a Custom Aipan Order:`,
    '',
    `• Name: ${form.customerName}`,
    `• WhatsApp Number: ${form.whatsappNumber}`,
    `• Product Type: ${form.productType}`,
    `• Preferred Size: ${form.preferredSize || 'Open to suggestions'}`,
    `• Customisation Requirements: ${form.customisationRequirements}`,
  ];

  if (form.message?.trim()) {
    lines.push(`• Additional Message: ${form.message.trim()}`);
  }

  return buildWhatsAppLink(lines.join('\n'));
}

/**
 * Dynamically generates a WhatsApp message for general enquiries or newsletter/updates.
 */
export function buildGeneralEnquiryWhatsAppUrl({ name, contact, subject, message }) {
  const lines = [
    `Namaste ${BRAND.name},`,
    subject ? `Regarding: ${subject}` : 'I have a general enquiry:',
    '',
  ];
  if (name) lines.push(`• Name: ${name}`);
  if (contact) lines.push(`• Contact: ${contact}`);
  if (message) lines.push(`• Message: ${message}`);
  return buildWhatsAppLink(lines.join('\n'));
}
