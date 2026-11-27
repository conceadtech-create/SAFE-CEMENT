import React, { useState } from 'react';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { CUSTOMER_CATEGORIES, INDIAN_STATES, PRODUCT_OPTIONS } from '../data/defaults';
import { useSite } from '../context/SiteContext';

interface EnquiryFormProps {
  variant?: 'quick' | 'full';
  defaultProduct?: string;
  source?: string;
  heading?: string;
  subheading?: string;
}

export const EnquiryForm: React.FC<EnquiryFormProps> = ({
  variant = 'full',
  defaultProduct = 'OPC 53 Grade',
  source = 'enquiry_page',
  heading,
  subheading,
}) => {
  const { navigate } = useSite();

  const [customerName, setCustomerName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [email, setEmail] = useState('');
  const [state, setState] = useState('Maharashtra');
  const [district, setDistrict] = useState('');
  const [city, setCity] = useState('');
  const [customerCategory, setCustomerCategory] = useState<string>('Contractor');
  const [productSelection, setProductSelection] = useState<string>(defaultProduct);
  const [quantity, setQuantity] = useState('');
  const [quantityUnit, setQuantityUnit] = useState<'MT' | 'Bags'>('MT');
  const [deliveryLocation, setDeliveryLocation] = useState('');
  const [expectedPurchaseDate, setExpectedPurchaseDate] = useState('');
  const [additionalRequirements, setAdditionalRequirements] = useState('');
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
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source,
          customerName,
          companyName,
          mobileNumber,
          email,
          state,
          district,
          city,
          customerCategory,
          productSelection,
          quantity,
          quantityUnit,
          deliveryLocation,
          expectedPurchaseDate,
          additionalRequirements,
          consentAccepted,
          website_url: honeypot,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Could not submit your enquiry. Please check all fields.');
      } else {
        setSubmittedRef(data.referenceNumber);
      }
    } catch {
      setErrorMsg('Network error occurred while submitting your enquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setSubmittedRef(null);
    setCustomerName('');
    setCompanyName('');
    setMobileNumber('');
    setEmail('');
    setDistrict('');
    setCity('');
    setQuantity('');
    setDeliveryLocation('');
    setExpectedPurchaseDate('');
    setAdditionalRequirements('');
  };

  if (submittedRef) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-8 space-y-5">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-7 h-7 text-emerald-600 shrink-0 mt-0.5" />
          <div>
            <h3 className="font-display text-xl font-bold text-[#0B1F3B]">
              Enquiry Submitted Successfully
            </h3>
            <p className="text-sm text-slate-600 mt-1">
              Thank you, <span className="font-semibold text-slate-900">{customerName}</span>. Our
              commercial team at Concead Technologies Private Limited has received your quotation
              request.
            </p>
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="text-xs text-slate-500 font-medium">Enquiry Reference Number</div>
            <div className="font-mono-tabular text-lg font-bold text-[#0B1F3B]">{submittedRef}</div>
          </div>
          <div className="text-xs text-slate-600">
            Product: <span className="font-semibold text-slate-900">{productSelection}</span>
            <span className="mx-2">·</span>
            Qty:{' '}
            <span className="font-semibold text-slate-900 tabular-nums">
              {quantity} {quantityUnit}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          <button
            type="button"
            onClick={resetForm}
            className="px-5 py-2.5 text-sm font-semibold text-[#0B1F3B] border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
          >
            Submit Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5"
      noValidate={false}
    >
      {(heading || subheading) && (
        <div className="space-y-1.5 pb-2 border-b border-slate-100">
          {heading && (
            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0B1F3B]">{heading}</h3>
          )}
          {subheading && <p className="text-sm text-slate-600">{subheading}</p>}
        </div>
      )}

      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`website_url_${source}`}>Leave blank</label>
        <input
          id={`website_url_${source}`}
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
            {variant === 'quick' ? 'Full Name' : 'Customer Name'} <span className="text-[#C81E1E]">*</span>
          </label>
          <input
            type="text"
            required
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="Enter your full name"
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:border-[#1E40AF] focus:outline-none bg-white text-slate-900"
          />
        </div>

        {variant === 'full' && (
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Company / Firm Name
            </label>
            <input
              type="text"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder="Optional for individual buyers"
              className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:border-[#1E40AF] focus:outline-none bg-white text-slate-900"
            />
          </div>
        )}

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
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:border-[#1E40AF] focus:outline-none bg-white text-slate-900 tabular-nums"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Email Address
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:border-[#1E40AF] focus:outline-none bg-white text-slate-900"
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
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:border-[#1E40AF] focus:outline-none bg-white text-slate-900"
          >
            {INDIAN_STATES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>

        {variant === 'full' && (
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">District</label>
            <input
              type="text"
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
              placeholder="Enter district"
              className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:border-[#1E40AF] focus:outline-none bg-white text-slate-900"
            />
          </div>
        )}

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            City / Town <span className="text-[#C81E1E]">*</span>
          </label>
          <input
            type="text"
            required
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter city"
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:border-[#1E40AF] focus:outline-none bg-white text-slate-900"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            {variant === 'quick' ? 'Customer Type' : 'Customer Category'}{' '}
            <span className="text-[#C81E1E]">*</span>
          </label>
          <select
            required
            value={customerCategory}
            onChange={(e) => setCustomerCategory(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:border-[#1E40AF] focus:outline-none bg-white text-slate-900"
          >
            {CUSTOMER_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Product Interested In <span className="text-[#C81E1E]">*</span>
          </label>
          <select
            required
            value={productSelection}
            onChange={(e) => setProductSelection(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:border-[#1E40AF] focus:outline-none bg-white text-slate-900"
          >
            {PRODUCT_OPTIONS.map((prod) => (
              <option key={prod} value={prod}>
                {prod}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            {variant === 'quick' ? 'Required Quantity in MT' : 'Required Quantity'}{' '}
            <span className="text-[#C81E1E]">*</span>
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              required
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              placeholder={variant === 'quick' ? 'e.g. 50 MT' : 'e.g. 100'}
              className="flex-1 px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:border-[#1E40AF] focus:outline-none bg-white text-slate-900 tabular-nums"
            />
            {variant === 'full' && (
              <select
                value={quantityUnit}
                onChange={(e) => setQuantityUnit(e.target.value as 'MT' | 'Bags')}
                aria-label="Quantity unit"
                className="w-24 px-2.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-slate-50 text-slate-900 font-medium"
              >
                <option value="MT">MT</option>
                <option value="Bags">Bags</option>
              </select>
            )}
          </div>
        </div>

        {variant === 'full' && (
          <>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Delivery Location / Site Address
              </label>
              <input
                type="text"
                value={deliveryLocation}
                onChange={(e) => setDeliveryLocation(e.target.value)}
                placeholder="Project site or unloading pin code"
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:border-[#1E40AF] focus:outline-none bg-white text-slate-900"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Expected Purchase Date
              </label>
              <input
                type="date"
                value={expectedPurchaseDate}
                onChange={(e) => setExpectedPurchaseDate(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:border-[#1E40AF] focus:outline-none bg-white text-slate-900 tabular-nums"
              />
            </div>
          </>
        )}
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1.5">
          {variant === 'quick' ? 'Message' : 'Additional Requirements'}
        </label>
        <textarea
          rows={variant === 'quick' ? 3 : 4}
          value={additionalRequirements}
          onChange={(e) => setAdditionalRequirements(e.target.value)}
          placeholder="Share delivery schedule, project type, or specific packaging requirements..."
          className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:border-[#1E40AF] focus:outline-none bg-white text-slate-900"
        />
      </div>

      <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer">
        <input
          type="checkbox"
          required
          checked={consentAccepted}
          onChange={(e) => setConsentAccepted(e.target.checked)}
          className="mt-0.5 w-4 h-4 rounded border-slate-300 text-[#0B1F3B] focus:ring-[#1E40AF]"
        />
        <span>
          I authorize Concead Technologies Private Limited (SAFE CEMENT) to contact me regarding
          this quotation enquiry in accordance with the{' '}
          <a
            href="/privacy-policy"
            onClick={(e) => {
              e.preventDefault();
              navigate('/privacy-policy');
            }}
            className="text-[#1E40AF] underline"
          >
            Privacy Policy
          </a>
          .
        </span>
      </label>

      <div className="pt-1">
        <button
          type="submit"
          disabled={submitting}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 text-sm font-semibold text-white bg-[#C81E1E] hover:bg-[#A61717] disabled:opacity-60 rounded-lg transition-colors cursor-pointer"
        >
          {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
          <span>{submitting ? 'Submitting Enquiry...' : 'Submit Enquiry'}</span>
        </button>
      </div>
    </form>
  );
};
