import React from 'react';
import { usePageSeo, useSite } from '../context/SiteContext';

export const PrivacyPolicyPage: React.FC = () => {
  const { companyInfo } = useSite();

  usePageSeo({
    title: 'Privacy Policy | SAFE CEMENT – Concead Technologies Private Limited',
    description:
      'Privacy Policy governing customer enquiries, distributor registration data, and website interactions for SAFE CEMENT by Concead Technologies Private Limited.',
    canonicalPath: '/privacy-policy',
  });

  return (
    <div className="bg-slate-50 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-slate-200 rounded-xl p-8 sm:p-12 space-y-8">
          <div className="space-y-2 border-b border-slate-200 pb-6">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#C81E1E]">
              Legal & Data Protection
            </div>
            <h1 className="font-display text-3xl font-extrabold text-[#0B1F3B]">Privacy Policy</h1>
            <p className="text-xs text-slate-500">
              Effective Date: January 1, 2026 · {companyInfo.companyName}
            </p>
          </div>

          <div className="space-y-6 text-sm text-slate-700 leading-relaxed">
            <section className="space-y-2">
              <h2 className="font-display text-lg font-bold text-[#0B1F3B]">
                1. Information We Collect
              </h2>
              <p>
                When you submit a cement quotation enquiry or a distributor registration form on the
                SAFE CEMENT website operated by <strong>{companyInfo.companyName}</strong>, we
                collect business and contact details you voluntarily provide, including your name,
                company or firm name, mobile and WhatsApp numbers, email address, delivery
                location, GST details (when optionally provided), and product quantity
                requirements.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-lg font-bold text-[#0B1F3B]">
                2. How We Use Your Information
              </h2>
              <p>We use submitted information strictly to:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Prepare and share cement product quotations and technical specifications.</li>
                <li>Evaluate authorized distributor and dealer partnership applications.</li>
                <li>Send acknowledgement messages with your unique enquiry reference number.</li>
                <li>Coordinate delivery logistics and customer support.</li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-lg font-bold text-[#0B1F3B]">
                3. Data Security & Access Control
              </h2>
              <p>
                All customer enquiries and distributor applications are stored in a secured
                PostgreSQL database. Access to enquiry records is strictly restricted to authorized
                employees and sales administrators of {companyInfo.companyName} authenticated via
                verified corporate credentials. We do not sell, rent, or publish customer enquiry
                details to third-party brokers.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-lg font-bold text-[#0B1F3B]">
                4. Data Retention & Your Rights
              </h2>
              <p>
                You may request access, correction, or deletion of your submitted contact records by
                writing to{' '}
                <a
                  href={`mailto:${companyInfo.emailAddress}`}
                  className="text-[#1E40AF] underline font-medium"
                >
                  {companyInfo.emailAddress}
                </a>{' '}
                with your enquiry or application reference number.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};
