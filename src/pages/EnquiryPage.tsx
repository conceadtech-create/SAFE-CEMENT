import React from 'react';
import { Phone, ShieldCheck } from 'lucide-react';
import { usePageSeo, useSite } from '../context/SiteContext';
import { EnquiryForm } from '../components/EnquiryForm';
import { PRODUCT_OPTIONS } from '../data/defaults';

export const EnquiryPage: React.FC = () => {
  const { companyInfo } = useSite();

  const params = new URLSearchParams(window.location.search);
  const queryProduct = params.get('product') || '';
  const matchedProduct =
    PRODUCT_OPTIONS.find((opt) => opt.toLowerCase() === queryProduct.toLowerCase()) ||
    'OPC 53 Grade';

  usePageSeo({
    title: 'Request a Quote & Enquiry | SAFE CEMENT – Concead Technologies',
    description:
      'Submit your cement quotation request for OPC 43 Trade, OPC 43 Non-Trade, OPC 53, PPC, or SAFE PLUS Cement. Instant reference tracking and INR pricing desk.',
    canonicalPath: '/enquiry',
  });

  return (
    <div className="bg-slate-50">
      <section className="bg-[#0B1F3B] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-red-400">
            Quotation & Sales Desk
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight">
            Request a Cement Quotation
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
            Submit your required cement grade, quantity in Metric Tonnes (MT) or bags, and delivery
            city for a tailored INR (₹) quotation from Concead Technologies Private Limited.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-[#0B1F3B]">
                Direct Sales Support
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Every online enquiry receives a unique reference number and is routed directly to
                our commercial team.
              </p>
              <div className="space-y-3 pt-2 text-sm">
                <a
                  href={`tel:${companyInfo.officialMobile.replace(/[^+\d]/g, '')}`}
                  className="flex items-center gap-2.5 font-semibold text-[#0B1F3B] hover:text-[#1E40AF] tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#C81E1E]" />
                  <span>{companyInfo.officialMobile}</span>
                </a>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-2">
              <div className="flex items-center gap-2 text-sm font-bold text-[#0B1F3B]">
                <ShieldCheck className="w-4 h-4 text-[#1E40AF]" />
                <span>Data Privacy Assurance</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Your contact and project details are stored securely and accessed solely by
                authorized Concead Technologies Private Limited staff.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <EnquiryForm
              variant="full"
              defaultProduct={matchedProduct}
              source="enquiry_page"
              heading="Customer Enquiry & Quotation Form"
              subheading="All rates are quoted in Indian Rupees (INR ₹) subject to delivery location and order volume."
            />
          </div>
        </div>
      </section>
    </div>
  );
};
