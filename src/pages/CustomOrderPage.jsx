import React, { useState } from 'react';
import { Check, Copy, MessageCircle, Sparkles } from 'lucide-react';
import Seo from '../components/common/Seo';
import { AipanDivider } from '../components/common/AipanMotifs';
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

  const summaryText = `Custom Order Enquiry — Kumoun Aipan Art
Name: ${form.customerName}
WhatsApp: ${form.whatsappNumber}
Product Type: ${form.productType}
Preferred Size: ${form.preferredSize || 'Open to suggestions'}
Customisation Requirements: ${form.customisationRequirements}
Message: ${form.message || 'N/A'}`;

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
        title="Custom Order Enquiry"
        description="Commission personalised Kumaoni Aipan artwork: custom photo frames, welcome nameplates, devotional pieces, and bespoke gifts via WhatsApp."
        path="/custom-order"
      />

      <section className="bg-[#FAF7F1] border-b border-[#C8A477]/45 py-14 sm:py-18">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs uppercase tracking-[0.22em] text-[#963A32] font-medium">
            Bespoke Commissions
          </p>
          <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-semibold text-[#2D1F18]">
            Customise Your Aipan Artwork
          </h1>
          <p className="mt-3 text-base text-[#65483A] leading-relaxed max-w-2xl mx-auto">
            Share your occasion, preferred product type, and customisation details. Your enquiry
            opens directly in WhatsApp so we can discuss motifs, sizing, and timelines with you.
          </p>
          <AipanDivider className="mt-7" />
        </div>
      </section>

      <section className="bg-[#F5EFE3] py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Enquiry Form */}
            <div className="lg:col-span-8 bg-white border border-[#C8A477]/55 p-6 sm:p-10">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="customerName"
                      className="block text-xs uppercase tracking-[0.14em] text-[#65483A] mb-1.5"
                    >
                      Customer Name *
                    </label>
                    <input
                      id="customerName"
                      name="customerName"
                      type="text"
                      required
                      value={form.customerName}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className="w-full bg-[#FAF7F1] border border-[#C8A477]/60 px-4 py-3 text-sm text-[#2D1F18] focus:border-[#963A32] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="whatsappNumber"
                      className="block text-xs uppercase tracking-[0.14em] text-[#65483A] mb-1.5"
                    >
                      WhatsApp Number *
                    </label>
                    <input
                      id="whatsappNumber"
                      name="whatsappNumber"
                      type="tel"
                      required
                      value={form.whatsappNumber}
                      onChange={handleChange}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full bg-[#FAF7F1] border border-[#C8A477]/60 px-4 py-3 text-sm text-[#2D1F18] focus:border-[#963A32] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="productType"
                      className="block text-xs uppercase tracking-[0.14em] text-[#65483A] mb-1.5"
                    >
                      Product Type *
                    </label>
                    <select
                      id="productType"
                      name="productType"
                      required
                      value={form.productType}
                      onChange={handleChange}
                      className="w-full bg-[#FAF7F1] border border-[#C8A477]/60 px-4 py-3 text-sm text-[#2D1F18] focus:border-[#963A32] focus:outline-none"
                    >
                      {CATEGORIES.map((cat) => (
                        <option key={cat.id} value={cat.name}>
                          {cat.name}
                        </option>
                      ))}
                      <option value="Other Bespoke Aipan Piece">Other Bespoke Aipan Piece</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="preferredSize"
                      className="block text-xs uppercase tracking-[0.14em] text-[#65483A] mb-1.5"
                    >
                      Preferred Size
                    </label>
                    <input
                      id="preferredSize"
                      name="preferredSize"
                      type="text"
                      value={form.preferredSize}
                      onChange={handleChange}
                      placeholder="e.g. 12x16 inches, A4, or open to advice"
                      className="w-full bg-[#FAF7F1] border border-[#C8A477]/60 px-4 py-3 text-sm text-[#2D1F18] focus:border-[#963A32] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="customisationRequirements"
                    className="block text-xs uppercase tracking-[0.14em] text-[#65483A] mb-1.5"
                  >
                    Customisation Requirements *
                  </label>
                  <textarea
                    id="customisationRequirements"
                    name="customisationRequirements"
                    required
                    rows={3}
                    value={form.customisationRequirements}
                    onChange={handleChange}
                    placeholder="Share names, dates, blessings, motif preferences (e.g. Laxmi Chauk, Ashtadal Kamal), or photo frame details..."
                    className="w-full bg-[#FAF7F1] border border-[#C8A477]/60 px-4 py-3 text-sm text-[#2D1F18] focus:border-[#963A32] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs uppercase tracking-[0.14em] text-[#65483A] mb-1.5"
                  >
                    Message / Occasion Timeline
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={3}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Target delivery date, occasion (wedding, housewarming, Diwali), or any additional notes..."
                    className="w-full bg-[#FAF7F1] border border-[#C8A477]/60 px-4 py-3 text-sm text-[#2D1F18] focus:border-[#963A32] focus:outline-none"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <button
                    type="submit"
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-[#963A32] px-7 py-4 text-xs sm:text-sm font-medium uppercase tracking-[0.15em] text-white hover:bg-[#782B24] transition-colors cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Submit Enquiry via WhatsApp</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center justify-center gap-2 border border-[#65483A]/45 bg-[#FAF7F1] px-5 py-4 text-xs font-medium uppercase tracking-[0.14em] text-[#2D1F18] hover:border-[#963A32] transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-[#963A32]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" aria-hidden="true" />
                        <span>Copy Summary</span>
                      </>
                    )}
                  </button>
                </div>

                {submittedUrl && (
                  <p className="text-sm text-[#963A32]">
                    WhatsApp opened in a new tab. If it did not launch automatically,{' '}
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline font-medium"
                    >
                      click here to open your WhatsApp enquiry
                    </a>
                    .
                  </p>
                )}
              </form>
            </div>

            {/* Guidance Sidebar */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="bg-[#FAF7F1] border border-[#C8A477]/55 p-6 sm:p-7 space-y-4">
                <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#963A32] font-medium">
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                  <span>How Custom Orders Work</span>
                </div>
                <ol className="space-y-3 text-sm text-[#65483A] list-decimal list-inside leading-relaxed">
                  <li>Share your piece type, names, dates, and size notes using this form.</li>
                  <li>We review motif balance and confirm pricing &amp; crafting timeline on WhatsApp.</li>
                  <li>Once approved, your piece is hand-painted and carefully packed for dispatch.</li>
                </ol>
              </div>

              <div className="aipan-geru-surface text-[#F5EFE3] p-6 sm:p-7 border border-[#C8A477]/45">
                <h2 className="font-serif text-2xl font-semibold">Popular Custom Occasions</h2>
                <ul className="mt-4 space-y-2 text-sm text-[#F5EFE3]/85">
                  <li>• Wedding &amp; Anniversary Photo Frames</li>
                  <li>• Griha Pravesh Welcome Nameplates</li>
                  <li>• Home Mandir &amp; Pooja Mandalas</li>
                  <li>• Personalised Wall Clocks &amp; Keepsakes</li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
