import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Info,
  Package,
} from 'lucide-react';
import { usePageSeo, useSite } from '../context/SiteContext';
import { SafeImage } from '../components/BrandMark';
import { EnquiryForm } from '../components/EnquiryForm';

interface ProductDetailPageProps {
  slug: string;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ slug }) => {
  const { products, companyInfo, navigate } = useSite();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [showBulkForm, setShowBulkForm] = useState(false);

  const product = useMemo(
    () => products.find((p) => p.slug === slug) || products[0],
    [products, slug]
  );

  const relatedProducts = useMemo(
    () => products.filter((p) => p.slug !== product.slug).slice(0, 3),
    [products, product.slug]
  );

  const enquiryOptionLabel = useMemo(() => {
    switch (product.slug) {
      case 'opc-43-grade-trade':
        return 'OPC 43 Grade Trade';
      case 'opc-43-grade-non-trade':
        return 'OPC 43 Grade Non-Trade';
      case 'opc-53-grade':
        return 'OPC 53 Grade';
      case 'ppc-cement':
        return 'PPC Cement';
      default:
        return 'SAFE PLUS Cement';
    }
  }, [product.slug]);

  usePageSeo({
    title: `${product.name} | SAFE CEMENT – Concead Technologies Private Limited`,
    description: product.overview.slice(0, 155),
    canonicalPath: `/products/${product.slug}`,
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.name,
      description: product.overview,
      brand: {
        '@type': 'Brand',
        name: companyInfo.brandName,
      },
      manufacturer: {
        '@type': 'Organization',
        name: companyInfo.companyName,
      },
      category: product.categoryLabel,
    },
  });

  const isNonTrade = product.slug === 'opc-43-grade-non-trade';

  return (
    <div className="bg-slate-50">
      {/* 1. Product Hero Banner */}
      <section className="bg-[#0B1F3B] text-white py-12 lg:py-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <nav className="flex items-center gap-2 text-xs text-slate-300" aria-label="Breadcrumb">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigate('/');
              }}
              className="hover:text-white"
            >
              Home
            </a>
            <span aria-hidden="true">/</span>
            <a
              href="/products"
              onClick={(e) => {
                e.preventDefault();
                navigate('/products');
              }}
              className="hover:text-white"
            >
              Products
            </a>
            <span aria-hidden="true">/</span>
            <span className="text-white font-medium">{product.shortName}</span>
          </nav>

          <div className="text-xs font-semibold uppercase tracking-wider text-red-400 pt-2">
            {product.categoryLabel}
          </div>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            {product.name}
          </h1>
          <p className="text-slate-300 max-w-3xl text-base leading-relaxed">
            {product.shortDescription}
          </p>
        </div>
      </section>

      {/* 2. Bag Showcase & Product Overview */}
      <section className="py-12 lg:py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Large Cement Bag Image */}
          <div className="lg:col-span-5 bg-slate-100 border border-slate-200 rounded-xl p-8 flex items-center justify-center aspect-[4/4]">
            <SafeImage
              src={product.bagImageUrl}
              alt={`${product.name} cement bag`}
              fallbackTitle={product.name}
              className="max-h-[420px] w-auto object-contain"
            />
          </div>

          {/* Overview & Primary Actions */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <h2 className="font-display text-2xl font-bold text-[#0B1F3B]">Product Overview</h2>
              <p className="text-slate-700 leading-relaxed text-base">{product.overview}</p>
            </div>

            {product.channelNote && (
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3">
                <Info className="w-5 h-5 text-[#1E40AF] shrink-0 mt-0.5" />
                <p className="text-sm text-slate-700 leading-relaxed">{product.channelNote}</p>
              </div>
            )}

            {product.isEditablePlaceholder && (
              <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-3">
                <Info className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                <div className="text-sm text-amber-900 space-y-1">
                  <div className="font-semibold">
                    Company-Editable Specification Section
                  </div>
                  <p className="text-xs leading-relaxed">
                    Authorized staff can enter verified composition, strength grade, technical
                    standards, and approved applications for SAFE PLUS Cement in the Admin
                    Dashboard without altering code.
                  </p>
                </div>
              </div>
            )}

            {/* Packaging & Standard Metadata */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50">
                <div className="text-xs font-semibold text-slate-500 flex items-center gap-1.5">
                  <Package className="w-3.5 h-3.5" />
                  <span>Available Packaging</span>
                </div>
                <div className="mt-1 text-sm font-semibold text-[#0B1F3B]">
                  {product.packaging}
                </div>
              </div>
              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50">
                <div className="text-xs font-semibold text-slate-500">Standard Reference</div>
                <div className="mt-1 text-sm font-semibold text-[#0B1F3B]">
                  {product.bisStandard}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  setShowBulkForm(true);
                  setTimeout(() => {
                    document.getElementById('product-quote-section')?.scrollIntoView({
                      behavior: 'smooth',
                    });
                  }, 60);
                }}
                className="px-6 py-3.5 text-sm font-semibold text-white bg-[#C81E1E] hover:bg-[#A61717] rounded-lg transition-colors cursor-pointer"
              >
                {isNonTrade ? 'Request Bulk Pricing' : 'Request Bulk Quotation'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Key Characteristics, Typical Applications & Product Benefits */}
      <section className="py-12 lg:py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-[#0B1F3B]">Key Characteristics</h2>
            <ul className="space-y-3">
              {product.keyCharacteristics.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-[#1E40AF] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-[#0B1F3B]">Typical Applications</h2>
            <ul className="space-y-3">
              {product.typicalApplications.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-[#C81E1E] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-[#0B1F3B]">Product Benefits</h2>
            <ul className="space-y-3">
              {product.benefits.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 4. Technical Specifications & Curing Guidance */}
      <section className="py-12 lg:py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-2">
            <h2 className="font-display text-2xl font-bold text-[#0B1F3B]">
              Technical Specifications & Standard References
            </h2>
            <p className="text-sm text-slate-600 max-w-3xl">
              Standard parameter limits are referenced from applicable Indian Standards.
            </p>
          </div>

          <div className="border border-slate-200 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                  <tr>
                    <th className="py-3.5 px-5">Parameter</th>
                    <th className="py-3.5 px-5">Standard Reference</th>
                    <th className="py-3.5 px-5">Standard Requirement</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {product.specs.map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/70">
                      <td className="py-3.5 px-5 font-medium text-[#0B1F3B]">{row.parameter}</td>
                      <td className="py-3.5 px-5 text-slate-600 font-mono-tabular text-xs">
                        {row.standardRef}
                      </td>
                      <td className="py-3.5 px-5 text-slate-700 tabular-nums">{row.requirement}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {product.curingGuidance && (
            <div className="p-6 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <h3 className="font-display font-bold text-base text-[#0B1F3B]">
                Recommended Usage & Curing Guidance
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">{product.curingGuidance}</p>
            </div>
          )}
        </div>
      </section>

      {/* 5. Inline Bulk Quotation Form */}
      <section id="product-quote-section" className="py-12 lg:py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-center space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3B]">
              {showBulkForm || isNonTrade
                ? `Request Quotation for ${product.shortName}`
                : `Enquire About ${product.shortName}`}
            </h2>
            <p className="text-sm text-slate-600">
              Share your required MT or bag quantity and delivery city for an official INR (₹)
              quotation.
            </p>
          </div>
          <EnquiryForm
            variant="full"
            defaultProduct={enquiryOptionLabel}
            source={`product_${product.slug}`}
          />
        </div>
      </section>

      {/* 6. FAQs & Related Products */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* FAQs */}
          <div className="lg:col-span-6 space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#0B1F3B]">
              Frequently Asked Questions
            </h2>
            <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
              {product.faqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={idx} className="bg-white">
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50 cursor-pointer"
                    >
                      <span className="font-semibold text-sm text-[#0B1F3B]">{faq.question}</span>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-slate-500 shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
                      )}
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Related Products */}
          <div className="lg:col-span-6 space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#0B1F3B]">
              Related SAFE CEMENT Products
            </h2>
            <div className="space-y-3">
              {relatedProducts.map((rel) => (
                <div
                  key={rel.slug}
                  className="p-4 border border-slate-200 rounded-xl flex items-center gap-4 hover:border-[#1E40AF]/50 transition-colors"
                >
                  <div className="w-16 h-16 bg-slate-100 rounded-lg p-1.5 flex items-center justify-center shrink-0">
                    <SafeImage
                      src={rel.bagImageUrl}
                      alt={rel.name}
                      fallbackTitle={rel.shortName}
                      className="h-full w-auto object-contain"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display font-bold text-sm text-[#0B1F3B] truncate">
                      {rel.name}
                    </h3>
                    <p className="text-xs text-slate-600 line-clamp-2 mt-0.5">
                      {rel.shortDescription}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate(`/products/${rel.slug}`)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E40AF] hover:underline shrink-0 cursor-pointer"
                  >
                    <span>View</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
