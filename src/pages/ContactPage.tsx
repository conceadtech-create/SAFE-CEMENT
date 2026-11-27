import React from 'react';
import { Building2, ExternalLink, Factory, Mail, MapPin, Phone } from 'lucide-react';
import { usePageSeo, useSite } from '../context/SiteContext';
import { EnquiryForm } from '../components/EnquiryForm';

export const ContactPage: React.FC = () => {
  const { companyInfo } = useSite();

  usePageSeo({
    title: 'Contact Us | SAFE CEMENT – Concead Technologies Private Limited',
    description:
      'Contact Concead Technologies Private Limited (SAFE CEMENT) for sales enquiries, bulk cement pricing, manufacturing unit coordination, and distributorship opportunities.',
    canonicalPath: '/contact',
  });

  const hasValidEmbed =
    companyInfo.googleMapsEmbedUrl &&
    companyInfo.googleMapsEmbedUrl.startsWith('https://');

  return (
    <div className="bg-slate-50">
      <section className="bg-[#0B1F3B] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-red-400">
            Get in Touch
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight">
            Contact {companyInfo.brandName}
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
            Reach out to {companyInfo.companyName} for quotations, institutional supply, dealer
            enquiries, and technical specifications.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Offices & Direct Links */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-slate-100 text-[#0B1F3B] flex items-center justify-center">
                <Building2 className="w-5 h-5" />
              </div>
              <h2 className="font-display font-bold text-base text-[#0B1F3B]">
                Registered Office Address
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                {companyInfo.registeredOfficeAddress}
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-slate-100 text-[#0B1F3B] flex items-center justify-center">
                <Factory className="w-5 h-5" />
              </div>
              <h2 className="font-display font-bold text-base text-[#0B1F3B]">
                Manufacturing Plant Address
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                {companyInfo.manufacturingPlantAddress}
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-slate-100 text-[#0B1F3B] flex items-center justify-center">
                <MapPin className="w-5 h-5" />
              </div>
              <h2 className="font-display font-bold text-base text-[#0B1F3B]">
                Sales Office Address
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                {companyInfo.salesOfficeAddress}
              </p>
            </div>
          </div>

          {/* Direct Channels + Map + Contact Form */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                <h2 className="font-display text-xl font-bold text-[#0B1F3B]">
                  Official Contact Channels
                </h2>

                <div className="space-y-3 pt-1">
                  <a
                    href={`tel:${companyInfo.officialMobile.replace(/[^+\d]/g, '')}`}
                    className="flex items-center gap-3 p-3.5 rounded-lg border border-slate-200 hover:border-[#1E40AF] transition-colors"
                  >
                    <Phone className="w-5 h-5 text-[#C81E1E] shrink-0" />
                    <div>
                      <div className="text-xs text-slate-500">Official Mobile Number</div>
                      <div className="text-sm font-semibold text-[#0B1F3B] tabular-nums">
                        {companyInfo.officialMobile}
                      </div>
                    </div>
                  </a>

                  <a
                    href={`mailto:${companyInfo.emailAddress}`}
                    className="flex items-center gap-3 p-3.5 rounded-lg border border-slate-200 hover:border-[#1E40AF] transition-colors"
                  >
                    <Mail className="w-5 h-5 text-[#1E40AF] shrink-0" />
                    <div>
                      <div className="text-xs text-slate-500">Official Email Address</div>
                      <div className="text-sm font-semibold text-[#0B1F3B] break-all">
                        {companyInfo.emailAddress}
                      </div>
                    </div>
                  </a>
                </div>
              </div>

              {/* Google Maps Location */}
              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
                  <h3 className="font-display font-bold text-sm text-[#0B1F3B]">
                    Google Maps Location
                  </h3>
                  {companyInfo.googleMapsUrl && (
                    <a
                      href={companyInfo.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E40AF] hover:underline"
                    >
                      <span>Open in Maps</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
                {hasValidEmbed ? (
                  <iframe
                    title="SAFE CEMENT Location Map"
                    src={companyInfo.googleMapsEmbedUrl}
                    className="w-full h-64 border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                ) : (
                  <div className="p-6 text-sm text-slate-600 bg-slate-50 space-y-2">
                    <p>
                      Configure your verified Google Maps embed URL in{' '}
                      <span className="font-semibold text-[#0B1F3B]">
                        Admin Dashboard → Company & Banners
                      </span>{' '}
                      to display an interactive map here.
                    </p>
                    {companyInfo.googleMapsUrl && (
                      <a
                        href={companyInfo.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E40AF] hover:underline"
                      >
                        <span>View Location Link</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-7">
              <EnquiryForm
                variant="full"
                source="contact_page"
                heading="Send Us a Message or Quotation Request"
                subheading="Our commercial and technical support team responds promptly during business hours."
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
