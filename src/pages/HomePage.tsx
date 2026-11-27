import React from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Award,
  Building2,
  CheckSquare,
  Handshake,
  Layers,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { usePageSeo, useSite } from '../context/SiteContext';
import { SafeImage } from '../components/BrandMark';
import { EnquiryForm } from '../components/EnquiryForm';

export const HomePage: React.FC = () => {
  const { products, homeBanners, companyInfo, navigate } = useSite();

  usePageSeo({
    title: 'SAFE CEMENT | Concead Technologies Private Limited – Building Strength. Creating Trust.',
    description:
      'Discover OPC 43 Grade, OPC 53 Grade, PPC, and SAFE PLUS Cement from Concead Technologies Private Limited for residential, commercial, and infrastructure projects.',
    canonicalPath: '/',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: companyInfo.companyName,
      brand: { '@type': 'Brand', name: companyInfo.brandName },
      email: companyInfo.emailAddress,
      telephone: companyInfo.officialMobile,
      areaServed: 'IN',
    },
  });

  const whyChooseItems = [
    {
      icon: ShieldCheck,
      title: 'Commitment to Quality',
      description:
        'Disciplined batch verification and adherence to applicable Indian Standards across every product line.',
    },
    {
      icon: Layers,
      title: 'Comprehensive Product Range',
      description:
        'OPC 43 Trade, OPC 43 Non-Trade, OPC 53 Grade, PPC, and SAFE PLUS formulations tailored to project needs.',
    },
    {
      icon: Users,
      title: 'Customer-Focused Service',
      description:
        'Responsive order coordination for homeowners, contractors, RMC producers, and infrastructure teams.',
    },
    {
      icon: Building2,
      title: 'Construction Solutions',
      description:
        'Technical guidance on grade selection, mix application, and site curing practices for durable structures.',
    },
    {
      icon: Handshake,
      title: 'Distributor & Dealer Support',
      description:
        'Structured trade channel onboarding, transparent pricing, and dependable regional dispatch schedules.',
    },
    {
      icon: Award,
      title: 'Professional Business Approach',
      description:
        'Operated by Concead Technologies Private Limited with clear commercial documentation and integrity.',
    },
  ];

  const mapSlugToOption = (slug: string) => {
    switch (slug) {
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
  };

  return (
    <div>
      {/* 1. Full-Width Industrial Hero Banner */}
      <section className="relative bg-[#071326] text-white overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src={homeBanners.heroImageUrl}
            alt="SAFE CEMENT industrial cement manufacturing facility"
            fallbackTitle="SAFE CEMENT Manufacturing Facility"
            className="w-full h-full object-cover object-center opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#071326]/95 via-[#0B1F3B]/80 to-[#0B1F3B]/40" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl space-y-6"
          >
            <div className="flex items-center gap-3 text-xs sm:text-sm font-medium text-slate-300 tracking-wide">
              <span>{companyInfo.companyName}</span>
              <span aria-hidden="true">·</span>
              <span>India Building Materials</span>
            </div>

            <div className="space-y-3">
              <div className="font-display font-extrabold text-sm sm:text-base tracking-[0.18em] uppercase text-[#EF4444]">
                {homeBanners.heroBrandTitle}
              </div>
              <h1
                className="font-display font-extrabold tracking-tight text-white leading-[1.08]"
                style={{ fontSize: 'clamp(2.25rem, 4.5vw, 3.75rem)' }}
              >
                {homeBanners.heroHeadline}
              </h1>
            </div>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
              {homeBanners.heroSupportingText}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => navigate('/products')}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#C81E1E] hover:bg-[#A61717] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Explore Our Products</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate('/enquiry')}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#0B1F3B] bg-white hover:bg-slate-100 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Get Best Quote</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('/become-a-distributor')}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white border border-slate-400 hover:border-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Become a Distributor</span>
              </button>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Channel Strip below Hero */}
        <div className="relative bg-[#0B1F3B]/90 border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 grid grid-cols-2 lg:grid-cols-4 gap-4 text-xs sm:text-sm text-slate-200">
            <div className="flex items-center gap-2.5">
              <CheckSquare className="w-4 h-4 text-red-400 shrink-0" />
              <span>Trade & Non-Trade Supply</span>
            </div>
            <div className="flex items-center gap-2.5">
              <CheckSquare className="w-4 h-4 text-red-400 shrink-0" />
              <span>OPC 43, OPC 53, PPC & SAFE PLUS</span>
            </div>
            <div className="flex items-center gap-2.5">
              <CheckSquare className="w-4 h-4 text-red-400 shrink-0" />
              <span>Bulk & Project Dispatch</span>
            </div>
            <div className="flex items-center gap-2.5">
              <CheckSquare className="w-4 h-4 text-red-400 shrink-0" />
              <span>Pan-India Dealer Enquiries</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. About Company Preview */}
      <section className="py-16 lg:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#C81E1E]">
                About Concead Technologies Private Limited
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B1F3B] tracking-tight">
                Dependable Cement Solutions Built for Indian Construction
              </h2>
              <p className="text-slate-600 leading-relaxed">
                Operating under the <strong className="text-slate-900">SAFE CEMENT</strong> brand,
                Concead Technologies Private Limited serves cement distributors, retail dealers,
                builders, infrastructure contractors, and individual homebuilders with dependable
                product grades and responsive commercial service.
              </p>
              <p className="text-slate-600 leading-relaxed">
                From general masonry and residential plastering to high-grade reinforced concrete
                structures and institutional project procurement, our portfolio is organized around
                product consistency, transparent communication, and reliable logistics.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => navigate('/about')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0B1F3B] hover:bg-[#15315B] rounded-lg transition-colors cursor-pointer"
                >
                  <span>Know More About Us</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[300px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                <SafeImage
                  src={homeBanners.infrastructureImageUrl}
                  alt="Modern reinforced concrete highway bridge and infrastructure"
                  fallbackTitle="SAFE CEMENT Infrastructure Applications"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Our Cement Products */}
      <section className="py-16 lg:py-24 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#C81E1E]">
                Our Product Portfolio
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B1F3B] tracking-tight">
                Engineered Cement Grades for Every Build
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                Select from Trade, Non-Trade, High-Strength OPC, Portland Pozzolana Cement, and
                our specialized SAFE PLUS offering.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/products')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E40AF] hover:text-[#0B1F3B] cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Compare All Products</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <article
                key={product.slug}
                className="group bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col transition-all duration-200 hover:border-[#1E40AF]/50 hover:shadow-md"
              >
                <div className="aspect-[4/3] bg-slate-100 overflow-hidden border-b border-slate-100 flex items-center justify-center p-4">
                  <SafeImage
                    src={product.bagImageUrl}
                    alt={`${product.name} 50kg bag`}
                    fallbackTitle={product.name}
                    className="h-full w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-2">
                    <div className="text-xs text-slate-500 font-medium">
                      {product.categoryLabel}
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#0B1F3B] leading-snug">
                      {product.name}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {product.shortDescription}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => navigate(`/products/${product.slug}`)}
                      className="flex-1 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#0B1F3B] border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                    >
                      View Details
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        navigate(
                          `/enquiry?product=${encodeURIComponent(mapSlugToOption(product.slug))}`
                        )
                      }
                      className="flex-1 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#C81E1E] hover:bg-[#A61717] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Enquire Now
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Choose SAFE CEMENT? */}
      <section className="py-16 lg:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-2">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#C81E1E]">
              Core Strengths
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B1F3B] tracking-tight">
              Why Choose SAFE CEMENT?
            </h2>
            <p className="text-slate-600">
              Built around dependable material standards, responsive logistics, and enduring
              channel partnerships.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10 pt-2">
            {whyChooseItems.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="pt-6 border-t border-slate-200 space-y-3"
                >
                  <div className="w-10 h-10 rounded-lg bg-slate-100 text-[#0B1F3B] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#0B1F3B]">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Distributor Opportunity Section */}
      <section className="bg-[#0B1F3B] text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <div className="text-xs font-semibold uppercase tracking-wider text-red-400">
              Channel Partnership Opportunity
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
              {homeBanners.distributorHeadline}
            </h2>
            <p className="text-slate-300 text-base leading-relaxed">
              {homeBanners.distributorSupportingText}
            </p>
          </div>
          <div className="flex flex-wrap gap-3.5 shrink-0">
            <button
              type="button"
              onClick={() => navigate('/become-a-distributor')}
              className="px-6 py-3.5 text-sm font-semibold text-white bg-[#C81E1E] hover:bg-[#A61717] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              Apply for Distributorship
            </button>
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="px-6 py-3.5 text-sm font-semibold text-white border border-slate-400 hover:border-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              Contact Sales Team
            </button>
          </div>
        </div>
      </section>

      {/* 6. Quick Enquiry Form */}
      <section className="py-16 lg:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#C81E1E]">
                Direct Sales Desk
              </div>
              <h2 className="font-display text-3xl font-bold text-[#0B1F3B] tracking-tight">
                Request a Quick Cement Quotation
              </h2>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                Need pricing for residential construction, dealer stocking, or bulk project supply
                in INR (₹)? Submit your requirement below and receive a reference number immediately.
              </p>

              <div className="rounded-xl overflow-hidden border border-slate-200 bg-white">
                <div className="aspect-[16/10] bg-slate-100">
                  <SafeImage
                    src={homeBanners.qualityLabImageUrl}
                    alt="SAFE CEMENT quality assurance testing"
                    fallbackTitle="Quality Testing Desk"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 space-y-1.5">
                  <div className="font-display font-bold text-sm text-[#0B1F3B]">
                    Verified Quality & Commercial Clarity
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Every enquiry is logged with a unique tracking ID and routed directly to our
                    commercial team for transparent INR (₹) quotations.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <EnquiryForm
                variant="quick"
                source="home_quick"
                heading="Quick Enquiry Form"
                subheading="Fill in your project or dealership requirements below."
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
