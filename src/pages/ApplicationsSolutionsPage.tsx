import React from 'react';
import { ArrowRight, Building, Home, Landmark, Layers, Wrench } from 'lucide-react';
import { usePageSeo, useSite } from '../context/SiteContext';
import { SafeImage } from '../components/BrandMark';

export const ApplicationsSolutionsPage: React.FC = () => {
  const { homeBanners, navigate } = useSite();

  usePageSeo({
    title: 'Applications & Construction Solutions | SAFE CEMENT',
    description:
      'Explore construction applications for SAFE CEMENT OPC 43, OPC 53, PPC, and SAFE PLUS across residential, commercial, masonry, precast, and infrastructure projects.',
    canonicalPath: '/applications-solutions',
  });

  const solutions = [
    {
      icon: Home,
      title: 'Residential Construction & Homebuilding',
      recommended: [
        { label: 'OPC 43 Grade – Trade', slug: 'opc-43-grade-trade' },
        { label: 'SAFE CEMENT PPC', slug: 'ppc-cement' },
      ],
      summary:
        'Individual homes, villas, and low-to-mid-rise housing require balanced workability for masonry, flooring, plastering, and general RCC slabs.',
      considerations:
        'Use OPC 43 Grade for versatile everyday structural and general work, or PPC for smooth plastering, brick/block masonry, and long-term durability with 10–14 day wet curing.',
    },
    {
      icon: Building,
      title: 'Structural RCC, Columns, Beams & Slabs',
      recommended: [
        { label: 'OPC 53 Grade', slug: 'opc-53-grade' },
        { label: 'OPC 43 Grade – Non-Trade', slug: 'opc-43-grade-non-trade' },
      ],
      summary:
        'Multi-storey commercial frames, foundations, and structural beams demand specified compressive strength classifications and disciplined water-cement ratios.',
      considerations:
        'Select OPC 53 Grade where structural mix designs specify higher early and 28-day cement strength. Initiate continuous wet curing promptly after concrete setting.',
    },
    {
      icon: Landmark,
      title: 'Infrastructure, Highways & Institutional Projects',
      recommended: [
        { label: 'OPC 53 Grade', slug: 'opc-53-grade' },
        { label: 'OPC 43 Grade – Non-Trade', slug: 'opc-43-grade-non-trade' },
      ],
      summary:
        'Bridges, culverts, industrial floors, institutional campuses, and public civil works rely on consistent bulk supply and scheduled site dispatches.',
      considerations:
        'Institutional and bulk buyers can procure via our Non-Trade channel with project-specific scheduling and batch test documentation.',
    },
    {
      icon: Wrench,
      title: 'Masonry, Plastering, Flooring & Renovations',
      recommended: [
        { label: 'SAFE CEMENT PPC', slug: 'ppc-cement' },
        { label: 'OPC 43 Grade – Trade', slug: 'opc-43-grade-trade' },
      ],
      summary:
        'Wall plastering, AAC/clay brick masonry, screed flooring, and repair jobs benefit from cohesive mortar mixes with low bleeding and minimal shrinkage.',
      considerations:
        'Avoid overly rich cement-to-sand ratios for plastering and maintain shaded moist curing for at least 7 days.',
    },
    {
      icon: Layers,
      title: 'Precast Concrete Components & RMC Plants',
      recommended: [
        { label: 'OPC 53 Grade', slug: 'opc-53-grade' },
        { label: 'OPC 43 Grade – Non-Trade', slug: 'opc-43-grade-non-trade' },
      ],
      summary:
        'Paver blocks, precast kerbstones, hollow-core slabs, pipes, and ready-mix concrete plants require predictable setting times and uniform fineness.',
      considerations:
        'Verify trial mix proportions against project concrete grade targets (M25–M50+) and ambient curing conditions.',
    },
  ];

  return (
    <div className="bg-slate-50">
      <section className="bg-[#0B1F3B] text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-red-400">
            Engineering Guidance
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight">
            Applications & Construction Solutions
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-3xl leading-relaxed">
            Matching the right cement grade and curing discipline to every stage of residential,
            commercial, and civil infrastructure construction.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="rounded-xl overflow-hidden border border-slate-200 bg-white grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6 aspect-[16/10] lg:aspect-auto bg-slate-100">
              <SafeImage
                src={homeBanners.infrastructureImageUrl}
                alt="Infrastructure concrete bridge and highway project"
                fallbackTitle="Civil Infrastructure Solutions"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-6 p-8 lg:p-10 flex flex-col justify-center space-y-4">
              <h2 className="font-display text-2xl font-bold text-[#0B1F3B]">
                Grade Selection & Site Best Practices
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Cement performance on site depends equally on choosing the appropriate grade and
                following sound batching, compaction, water-cement ratio, and wet-curing practices.
                Always follow your structural consultant&apos;s mix design for load-bearing RCC
                members.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => navigate('/enquiry')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#C81E1E] hover:bg-[#A61717] rounded-lg cursor-pointer"
                >
                  <span>Consult Our Sales Team</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {solutions.map((sol) => {
              const Icon = sol.icon;
              return (
                <div
                  key={sol.title}
                  className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7 space-y-4 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="w-10 h-10 rounded-lg bg-slate-100 text-[#0B1F3B] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#0B1F3B]">{sol.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{sol.summary}</p>
                    <p className="text-xs text-slate-500 leading-relaxed pt-2 border-t border-slate-100">
                      <strong className="text-slate-700">Site Consideration:</strong>{' '}
                      {sol.considerations}
                    </p>
                  </div>

                  <div className="pt-3 flex flex-wrap gap-2">
                    {sol.recommended.map((rec) => (
                      <button
                        key={rec.slug}
                        type="button"
                        onClick={() => navigate(`/products/${rec.slug}`)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#0B1F3B] bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer transition-colors"
                      >
                        <span>{rec.label}</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
