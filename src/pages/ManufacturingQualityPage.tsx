import React from 'react';
import { Beaker, ClipboardCheck, Cog, Layers, PackageCheck, Truck } from 'lucide-react';
import { usePageSeo, useSite } from '../context/SiteContext';
import { SafeImage } from '../components/BrandMark';

export const ManufacturingQualityPage: React.FC = () => {
  const { manufacturingInfo, homeBanners, navigate } = useSite();

  usePageSeo({
    title: 'Manufacturing & Quality Control | SAFE CEMENT – Concead Technologies',
    description:
      'Review the manufacturing overview, raw material selection, grinding and blending controls, laboratory testing, packaging, and dispatch logistics for SAFE CEMENT.',
    canonicalPath: '/manufacturing-quality',
  });

  const stageIcons = [Layers, ClipboardCheck, Cog, Cog, Beaker, PackageCheck, Truck];

  return (
    <div className="bg-slate-50">
      {/* Header */}
      <section className="bg-[#0B1F3B] text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-red-400">
            Operations & Quality Assurance
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight">
            Manufacturing & Quality Control
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-3xl leading-relaxed">
            {manufacturingInfo.overviewNote}
          </p>
        </div>
      </section>

      {/* Facility & Editable Verified Capabilities */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6">
            <div className="h-full min-h-[320px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              <SafeImage
                src={homeBanners.qualityLabImageUrl}
                alt="Cement physical and compressive strength testing laboratory"
                fallbackTitle="SAFE CEMENT Quality Laboratory"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3B]">
              Verified Facility & Testing Profile
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              The fields below are editable directly by authorized Concead Technologies Private
              Limited administrators in the Admin Dashboard so only verified facility, laboratory,
              and certification details are published.
            </p>

            <div className="space-y-4">
              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50">
                <div className="text-xs font-semibold text-slate-500">Plant / Unit Location</div>
                <div className="mt-1 text-sm font-medium text-[#0B1F3B]">
                  {manufacturingInfo.plantLocation}
                </div>
              </div>
              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50">
                <div className="text-xs font-semibold text-slate-500">
                  Manufacturing & Grinding Capabilities
                </div>
                <div className="mt-1 text-sm font-medium text-[#0B1F3B]">
                  {manufacturingInfo.manufacturingCapabilities}
                </div>
              </div>
              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50">
                <div className="text-xs font-semibold text-slate-500">Laboratory Facilities</div>
                <div className="mt-1 text-sm font-medium text-[#0B1F3B]">
                  {manufacturingInfo.laboratoryFacilities}
                </div>
              </div>
              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50">
                <div className="text-xs font-semibold text-slate-500">
                  Verified Quality Certifications / Licenses
                </div>
                <div className="mt-1 text-sm font-medium text-[#0B1F3B]">
                  {manufacturingInfo.qualityCertifications}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7-Stage Process Pipeline */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3B]">
              Process & Quality Workflow
            </h2>
            <p className="text-sm text-slate-600">
              Stage-by-stage overview covering raw material inspection through dispatch logistics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {manufacturingInfo.stages.map((stage, index) => {
              const Icon = stageIcons[index % stageIcons.length];
              return (
                <div
                  key={stage.id}
                  className="bg-white border border-slate-200 rounded-xl p-6 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-lg bg-slate-100 text-[#0B1F3B] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs text-slate-500 font-medium">
                      {stage.controlledByCompany ? 'Controlled Stage' : 'External Partner'}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#0B1F3B]">{stage.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{stage.summary}</p>
                  {stage.editableDetails && (
                    <p className="text-xs text-slate-500 pt-2 border-t border-slate-100">
                      {stage.editableDetails}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="bg-[#0B1F3B] text-white rounded-xl p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <h3 className="font-display text-xl font-bold">
                Require Batch Test Certificates or Bulk Supply Coordination?
              </h3>
              <p className="text-sm text-slate-300">
                Contact our technical sales team for batch documentation and project dispatch
                schedules.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/enquiry')}
              className="px-6 py-3 text-sm font-semibold text-white bg-[#C81E1E] hover:bg-[#A61717] rounded-lg cursor-pointer whitespace-nowrap shrink-0"
            >
              Request Quotation
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
