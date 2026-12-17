import React, { useState } from 'react';
import { Mail, MapPin, MessageCircle, Send } from 'lucide-react';
import Seo from '../components/common/Seo';
import { AipanDivider, InstagramIcon, FacebookIcon } from '../components/common/AipanMotifs';
import { BRAND } from '../data/brand';
import { buildGeneralEnquiryWhatsAppUrl } from '../utils/whatsapp';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sentUrl, setSentUrl] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const url = buildGeneralEnquiryWhatsAppUrl({ name, contact, subject, message });
    setSentUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <Seo
        title="Contact Us"
        description="Get in touch with Kumoun Aipan Art for handmade artwork enquiries, custom gifting orders, and WhatsApp assistance."
        path="/contact"
      />

      <section className="bg-[#FAF7F1] border-b border-[#C8A477]/45 py-14 sm:py-18">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs uppercase tracking-[0.22em] text-[#963A32] font-medium">
            Get in Touch
          </p>
          <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-semibold text-[#2D1F18]">
            Contact Kumoun Aipan Art
          </h1>
          <p className="mt-3 text-base text-[#65483A] leading-relaxed">
            Questions about existing artwork, custom photo frames, or festival gifting? Reach out
            directly on WhatsApp or send us an enquiry below.
          </p>
          <AipanDivider className="mt-7" />
        </div>
      </section>

      <section className="bg-[#F5EFE3] py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            {/* Contact Details */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white border border-[#C8A477]/55 p-7 space-y-5">
                <h2 className="font-serif text-2xl font-semibold text-[#2D1F18]">
                  Studio Channels
                </h2>

                <div className="space-y-4 text-sm text-[#65483A]">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#963A32] shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <p className="font-medium text-[#2D1F18]">Studio Address</p>
                      <p>{BRAND.region}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MessageCircle className="w-4 h-4 text-[#963A32] shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <p className="font-medium text-[#2D1F18]">WhatsApp</p>
                      <a
                        href={buildGeneralEnquiryWhatsAppUrl({
                          subject: 'Direct WhatsApp Chat',
                          message: 'Namaste, I would like to enquire about an Aipan artwork.',
                        })}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#963A32] transition-colors"
                      >
                        {BRAND.whatsappDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-[#963A32] shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <p className="font-medium text-[#2D1F18]">Email</p>
                      <a
                        href={`mailto:${BRAND.email}`}
                        className="hover:text-[#963A32] transition-colors break-all"
                      >
                        {BRAND.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <InstagramIcon className="w-4 h-4 text-[#963A32] shrink-0 mt-1" />
                    <div>
                      <p className="font-medium text-[#2D1F18]">Instagram</p>
                      <a
                        href={BRAND.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#963A32] transition-colors"
                      >
                        {BRAND.instagramHandle}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <FacebookIcon className="w-4 h-4 text-[#963A32] shrink-0 mt-1" />
                    <div>
                      <p className="font-medium text-[#2D1F18]">Facebook</p>
                      <a
                        href={BRAND.facebookUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#963A32] transition-colors"
                      >
                        {BRAND.facebookName}
                      </a>
                    </div>
                  </div>
                </div>

                <a
                  href={buildGeneralEnquiryWhatsAppUrl({
                    subject: 'Direct WhatsApp Chat',
                    message: 'Namaste, I would like to enquire about an Aipan artwork.',
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 bg-[#963A32] px-5 py-3.5 text-xs uppercase tracking-[0.15em] font-medium text-white hover:bg-[#782B24] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Message on WhatsApp</span>
                </a>
              </div>

              <div className="bg-[#FAF7F1] border border-[#C8A477]/50 p-7 space-y-3">
                <h3 className="font-serif text-xl font-semibold text-[#2D1F18]">
                  Ordering &amp; Handmade Notes
                </h3>
                <p className="text-sm text-[#65483A] leading-relaxed">
                  Because each artwork is painted by hand, slight organic variations in brushwork
                  make every piece one of a kind. Crafting timelines and shipping estimates are
                  shared transparently via WhatsApp before confirming your order.
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-7 bg-white border border-[#C8A477]/55 p-7 sm:p-10">
              <h2 className="font-serif text-3xl font-semibold text-[#2D1F18]">
                Send an Enquiry
              </h2>
              <p className="mt-2 text-sm text-[#65483A]">
                Fill in your message and submit to open it cleanly in WhatsApp.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs uppercase tracking-[0.14em] text-[#65483A] mb-1.5"
                    >
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className="w-full bg-[#FAF7F1] border border-[#C8A477]/60 px-4 py-3 text-sm text-[#2D1F18] focus:border-[#963A32] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-info"
                      className="block text-xs uppercase tracking-[0.14em] text-[#65483A] mb-1.5"
                    >
                      Phone or Email *
                    </label>
                    <input
                      id="contact-info"
                      type="text"
                      required
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="WhatsApp number or email"
                      className="w-full bg-[#FAF7F1] border border-[#C8A477]/60 px-4 py-3 text-sm text-[#2D1F18] focus:border-[#963A32] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs uppercase tracking-[0.14em] text-[#65483A] mb-1.5"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g. Bulk wedding gifts, photo frame sizing, shipping"
                    className="w-full bg-[#FAF7F1] border border-[#C8A477]/60 px-4 py-3 text-sm text-[#2D1F18] focus:border-[#963A32] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs uppercase tracking-[0.14em] text-[#65483A] mb-1.5"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can we help?"
                    className="w-full bg-[#FAF7F1] border border-[#C8A477]/60 px-4 py-3 text-sm text-[#2D1F18] focus:border-[#963A32] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 bg-[#963A32] px-7 py-4 text-xs sm:text-sm font-medium uppercase tracking-[0.15em] text-white hover:bg-[#782B24] transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Send via WhatsApp</span>
                </button>

                {sentUrl && (
                  <p className="text-sm text-[#963A32]">
                    WhatsApp prepared —{' '}
                    <a
                      href={sentUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline font-medium"
                    >
                      click here if it didn&apos;t open
                    </a>
                    .
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
