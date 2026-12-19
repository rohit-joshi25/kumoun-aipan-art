import React, { useState } from 'react';
import { Mail, MapPin, MessageCircle, Send } from 'lucide-react';
import Seo from '../components/common/Seo';
import { InstagramIcon, FacebookIcon } from '../components/common/AipanMotifs';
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
        title="Contact"
        description="Contact Kumoun Aipan Art in Pithoragarh, Uttarakhand via WhatsApp, email, or Instagram."
        path="/contact"
      />

      <section className="bg-[#F6F1E7] border-b border-[#E2D7C6] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#231A15]">
            Contact
          </h1>
          <p className="mt-3 max-w-xl text-base text-[#5C493E] leading-relaxed">
            Message us directly on WhatsApp for quick replies about prices, custom gifts, or
            shipping from Pithoragarh.
          </p>
        </div>
      </section>

      <section className="bg-[#FFFCF7] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-4 text-sm text-[#5C493E]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#8F2D25] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-[#231A15]">Location</p>
                    <p>{BRAND.region}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageCircle className="w-4 h-4 text-[#8F2D25] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-[#231A15]">WhatsApp</p>
                    <a
                      href={buildGeneralEnquiryWhatsAppUrl({
                        subject: 'Direct Chat',
                        message: 'Namaste, I wanted to ask about an Aipan piece.',
                      })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#8F2D25] transition-colors"
                    >
                      {BRAND.whatsappDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#8F2D25] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-[#231A15]">Email</p>
                    <a
                      href={`mailto:${BRAND.email}`}
                      className="hover:text-[#8F2D25] transition-colors break-all"
                    >
                      {BRAND.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <InstagramIcon className="w-4 h-4 text-[#8F2D25] shrink-0 mt-1" />
                  <div>
                    <p className="font-medium text-[#231A15]">Instagram</p>
                    <a
                      href={BRAND.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#8F2D25] transition-colors"
                    >
                      {BRAND.instagramHandle}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <FacebookIcon className="w-4 h-4 text-[#8F2D25] shrink-0 mt-1" />
                  <div>
                    <p className="font-medium text-[#231A15]">Facebook</p>
                    <a
                      href={BRAND.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#8F2D25] transition-colors"
                    >
                      {BRAND.facebookName}
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-[#E2D7C6]">
                <p className="text-sm text-[#5C493E] leading-relaxed">
                  Since every piece is painted by hand, small brush variations are natural. We share
                  making time and shipping cost on WhatsApp before confirming your order.
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name" className="block text-sm text-[#231A15] mb-1.5">
                    Your name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="w-full rounded-sm bg-[#F6F1E7] border border-[#E2D7C6] px-4 py-3 text-sm text-[#231A15] focus:border-[#8F2D25] focus:bg-[#FFFCF7] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-info" className="block text-sm text-[#231A15] mb-1.5">
                    Phone or email *
                  </label>
                  <input
                    id="contact-info"
                    type="text"
                    required
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="WhatsApp number or email"
                    className="w-full rounded-sm bg-[#F6F1E7] border border-[#E2D7C6] px-4 py-3 text-sm text-[#231A15] focus:border-[#8F2D25] focus:bg-[#FFFCF7] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-sm text-[#231A15] mb-1.5">
                  Topic
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Bulk gifts, frame size, shipping..."
                  className="w-full rounded-sm bg-[#F6F1E7] border border-[#E2D7C6] px-4 py-3 text-sm text-[#231A15] focus:border-[#8F2D25] focus:bg-[#FFFCF7] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm text-[#231A15] mb-1.5">
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can we help?"
                  className="w-full rounded-sm bg-[#F6F1E7] border border-[#E2D7C6] px-4 py-3 text-sm text-[#231A15] focus:border-[#8F2D25] focus:bg-[#FFFCF7] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#8F2D25] px-7 py-3.5 text-sm font-medium text-[#FFFCF7] hover:bg-[#71211B] transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>Send on WhatsApp</span>
              </button>

              {sentUrl && (
                <p className="text-sm text-[#8F2D25]">
                  <a
                    href={sentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline font-medium"
                  >
                    Click here if WhatsApp didn&apos;t open.
                  </a>
                </p>
              )}
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
