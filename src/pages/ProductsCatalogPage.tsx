import React from 'react';
import { ArrowRight } from 'lucide-react';
import { usePageSeo, useSite } from '../context/SiteContext';
import { SafeImage } from '../components/BrandMark';

export const ProductsCatalogPage: React.FC = () => {
  const { products, navigate } = useSite();

  usePageSeo({
    title: 'Our Products | SAFE CEMENT – OPC 43, OPC 53, PPC & SAFE PLUS',
    description:
      'Explore the complete SAFE CEMENT range from Concead Technologies Private Limited: OPC 43 Grade Trade & Non-Trade, OPC 53 Grade, PPC Cement, and SAFE PLUS Cement.',
    canonicalPath: '/products',
  });

  return (
    <div className="bg-slate-50">
      <section className="bg-[#0B1F3B] text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-red-400">
            Product Portfolio
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight">
            SAFE CEMENT Product Range
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
            Five dedicated cement offerings formulated and supplied for residential builds,
            commercial structures, masonry, plastering, and institutional infrastructure projects.
          </p>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {products.map((product) => (
              <article
                key={product.slug}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col hover:border-[#1E40AF]/50 hover:shadow-md transition-all"
              >
                <div className="aspect-[4/3] bg-slate-100 p-5 flex items-center justify-center border-b border-slate-100">
                  <SafeImage
                    src={product.bagImageUrl}
                    alt={product.name}
                    fallbackTitle={product.name}
                    className="h-full w-auto object-contain"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-2.5">
                    <div className="text-xs font-medium text-slate-500">
                      {product.categoryLabel}
                    </div>
                    <h2 className="font-display text-xl font-bold text-[#0B1F3B]">{product.name}</h2>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {product.shortDescription}
                    </p>
                    <div className="pt-2 text-xs text-slate-500 space-y-1">
                      <div>
                        <span className="font-semibold text-slate-700">Packaging:</span>{' '}
                        {product.packaging}
                      </div>
                      <div>
                        <span className="font-semibold text-slate-700">Standard Ref:</span>{' '}
                        {product.bisStandard}
                      </div>
                    </div>
                  </div>

                  <div className="pt-2">
                    <div className="flex gap-2.5">
                      <button
                        type="button"
                        onClick={() => navigate(`/products/${product.slug}`)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-white bg-[#0B1F3B] hover:bg-[#15315B] rounded-lg cursor-pointer"
                      >
                        <span>View Details</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => navigate(`/enquiry?product=${encodeURIComponent(product.shortName)}`)}
                        className="px-4 py-2.5 text-sm font-semibold text-[#C81E1E] border border-[#C81E1E]/30 hover:bg-red-50 rounded-lg cursor-pointer"
                      >
                        Quote
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Quick Selection Matrix */}
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="px-6 py-5 border-b border-slate-200">
              <h2 className="font-display text-xl font-bold text-[#0B1F3B]">
                Product Selection Guide
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Compare SAFE CEMENT products by supply channel, applicable standard reference, and
                primary construction suitability.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs font-semibold text-slate-600 border-b border-slate-200">
                  <tr>
                    <th className="py-3.5 px-5">Product Name</th>
                    <th className="py-3.5 px-5">Supply Channel / Type</th>
                    <th className="py-3.5 px-5">Standard Reference</th>
                    <th className="py-3.5 px-5">Primary Suitability</th>
                    <th className="py-3.5 px-5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {products.map((p) => (
                    <tr key={p.slug} className="hover:bg-slate-50/70">
                      <td className="py-3.5 px-5 font-semibold text-[#0B1F3B] whitespace-nowrap">
                        {p.name}
                      </td>
                      <td className="py-3.5 px-5 text-slate-600">{p.categoryLabel}</td>
                      <td className="py-3.5 px-5 text-slate-600 font-mono-tabular text-xs">
                        {p.bisStandard}
                      </td>
                      <td className="py-3.5 px-5 text-slate-600">
                        {p.typicalApplications.slice(0, 3).join(', ')}
                      </td>
                      <td className="py-3.5 px-5 text-right">
                        <button
                          type="button"
                          onClick={() => navigate(`/products/${p.slug}`)}
                          className="text-xs font-semibold text-[#1E40AF] hover:underline cursor-pointer whitespace-nowrap"
                        >
                          Open Page
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
