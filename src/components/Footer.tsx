import React from 'react';
import { Mail, MapPin } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { BrandLogoMark } from './BrandMark';

export const Footer: React.FC = () => {
  const { navigate, products, companyInfo } = useSite();

  const go = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    navigate(path);
  };

  return (
    <footer className="bg-[#071326] text-slate-300 border-t border-slate-800 tracking-[0.01em]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand & About */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex flex-col items-start gap-2.5">
              <BrandLogoMark variant="dark" className="h-14 w-auto" />
              <div className="text-xs font-medium text-slate-400">{companyInfo.companyName}</div>
            </div>
            <p className="text-sm leading-relaxed text-slate-300 max-w-sm">
              Concead Technologies Private Limited delivers dependable cement solutions across
              India under the SAFE CEMENT brand for residential, commercial, institutional, and
              infrastructure development.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="/enquiry"
                onClick={(e) => go(e, '/enquiry')}
                className="px-4 py-2 text-xs font-semibold text-white bg-[#C81E1E] hover:bg-[#A61717] rounded-lg transition-colors whitespace-nowrap"
              >
                Request Quotation
              </a>
              <a
                href="/become-a-distributor"
                onClick={(e) => go(e, '/become-a-distributor')}
                className="px-4 py-2 text-xs font-semibold text-white border border-slate-600 hover:border-slate-400 rounded-lg transition-colors whitespace-nowrap"
              >
                Distributor Registration
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-display text-sm font-semibold text-white">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/" onClick={(e) => go(e, '/')} className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  onClick={(e) => go(e, '/about')}
                  className="hover:text-white transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="/manufacturing-quality"
                  onClick={(e) => go(e, '/manufacturing-quality')}
                  className="hover:text-white transition-colors"
                >
                  Manufacturing & Quality
                </a>
              </li>
              <li>
                <a
                  href="/applications-solutions"
                  onClick={(e) => go(e, '/applications-solutions')}
                  className="hover:text-white transition-colors"
                >
                  Applications & Solutions
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => go(e, '/contact')}
                  className="hover:text-white transition-colors"
                >
                  Contact Us
                </a>
              </li>
              <li>
                <a
                  href="/privacy-policy"
                  onClick={(e) => go(e, '/privacy-policy')}
                  className="hover:text-white transition-colors"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="/admin"
                  onClick={(e) => go(e, '/admin')}
                  className="hover:text-white transition-colors text-slate-400"
                >
                  Staff Admin Portal
                </a>
              </li>
            </ul>
          </div>

          {/* Product Links */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-display text-sm font-semibold text-white">Cement Products</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="/products"
                  onClick={(e) => go(e, '/products')}
                  className="hover:text-white transition-colors"
                >
                  All Products Overview
                </a>
              </li>
              {products.map((p) => (
                <li key={p.slug}>
                  <a
                    href={`/products/${p.slug}`}
                    onClick={(e) => go(e, `/products/${p.slug}`)}
                    className="hover:text-white transition-colors"
                  >
                    {p.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-display text-sm font-semibold text-white">Contact Details</h3>
            <div className="space-y-2.5 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-red-400 mt-0.5 shrink-0" />
                <span className="text-slate-300 text-xs leading-relaxed whitespace-pre-line">
                  {companyInfo.registeredOfficeAddress}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-red-400 shrink-0" />
                <a
                  href={`mailto:${companyInfo.emailAddress}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {companyInfo.emailAddress}
                </a>
              </div>
            </div>

            {(companyInfo.socialLinks.linkedin ||
              companyInfo.socialLinks.facebook ||
              companyInfo.socialLinks.instagram ||
              companyInfo.socialLinks.twitter) && (
              <div className="pt-2 flex flex-wrap gap-3 text-xs">
                {companyInfo.socialLinks.linkedin && (
                  <a
                    href={companyInfo.socialLinks.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-400 hover:text-white underline"
                  >
                    LinkedIn
                  </a>
                )}
                {companyInfo.socialLinks.facebook && (
                  <a
                    href={companyInfo.socialLinks.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-400 hover:text-white underline"
                  >
                    Facebook
                  </a>
                )}
                {companyInfo.socialLinks.instagram && (
                  <a
                    href={companyInfo.socialLinks.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-400 hover:text-white underline"
                  >
                    Instagram
                  </a>
                )}
                {companyInfo.socialLinks.twitter && (
                  <a
                    href={companyInfo.socialLinks.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-400 hover:text-white underline"
                  >
                    X (Twitter)
                  </a>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© 2026 Concead Technologies Private Limited. All Rights Reserved.</p>
          <div className="flex items-center gap-4">
            <a href="/privacy-policy" onClick={(e) => go(e, '/privacy-policy')} className="hover:text-white">
              Privacy Policy
            </a>
            <span aria-hidden="true">·</span>
            <a href="/enquiry" onClick={(e) => go(e, '/enquiry')} className="hover:text-white">
              Request Quote
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="/become-a-distributor"
              onClick={(e) => go(e, '/become-a-distributor')}
              className="hover:text-white"
            >
              Become a Distributor
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
