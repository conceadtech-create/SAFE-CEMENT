import React from 'react';
import { ArrowRight, Building2, CheckCircle2, Compass, ShieldCheck } from 'lucide-react';
import { usePageSeo, useSite } from '../context/SiteContext';
import { SafeImage } from '../components/BrandMark';

export const AboutPage: React.FC = () => {
  const { companyInfo, homeBanners, navigate } = useSite();

  usePageSeo({
    title: 'About Us | SAFE CEMENT – Concead Technologies Private Limited',
    description:
      'Learn about Concead Technologies Private Limited and the SAFE CEMENT brand, our commitment to product quality, customer service, and construction materials supply in India.',
    canonicalPath: '/about',
  });

  const customerGroups = [
    'Authorized Cement Distributors & Regional Stockists',
    'Retail Building Material Dealers',
    'Civil Contractors & Engineering Firms',
    'Commercial & Residential Builders',
    'Infrastructure & Institutional Developers',
    'Individual Homebuilders',
  ];

  return (
    <div className="bg-slate-50">
      {/* Header Banner */}
      <section className="bg-[#0B1F3B] text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-red-400">
            Corporate Profile
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight max-w-3xl">
            About {companyInfo.companyName}
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
            Operating the <strong className="text-white">SAFE CEMENT</strong> brand with a focus
            on consistent building material quality, transparent trade relationships, and dependable
            delivery across India.
          </p>
        </div>
      </section>

      {/* Main Overview */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3B]">
              Building Strength. Creating Trust.
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Concead Technologies Private Limited is a cement and building materials company
              committed to delivering reliable cement products tailored to the practical needs of
              modern Indian construction. Under our flagship brand, <strong>SAFE CEMENT</strong>,
              we supply Ordinary Portland Cement (OPC 43 Grade Trade & Non-Trade, OPC 53 Grade),
              Portland Pozzolana Cement (PPC), and our specialized SAFE PLUS Cement portfolio.
            </p>
            <p className="text-slate-600 leading-relaxed">
              We believe trust in construction materials is earned through consistent product
              quality, honest technical communication, and disciplined service execution—never
              through exaggerated claims. Every dispatch and channel partnership is backed by
              transparent documentation and accessible commercial support.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3">
              <div className="p-5 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                <ShieldCheck className="w-6 h-6 text-[#C81E1E]" />
                <h3 className="font-display font-bold text-[#0B1F3B]">Quality Discipline</h3>
                <p className="text-xs sm:text-sm text-slate-600">
                  Focused on standards-aligned cement grades and accurate batch documentation.
                </p>
              </div>
              <div className="p-5 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                <Compass className="w-6 h-6 text-[#1E40AF]" />
                <h3 className="font-display font-bold text-[#0B1F3B]">Channel Reliability</h3>
                <p className="text-xs sm:text-sm text-slate-600">
                  Dedicated Trade dealer network and streamlined Non-Trade institutional supply.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[320px] rounded-xl overflow-hidden border border-slate-200">
              <SafeImage
                src={homeBanners.heroImageUrl}
                alt="SAFE CEMENT industrial operations"
                fallbackTitle="Concead Technologies Private Limited"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Who We Serve */}
      <section className="py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C81E1E]">
              <Building2 className="w-4 h-4" />
              <span>Markets & Customers</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3B]">
              Serving Every Link in the Construction Value Chain
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Whether supplying retail bags through district dealers or bulk project orders to
              infrastructure contractors, our commercial desk aligns delivery and documentation to
              your exact project schedule.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => navigate('/products')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0B1F3B] hover:bg-[#15315B] rounded-lg cursor-pointer"
              >
                <span>Explore Products</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate('/become-a-distributor')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0B1F3B] border border-slate-300 bg-white hover:bg-slate-50 rounded-lg cursor-pointer"
              >
                <span>Become a Distributor</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {customerGroups.map((group) => (
              <div
                key={group}
                className="flex items-start gap-3 p-4 bg-white border border-slate-200 rounded-xl"
              >
                <CheckCircle2 className="w-5 h-5 text-[#1E40AF] shrink-0 mt-0.5" />
                <span className="text-sm font-medium text-slate-800">{group}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
