import React, { useState } from 'react';
import { CheckCircle2, Handshake, Loader2, ShieldCheck, Truck } from 'lucide-react';
import { INDIAN_STATES } from '../data/defaults';
import { usePageSeo, useSite } from '../context/SiteContext';

export const DistributorPage: React.FC = () => {
  const { navigate } = useSite();

  usePageSeo({
    title: 'Become a Distributor | SAFE CEMENT – Concead Technologies Private Limited',
    description:
      'Apply to become an authorized SAFE CEMENT distributor or dealer in India. Submit your firm details, monthly capacity, and warehouse availability online.',
    canonicalPath: '/become-a-distributor',
  });

  const [applicantName, setApplicantName] = useState('');
  const [firmName, setFirmName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [email, setEmail] = useState('');
  const [gstNumber, setGstNumber] = useState('');
  const [state, setState] = useState('Maharashtra');
  const [district, setDistrict] = useState('');
  const [city, setCity] = useState('');
  const [businessAddress, setBusinessAddress] = useState('');
  const [existingBusinessType, setExistingBusinessType] = useState('Cement & Building Materials Dealer');
  const [currentBrands, setCurrentBrands] = useState('');
  const [estimatedMonthlyCapacityMt, setEstimatedMonthlyCapacityMt] = useState('');
  const [warehouseAvailability, setWarehouseAvailability] = useState('Owned Warehouse Available');
  const [investmentCapacity, setInvestmentCapacity] = useState('');
  const [additionalRemarks, setAdditionalRemarks] = useState('');
  const [consentAccepted, setConsentAccepted] = useState(true);
  const [honeypot, setHoneypot] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const res = await fetch('/api/distributors', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          applicantName,
          firmName,
          mobileNumber,
          whatsappNumber,
          email,
          gstNumber,
          state,
          district,
          city,
          businessAddress,
          existingBusinessType,
          currentBrands,
          estimatedMonthlyCapacityMt,
          warehouseAvailability,
          investmentCapacity,
          additionalRemarks,
          consentAccepted,
          website_url: honeypot,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Could not submit application. Please check all required fields.');
      } else {
        setSubmittedRef(data.referenceNumber);
      }
    } catch {
      setErrorMsg('Network error occurred while submitting your application.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-slate-50">
      {/* Header */}
      <section className="bg-[#0B1F3B] text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-red-400">
            Channel Partner Program
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight">
            Become an Authorized SAFE CEMENT Distributor
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
            Interested in growing your cement distribution business? Submit your business details
            and our team will review your enquiry.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Benefits Column */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
              <h2 className="font-display text-lg font-bold text-[#0B1F3B]">
                Why Partner With SAFE CEMENT
              </h2>
              <div className="space-y-4 text-sm text-slate-600">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-[#C81E1E] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-[#0B1F3B]">Complete Grade Portfolio</div>
                    <p className="text-xs mt-0.5">
                      Supply OPC 43 Trade, OPC 53, PPC, and SAFE PLUS across retail and contractor
                      segments.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Truck className="w-5 h-5 text-[#1E40AF] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-[#0B1F3B]">Reliable Dispatch Planning</div>
                    <p className="text-xs mt-0.5">
                      Coordinated truck scheduling and clear commercial billing in INR (₹).
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Handshake className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-[#0B1F3B]">Dedicated Channel Desk</div>
                    <p className="text-xs mt-0.5">
                      Direct communication with Concead Technologies Private Limited territory
                      managers.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-8">
            {submittedRef ? (
              <div className="bg-white border border-slate-200 rounded-xl p-8 space-y-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-8 h-8 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <h2 className="font-display text-2xl font-bold text-[#0B1F3B]">
                      Distributor Application Submitted
                    </h2>
                    <p className="text-sm text-slate-600 mt-1">
                      Thank you, <span className="font-semibold text-slate-900">{applicantName}</span>{' '}
                      ({firmName}). Our channel development team has received your registration
                      request.
                    </p>
                  </div>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                  <div className="text-xs text-slate-500 font-medium">
                    Application Reference Number
                  </div>
                  <div className="font-mono-tabular text-xl font-bold text-[#0B1F3B] mt-0.5">
                    {submittedRef}
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => navigate('/')}
                    className="px-5 py-2.5 text-sm font-semibold text-[#0B1F3B] border border-slate-300 rounded-lg hover:bg-slate-50 cursor-pointer"
                  >
                    Back to Home
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5"
              >
                <div className="pb-2 border-b border-slate-100">
                  <h2 className="font-display text-xl font-bold text-[#0B1F3B]">
                    Distributor Application Form
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">
                    Please provide accurate business details for territory evaluation.
                  </p>
                </div>

                <div className="hidden" aria-hidden="true">
                  <input
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800 font-medium"
                  >
                    {errorMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Applicant Name <span className="text-[#C81E1E]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={applicantName}
                      onChange={(e) => setApplicantName(e.target.value)}
                      placeholder="Proprietor / Partner / Director Name"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:border-[#1E40AF] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Firm / Company Name <span className="text-[#C81E1E]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={firmName}
                      onChange={(e) => setFirmName(e.target.value)}
                      placeholder="Registered trading entity name"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:border-[#1E40AF] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Mobile Number <span className="text-[#C81E1E]">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value)}
                      placeholder="+91 98XXXXXXXX"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:border-[#1E40AF] focus:outline-none tabular-nums"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      WhatsApp Number <span className="text-[#C81E1E]">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={whatsappNumber}
                      onChange={(e) => setWhatsappNumber(e.target.value)}
                      placeholder="+91 98XXXXXXXX"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:border-[#1E40AF] focus:outline-none tabular-nums"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Email Address <span className="text-[#C81E1E]">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="business@firmname.in"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:border-[#1E40AF] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      GST Number (optional)
                    </label>
                    <input
                      type="text"
                      value={gstNumber}
                      onChange={(e) => setGstNumber(e.target.value.toUpperCase())}
                      placeholder="27ABCDE1234F1Z5"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:border-[#1E40AF] focus:outline-none font-mono-tabular uppercase"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      State <span className="text-[#C81E1E]">*</span>
                    </label>
                    <select
                      required
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:border-[#1E40AF] focus:outline-none bg-white"
                    >
                      {INDIAN_STATES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      District <span className="text-[#C81E1E]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={district}
                      onChange={(e) => setDistrict(e.target.value)}
                      placeholder="Enter district"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:border-[#1E40AF] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      City <span className="text-[#C81E1E]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Enter city / town"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:border-[#1E40AF] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Existing Business Type <span className="text-[#C81E1E]">*</span>
                    </label>
                    <select
                      required
                      value={existingBusinessType}
                      onChange={(e) => setExistingBusinessType(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:border-[#1E40AF] focus:outline-none bg-white"
                    >
                      <option value="Cement & Building Materials Dealer">
                        Cement & Building Materials Dealer
                      </option>
                      <option value="Steel & Hardware Trader">Steel & Hardware Trader</option>
                      <option value="Wholesale Distributor">Wholesale Distributor</option>
                      <option value="Logistics / Transport Partner">
                        Logistics / Transport Partner
                      </option>
                      <option value="New Entrant / Entrepreneur">New Entrant / Entrepreneur</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Complete Business Address <span className="text-[#C81E1E]">*</span>
                  </label>
                  <textarea
                    required
                    rows={2}
                    value={businessAddress}
                    onChange={(e) => setBusinessAddress(e.target.value)}
                    placeholder="Shop / Office / Godown address with PIN code"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:border-[#1E40AF] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Current Cement Brands Dealt In
                    </label>
                    <input
                      type="text"
                      value={currentBrands}
                      onChange={(e) => setCurrentBrands(e.target.value)}
                      placeholder="List current brands (or None)"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:border-[#1E40AF] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Estimated Monthly Sales Capacity (MT){' '}
                      <span className="text-[#C81E1E]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={estimatedMonthlyCapacityMt}
                      onChange={(e) => setEstimatedMonthlyCapacityMt(e.target.value)}
                      placeholder="e.g. 250 MT / month"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:border-[#1E40AF] focus:outline-none tabular-nums"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Warehouse Availability <span className="text-[#C81E1E]">*</span>
                    </label>
                    <select
                      required
                      value={warehouseAvailability}
                      onChange={(e) => setWarehouseAvailability(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:border-[#1E40AF] focus:outline-none bg-white"
                    >
                      <option value="Owned Warehouse Available">Owned Warehouse Available</option>
                      <option value="Rented Godown Available">Rented Godown Available</option>
                      <option value="Will Arrange Upon Approval">Will Arrange Upon Approval</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Investment Capacity in INR ₹ (optional)
                    </label>
                    <input
                      type="text"
                      value={investmentCapacity}
                      onChange={(e) => setInvestmentCapacity(e.target.value)}
                      placeholder="e.g. ₹10 Lakhs – ₹25 Lakhs"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:border-[#1E40AF] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Additional Remarks
                  </label>
                  <textarea
                    rows={3}
                    value={additionalRemarks}
                    onChange={(e) => setAdditionalRemarks(e.target.value)}
                    placeholder="Tell us about your sub-dealer network, transport fleet, or target territory..."
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:border-[#1E40AF] focus:outline-none"
                  />
                </div>

                <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={consentAccepted}
                    onChange={(e) => setConsentAccepted(e.target.checked)}
                    className="mt-0.5 w-4 h-4 rounded border-slate-300 text-[#0B1F3B]"
                  />
                  <span>
                    I confirm the business information provided above is accurate and authorize
                    Concead Technologies Private Limited to evaluate this distributorship enquiry.
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-[#C81E1E] hover:bg-[#A61717] disabled:opacity-60 rounded-lg transition-colors cursor-pointer"
                >
                  {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>{submitting ? 'Submitting Application...' : 'Submit Application'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
