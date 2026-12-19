import React, { useState } from 'react';
import { Check, Copy, MessageCircle } from 'lucide-react';
import Seo from '../components/common/Seo';
import { CATEGORIES } from '../data/categories';
import { buildCustomOrderWhatsAppUrl } from '../utils/whatsapp';

const INITIAL_FORM = {
  customerName: '',
  whatsappNumber: '',
  productType: CATEGORIES[0].name,
  customisationRequirements: '',
  preferredSize: '',
  message: '',
};

export default function CustomOrderPage() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submittedUrl, setSubmittedUrl] = useState('');
  const [copied, setCopied] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const url = buildCustomOrderWhatsAppUrl(form);
    setSubmittedUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const summaryText = `Custom Order Enquiry - Kumoun Aipan Art
Name: ${form.customerName}
WhatsApp: ${form.whatsappNumber}
Product Type: ${form.productType}
Preferred Size: ${form.preferredSize || 'Open to suggestions'}
Details: ${form.customisationRequirements}
Notes: ${form.message || 'N/A'}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <Seo
        title="Custom Orders"
        description="Request a custom hand-painted Aipan photo frame, nameplate, pooja thali, or gift set via WhatsApp."
        path="/custom-order"
      />

      <section className="bg-[#F6F1E7] border-b border-[#E2D7C6] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#231A15]">
            Custom orders
          </h1>
          <p className="mt-3 max-w-xl text-base text-[#5C493E] leading-relaxed">
            Tell us what you want painted. Submitting opens WhatsApp with your details filled in so
            we can confirm price, design, and making time.
          </p>
        </div>
      </section>

      <section className="bg-[#FFFCF7] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="customerName" className="block text-sm text-[#231A15] mb-1.5">
                    Your name *
                  </label>
                  <input
                    id="customerName"
                    name="customerName"
                    type="text"
                    required
                    value={form.customerName}
                    onChange={handleChange}
                    placeholder="Full name"
                    className="w-full rounded-sm bg-[#F6F1E7] border border-[#E2D7C6] px-4 py-3 text-sm text-[#231A15] focus:border-[#8F2D25] focus:bg-[#FFFCF7] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="whatsappNumber" className="block text-sm text-[#231A15] mb-1.5">
                    WhatsApp number *
                  </label>
                  <input
                    id="whatsappNumber"
                    name="whatsappNumber"
                    type="tel"
                    required
                    value={form.whatsappNumber}
                    onChange={handleChange}
                    placeholder="+91"
                    className="w-full rounded-sm bg-[#F6F1E7] border border-[#E2D7C6] px-4 py-3 text-sm text-[#231A15] focus:border-[#8F2D25] focus:bg-[#FFFCF7] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="productType" className="block text-sm text-[#231A15] mb-1.5">
                    What would you like? *
                  </label>
                  <select
                    id="productType"
                    name="productType"
                    required
                    value={form.productType}
                    onChange={handleChange}
                    className="w-full rounded-sm bg-[#F6F1E7] border border-[#E2D7C6] px-4 py-3 text-sm text-[#231A15] focus:border-[#8F2D25] focus:bg-[#FFFCF7] focus:outline-none"
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat.id} value={cat.name}>
                        {cat.name}
                      </option>
                    ))}
                    <option value="Nameplate">Nameplate</option>
                    <option value="Other custom Aipan piece">Other custom piece</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="preferredSize" className="block text-sm text-[#231A15] mb-1.5">
                    Preferred size
                  </label>
                  <input
                    id="preferredSize"
                    name="preferredSize"
                    type="text"
                    value={form.preferredSize}
                    onChange={handleChange}
                    placeholder="e.g. A4, 12x16 in, or not sure yet"
                    className="w-full rounded-sm bg-[#F6F1E7] border border-[#E2D7C6] px-4 py-3 text-sm text-[#231A15] focus:border-[#8F2D25] focus:bg-[#FFFCF7] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="customisationRequirements"
                  className="block text-sm text-[#231A15] mb-1.5"
                >
                  Names, dates, or design notes *
                </label>
                <textarea
                  id="customisationRequirements"
                  name="customisationRequirements"
                  required
                  rows={3}
                  value={form.customisationRequirements}
                  onChange={handleChange}
                  placeholder="Share names, dates, motifs (Om, Ganesha, Laxmi Paduka), colours, or photo frame details..."
                  className="w-full rounded-sm bg-[#F6F1E7] border border-[#E2D7C6] px-4 py-3 text-sm text-[#231A15] focus:border-[#8F2D25] focus:bg-[#FFFCF7] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm text-[#231A15] mb-1.5">
                  Occasion or needed-by date
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={3}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Wedding, housewarming, Diwali, birthday, or anything else we should know..."
                  className="w-full rounded-sm bg-[#F6F1E7] border border-[#E2D7C6] px-4 py-3 text-sm text-[#231A15] focus:border-[#8F2D25] focus:bg-[#FFFCF7] focus:outline-none"
                />
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#8F2D25] px-7 py-3.5 text-sm font-medium text-[#FFFCF7] hover:bg-[#71211B] transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Send on WhatsApp</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#E2D7C6] bg-[#F6F1E7] px-5 py-3.5 text-sm font-medium text-[#231A15] hover:border-[#8F2D25] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#8F2D25]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>Copy text</span>
                    </>
                  )}
                </button>
              </div>

              {submittedUrl && (
                <p className="text-sm text-[#8F2D25]">
                  WhatsApp opened in a new tab.{' '}
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline font-medium"
                  >
                    Click here if it didn&apos;t open.
                  </a>
                </p>
              )}
            </form>

            <aside className="lg:col-span-5 space-y-8 lg:pt-1">
              <div className="border-t border-[#E2D7C6] pt-6">
                <h2 className="font-serif text-xl font-medium text-[#231A15]">How it works</h2>
                <ol className="mt-3 space-y-2.5 text-sm text-[#5C493E] list-decimal list-inside leading-relaxed">
                  <li>Send your item, size, and text details here (or chat directly).</li>
                  <li>We reply on WhatsApp with the layout, quote, and making time.</li>
                  <li>Once you confirm, we paint it by hand and send photos before shipping.</li>
                </ol>
              </div>

              <div className="border-t border-[#E2D7C6] pt-6">
                <h2 className="font-serif text-xl font-medium text-[#231A15]">
                  Common custom requests
                </h2>
                <ul className="mt-3 space-y-2 text-sm text-[#5C493E]">
                  <li>Wedding and anniversary photo frames</li>
                  <li>Baby milestone collage frames</li>
                  <li>Griha Pravesh nameplates and gifts</li>
                  <li>Pooja thali, kalash, and Karwa Chauth sets</li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
