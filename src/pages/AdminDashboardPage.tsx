import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BarChart3,
  Building2,
  Download,
  FileText,
  Handshake,
  Loader2,
  LogOut,
  Package,
  Plus,
  Save,
  Search,
  ShieldAlert,
  Trash2,
  Upload,
  Users,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { usePageSeo, useSite } from '../context/SiteContext';
import {
  CompanyInfo,
  DISTRIBUTOR_STATUSES,
  ENQUIRY_STATUSES,
  HomeBanners,
  ManufacturingInfo,
  ProductRecord,
} from '../data/defaults';
import { SafeImage, BrandLogoMark } from '../components/BrandMark';

interface EnquiryRow {
  id: number;
  referenceNumber: string;
  source: string;
  customerName: string;
  companyName: string | null;
  mobileNumber: string;
  email: string | null;
  state: string;
  district: string | null;
  city: string;
  customerCategory: string;
  productSelection: string;
  quantity: string;
  quantityUnit: string;
  deliveryLocation: string | null;
  expectedPurchaseDate: string | null;
  additionalRequirements: string | null;
  status: string;
  followUpNotes: string | null;
  createdAt: string;
}

interface DistributorRow {
  id: number;
  referenceNumber: string;
  applicantName: string;
  firmName: string;
  mobileNumber: string;
  whatsappNumber: string;
  email: string;
  gstNumber: string | null;
  state: string;
  district: string;
  city: string;
  businessAddress: string;
  existingBusinessType: string;
  currentBrands: string | null;
  estimatedMonthlyCapacityMt: string;
  warehouseAvailability: string;
  investmentCapacity: string | null;
  additionalRemarks: string | null;
  status: string;
  reviewNotes: string | null;
  createdAt: string;
}

interface AnalyticsData {
  summary: {
    totalEnquiries: number;
    newEnquiries: number;
    pendingFollowUps: number;
    totalDistributors: number;
  };
  productWise: Array<{ name: string; count: number }>;
  stateWise: Array<{ name: string; count: number }>;
  monthlyTrends: Array<{ month: string; count: number }>;
}

interface StaffUserRow {
  id: number;
  uid: string;
  email: string;
  name: string | null;
  role: string;
  createdAt: string;
}

type AdminTab = 'overview' | 'enquiries' | 'distributors' | 'products' | 'settings' | 'team';

export const AdminDashboardPage: React.FC = () => {
  const { firebaseUser, staffProfile, loading: authLoading, authError, signInWithGoogle, logout, getFreshToken } =
    useAuth();
  const { products, companyInfo, homeBanners, manufacturingInfo, refreshSiteData, navigate } =
    useSite();

  usePageSeo({
    title: 'Admin Dashboard | SAFE CEMENT – Concead Technologies Private Limited',
    description: 'Authorized staff administration portal for SAFE CEMENT.',
    canonicalPath: '/admin',
  });

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [enquiries, setEnquiries] = useState<EnquiryRow[]>([]);
  const [distributors, setDistributors] = useState<DistributorRow[]>([]);
  const [teamUsers, setTeamUsers] = useState<StaffUserRow[]>([]);
  const [dataLoading, setDataLoading] = useState(false);
  const [bannerNotice, setBannerNotice] = useState<string | null>(null);

  // Enquiries filters & drawer
  const [enqSearch, setEnqSearch] = useState('');
  const [enqStatusFilter, setEnqStatusFilter] = useState('All');
  const [enqProductFilter, setEnqProductFilter] = useState('All');
  const [selectedEnquiry, setSelectedEnquiry] = useState<EnquiryRow | null>(null);
  const [enqEditStatus, setEnqEditStatus] = useState('New');
  const [enqEditNotes, setEnqEditNotes] = useState('');
  const [savingEnquiry, setSavingEnquiry] = useState(false);

  // Distributors filters & drawer
  const [distSearch, setDistSearch] = useState('');
  const [distStatusFilter, setDistStatusFilter] = useState('All');
  const [selectedDist, setSelectedDist] = useState<DistributorRow | null>(null);
  const [distEditStatus, setDistEditStatus] = useState('New');
  const [distEditNotes, setDistEditNotes] = useState('');
  const [savingDist, setSavingDist] = useState(false);

  // Product editor state
  const [selectedProductSlug, setSelectedProductSlug] = useState('opc-43-grade-trade');
  const [productDraft, setProductDraft] = useState<ProductRecord | null>(null);
  const [savingProduct, setSavingProduct] = useState(false);
  const [uploadingAsset, setUploadingAsset] = useState(false);

  // Site settings editor state
  const [companyDraft, setCompanyDraft] = useState<CompanyInfo>(companyInfo);
  const [bannersDraft, setBannersDraft] = useState<HomeBanners>(homeBanners);
  const [mfgDraft, setMfgDraft] = useState<ManufacturingInfo>(manufacturingInfo);
  const [savingSettings, setSavingSettings] = useState(false);

  useEffect(() => {
    setCompanyDraft(companyInfo);
    setBannersDraft(homeBanners);
    setMfgDraft(manufacturingInfo);
  }, [companyInfo, homeBanners, manufacturingInfo]);

  useEffect(() => {
    const found = products.find((p) => p.slug === selectedProductSlug);
    if (found) {
      setProductDraft(JSON.parse(JSON.stringify(found)));
    }
  }, [products, selectedProductSlug]);

  const isStaff =
    staffProfile?.role === 'admin' || staffProfile?.role === 'sales_manager';

  const authFetch = useCallback(
    async (url: string, init?: RequestInit) => {
      const token = await getFreshToken();
      if (!token) throw new Error('Not authenticated');
      const headers = new Headers(init?.headers);
      headers.set('Authorization', `Bearer ${token}`);
      return fetch(url, { ...init, headers });
    },
    [getFreshToken]
  );

  const loadDashboardData = useCallback(async () => {
    if (!isStaff) return;
    setDataLoading(true);
    try {
      const [ovRes, enqRes, distRes] = await Promise.all([
        authFetch('/api/admin/overview'),
        authFetch('/api/admin/enquiries'),
        authFetch('/api/admin/distributors'),
      ]);
      if (ovRes.ok) setAnalytics(await ovRes.json());
      if (enqRes.ok) setEnquiries(await enqRes.json());
      if (distRes.ok) setDistributors(await distRes.json());

      if (staffProfile?.role === 'admin') {
        const usersRes = await authFetch('/api/admin/users');
        if (usersRes.ok) setTeamUsers(await usersRes.json());
      }
    } catch (err) {
      console.error('Failed loading admin dashboard:', err);
    } finally {
      setDataLoading(false);
    }
  }, [authFetch, isStaff, staffProfile?.role]);

  useEffect(() => {
    if (isStaff) {
      loadDashboardData();
    }
  }, [isStaff, loadDashboardData]);

  const filteredEnquiries = useMemo(() => {
    const q = enqSearch.trim().toLowerCase();
    return enquiries.filter((e) => {
      if (enqStatusFilter !== 'All' && e.status !== enqStatusFilter) return false;
      if (enqProductFilter !== 'All' && e.productSelection !== enqProductFilter) return false;
      if (!q) return true;
      return (
        e.referenceNumber.toLowerCase().includes(q) ||
        e.customerName.toLowerCase().includes(q) ||
        (e.companyName || '').toLowerCase().includes(q) ||
        e.mobileNumber.toLowerCase().includes(q) ||
        e.city.toLowerCase().includes(q) ||
        e.state.toLowerCase().includes(q)
      );
    });
  }, [enquiries, enqSearch, enqStatusFilter, enqProductFilter]);

  const filteredDistributors = useMemo(() => {
    const q = distSearch.trim().toLowerCase();
    return distributors.filter((d) => {
      if (distStatusFilter !== 'All' && d.status !== distStatusFilter) return false;
      if (!q) return true;
      return (
        d.referenceNumber.toLowerCase().includes(q) ||
        d.firmName.toLowerCase().includes(q) ||
        d.applicantName.toLowerCase().includes(q) ||
        d.city.toLowerCase().includes(q) ||
        d.state.toLowerCase().includes(q)
      );
    });
  }, [distributors, distSearch, distStatusFilter]);

  const handleExportCsv = async () => {
    try {
      const res = await authFetch('/api/admin/enquiries/export');
      if (!res.ok) return;
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'safe-cement-enquiries.csv';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Export failed:', err);
    }
  };

  const handleSaveEnquiry = async () => {
    if (!selectedEnquiry) return;
    setSavingEnquiry(true);
    try {
      const res = await authFetch(`/api/admin/enquiries/${selectedEnquiry.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: enqEditStatus, followUpNotes: enqEditNotes }),
      });
      if (res.ok) {
        const updated = await res.json();
        setEnquiries((prev) => prev.map((r) => (r.id === updated.id ? updated : r)));
        setSelectedEnquiry(updated);
        setBannerNotice(`Updated enquiry ${updated.referenceNumber}`);
        loadDashboardData();
      }
    } finally {
      setSavingEnquiry(false);
    }
  };

  const handleSaveDist = async () => {
    if (!selectedDist) return;
    setSavingDist(true);
    try {
      const res = await authFetch(`/api/admin/distributors/${selectedDist.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: distEditStatus, reviewNotes: distEditNotes }),
      });
      if (res.ok) {
        const updated = await res.json();
        setDistributors((prev) => prev.map((r) => (r.id === updated.id ? updated : r)));
        setSelectedDist(updated);
        setBannerNotice(`Updated application ${updated.referenceNumber}`);
        loadDashboardData();
      }
    } finally {
      setSavingDist(false);
    }
  };

  const handleFileUpload = async (
    file: File,
    onDone: (url: string, originalName: string) => void
  ) => {
    setUploadingAsset(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await authFetch('/api/admin/upload', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (res.ok && data.url) {
        onDone(data.url, data.originalName || file.name);
        setBannerNotice(`Uploaded ${file.name} successfully.`);
      } else {
        setBannerNotice(data.error || 'Upload failed.');
      }
    } finally {
      setUploadingAsset(false);
    }
  };

  const handleSaveProduct = async () => {
    if (!productDraft) return;
    setSavingProduct(true);
    try {
      const res = await authFetch(`/api/admin/products/${productDraft.slug}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(productDraft),
      });
      if (res.ok) {
        await refreshSiteData();
        setBannerNotice(`Saved changes for ${productDraft.name}.`);
      }
    } finally {
      setSavingProduct(false);
    }
  };

  const handleSaveAllSettings = async () => {
    setSavingSettings(true);
    try {
      await Promise.all([
        authFetch('/api/admin/settings/company_info', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(companyDraft),
        }),
        authFetch('/api/admin/settings/home_banners', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(bannersDraft),
        }),
        authFetch('/api/admin/settings/manufacturing_info', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(mfgDraft),
        }),
      ]);
      await refreshSiteData();
      setBannerNotice('Saved company contact details, website banners, and manufacturing info.');
    } finally {
      setSavingSettings(false);
    }
  };

  const handleRoleChange = async (userId: number, role: string) => {
    const res = await authFetch(`/api/admin/users/${userId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ role }),
    });
    if (res.ok) {
      const updated = await res.json();
      setTeamUsers((prev) => prev.map((u) => (u.id === updated.id ? updated : u)));
      setBannerNotice(`Updated role for ${updated.email} to ${updated.role}.`);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-slate-50">
        <div className="flex items-center gap-3 text-slate-600 text-sm">
          <Loader2 className="w-5 h-5 animate-spin text-[#0B1F3B]" />
          <span>Verifying staff authentication...</span>
        </div>
      </div>
    );
  }

  if (!firebaseUser) {
    return (
      <div className="min-h-[70vh] bg-slate-50 flex items-center justify-center px-4 py-16">
        <div className="max-w-md w-full bg-white border border-slate-200 rounded-xl p-8 space-y-6 text-center">
          <div className="space-y-3">
            <BrandLogoMark className="h-14 w-auto mx-auto" />
            <div className="text-xs font-semibold uppercase tracking-wider text-[#C81E1E]">
              Concead Technologies Private Limited
            </div>
            <h1 className="font-display text-2xl font-bold text-[#0B1F3B]">
              SAFE CEMENT Admin Portal
            </h1>
            <p className="text-sm text-slate-600">
              Sign in with your authorized Google corporate account to manage enquiries,
              distributor applications, product datasheets, and website settings.
            </p>
          </div>

          {authError && (
            <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800">
              {authError}
            </div>
          )}

          <button
            type="button"
            onClick={signInWithGoogle}
            className="w-full py-3 px-5 text-sm font-semibold text-white bg-[#0B1F3B] hover:bg-[#15315B] rounded-lg transition-colors cursor-pointer"
          >
            Sign in with Google
          </button>

          <button
            type="button"
            onClick={() => navigate('/')}
            className="text-xs text-slate-500 hover:text-slate-800 underline cursor-pointer"
          >
            Return to Public Website
          </button>
        </div>
      </div>
    );
  }

  if (!isStaff) {
    return (
      <div className="min-h-[70vh] bg-slate-50 flex items-center justify-center px-4 py-16">
        <div className="max-w-lg w-full bg-white border border-slate-200 rounded-xl p-8 space-y-5">
          <div className="flex items-start gap-3">
            <ShieldAlert className="w-7 h-7 text-[#C81E1E] shrink-0" />
            <div className="space-y-1">
              <h1 className="font-display text-xl font-bold text-[#0B1F3B]">
                Staff Access Required
              </h1>
              <p className="text-sm text-slate-600">
                You are signed in as <span className="font-semibold">{firebaseUser.email}</span>{' '}
                with role <span className="font-mono-tabular font-semibold">{staffProfile?.role || 'viewer'}</span>.
                Customer enquiries and website settings are restricted to authorized staff and
                administrators.
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={logout}
              className="px-4 py-2 text-xs font-semibold text-white bg-[#0B1F3B] rounded-lg cursor-pointer"
            >
              Sign Out
            </button>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="px-4 py-2 text-xs font-semibold text-slate-700 border border-slate-300 rounded-lg cursor-pointer"
            >
              Back to Website
            </button>
          </div>
        </div>
      </div>
    );
  }

  const navItems: Array<{ id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }> }> = [
    { id: 'overview', label: 'Analytics Overview', icon: BarChart3 },
    { id: 'enquiries', label: 'Customer Enquiries', icon: FileText },
    { id: 'distributors', label: 'Distributor Applications', icon: Handshake },
    { id: 'products', label: 'Products & Datasheets', icon: Package },
    { id: 'settings', label: 'Banners & Company Info', icon: Building2 },
  ];
  if (staffProfile?.role === 'admin') {
    navItems.push({ id: 'team', label: 'Team Roles', icon: Users });
  }

  const maxProductCount = Math.max(1, ...(analytics?.productWise.map((p) => p.count) || [1]));
  const maxMonthCount = Math.max(1, ...(analytics?.monthlyTrends.map((m) => m.count) || [1]));

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="w-full lg:w-64 bg-[#0B1F3B] text-slate-200 shrink-0 flex flex-col justify-between">
        <div className="p-5 space-y-6">
          <div className="space-y-2">
            <BrandLogoMark variant="dark" className="h-10 w-auto" />
            <div className="font-display font-extrabold text-sm text-white tracking-tight pt-1">
              Admin Portal
            </div>
            <div className="text-xs text-slate-400 truncate">{staffProfile?.email}</div>
            <div className="text-[11px] font-mono-tabular text-red-300">
              Role: {staffProfile?.role}
            </div>
          </div>

          <nav className="space-y-1" aria-label="Admin Sidebar">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#C81E1E] text-white'
                      : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-5 border-t border-white/10 space-y-2">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="w-full px-3.5 py-2 text-xs font-medium text-slate-300 hover:text-white border border-white/20 rounded-lg cursor-pointer"
          >
            View Public Website
          </button>
          <button
            type="button"
            onClick={logout}
            className="w-full flex items-center justify-center gap-2 px-3.5 py-2 text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 rounded-lg cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Workspace */}
      <div className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 space-y-6">
        {/* Top Context Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
          <div>
            <div className="text-xs text-slate-500">
              Admin Workspace / {navItems.find((n) => n.id === activeTab)?.label}
            </div>
            <h1 className="font-display text-2xl font-bold text-[#0B1F3B]">
              {navItems.find((n) => n.id === activeTab)?.label}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#0B1F3B] bg-white border border-slate-300 hover:bg-slate-50 rounded-lg cursor-pointer whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export Enquiries CSV</span>
            </button>
          </div>
        </div>

        {bannerNotice && (
          <div className="px-4 py-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs sm:text-sm text-emerald-900 flex items-center justify-between gap-4">
            <span>{bannerNotice}</span>
            <button
              type="button"
              onClick={() => setBannerNotice(null)}
              className="text-xs font-semibold underline cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        {dataLoading && !analytics ? (
          <div className="py-12 flex items-center justify-center text-sm text-slate-500 gap-2">
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Loading dashboard records...</span>
          </div>
        ) : null}

        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && analytics && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white border border-slate-200 rounded-xl p-5">
                <div className="text-xs font-medium text-slate-500">Total Enquiries</div>
                <div className="mt-2 font-mono-tabular text-3xl font-bold text-[#0B1F3B]">
                  {analytics.summary.totalEnquiries}
                </div>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-5">
                <div className="text-xs font-medium text-slate-500">New Enquiries</div>
                <div className="mt-2 font-mono-tabular text-3xl font-bold text-[#C81E1E]">
                  {analytics.summary.newEnquiries}
                </div>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-5">
                <div className="text-xs font-medium text-slate-500">Pending Follow-ups</div>
                <div className="mt-2 font-mono-tabular text-3xl font-bold text-amber-600">
                  {analytics.summary.pendingFollowUps}
                </div>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-5">
                <div className="text-xs font-medium text-slate-500">Distributor Applications</div>
                <div className="mt-2 font-mono-tabular text-3xl font-bold text-[#1E40AF]">
                  {analytics.summary.totalDistributors}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Product-wise Enquiries Chart */}
              <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                <h2 className="font-display font-bold text-base text-[#0B1F3B]">
                  Product-wise Enquiries
                </h2>
                {analytics.productWise.length === 0 ? (
                  <p className="text-sm text-slate-500 py-8 text-center">
                    No customer enquiries recorded yet.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {analytics.productWise.map((item) => (
                      <div key={item.name} className="space-y-1">
                        <div className="flex justify-between text-xs font-medium text-slate-700">
                          <span>{item.name}</span>
                          <span className="font-mono-tabular font-semibold">{item.count}</span>
                        </div>
                        <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-[#0B1F3B] rounded-full"
                            style={{ width: `${(item.count / maxProductCount) * 100}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Monthly Enquiry Trends */}
              <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                <h2 className="font-display font-bold text-base text-[#0B1F3B]">
                  Monthly Enquiry Trends
                </h2>
                {analytics.monthlyTrends.length === 0 ? (
                  <p className="text-sm text-slate-500 py-8 text-center">
                    Monthly trends will populate as customer enquiries arrive.
                  </p>
                ) : (
                  <div className="flex items-end gap-4 h-48 pt-6 border-b border-slate-200">
                    {analytics.monthlyTrends.map((m) => (
                      <div key={m.month} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                        <span className="text-xs font-mono-tabular font-semibold text-slate-700">
                          {m.count}
                        </span>
                        <div
                          className="w-full max-w-[44px] bg-[#C81E1E] rounded-t-md"
                          style={{ height: `${Math.max(12, (m.count / maxMonthCount) * 100)}%` }}
                        />
                        <span className="text-[11px] font-mono-tabular text-slate-500 pb-1">
                          {m.month}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* State-wise Enquiries */}
              <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4 lg:col-span-2">
                <h2 className="font-display font-bold text-base text-[#0B1F3B]">
                  State-wise Enquiries Distribution
                </h2>
                {analytics.stateWise.length === 0 ? (
                  <p className="text-sm text-slate-500 py-4">No state breakdown available yet.</p>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                    {analytics.stateWise.map((st) => (
                      <div
                        key={st.name}
                        className="p-3.5 rounded-lg border border-slate-200 bg-slate-50"
                      >
                        <div className="text-xs text-slate-600 truncate">{st.name}</div>
                        <div className="font-mono-tabular text-xl font-bold text-[#0B1F3B] mt-1">
                          {st.count}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ENQUIRIES TAB */}
        {activeTab === 'enquiries' && (
          <div className="space-y-4">
            <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-wrap gap-3 items-center">
              <div className="relative flex-1 min-w-[220px]">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={enqSearch}
                  onChange={(e) => setEnqSearch(e.target.value)}
                  placeholder="Search reference, customer, mobile, city..."
                  className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#1E40AF]"
                />
              </div>
              <select
                value={enqStatusFilter}
                onChange={(e) => setEnqStatusFilter(e.target.value)}
                className="px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
              >
                <option value="All">All Statuses</option>
                {ENQUIRY_STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              <select
                value={enqProductFilter}
                onChange={(e) => setEnqProductFilter(e.target.value)}
                className="px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
              >
                <option value="All">All Products</option>
                <option value="OPC 43 Grade Trade">OPC 43 Grade Trade</option>
                <option value="OPC 43 Grade Non-Trade">OPC 43 Grade Non-Trade</option>
                <option value="OPC 53 Grade">OPC 53 Grade</option>
                <option value="PPC Cement">PPC Cement</option>
                <option value="SAFE PLUS Cement">SAFE PLUS Cement</option>
              </select>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                    <tr>
                      <th className="py-3 px-4">Ref #</th>
                      <th className="py-3 px-4">Customer / Company</th>
                      <th className="py-3 px-4">Mobile</th>
                      <th className="py-3 px-4">Product</th>
                      <th className="py-3 px-4">Qty</th>
                      <th className="py-3 px-4">Location</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {filteredEnquiries.length === 0 ? (
                      <tr>
                        <td colSpan={8} className="py-10 text-center text-slate-500 text-sm">
                          No enquiries match your current filters.
                        </td>
                      </tr>
                    ) : (
                      filteredEnquiries.map((row) => (
                        <tr key={row.id} className="hover:bg-slate-50">
                          <td className="py-2.5 px-4 font-mono-tabular text-xs font-semibold text-[#0B1F3B] whitespace-nowrap">
                            {row.referenceNumber}
                          </td>
                          <td className="py-2.5 px-4">
                            <div className="font-medium text-slate-900">{row.customerName}</div>
                            {row.companyName && (
                              <div className="text-xs text-slate-500">{row.companyName}</div>
                            )}
                          </td>
                          <td className="py-2.5 px-4 font-mono-tabular text-xs text-slate-700 whitespace-nowrap">
                            {row.mobileNumber}
                          </td>
                          <td className="py-2.5 px-4 text-xs text-slate-700">
                            {row.productSelection}
                          </td>
                          <td className="py-2.5 px-4 font-mono-tabular text-xs text-slate-700 whitespace-nowrap">
                            {row.quantity} {row.quantityUnit}
                          </td>
                          <td className="py-2.5 px-4 text-xs text-slate-600">
                            {row.city}, {row.state}
                          </td>
                          <td className="py-2.5 px-4 text-xs font-semibold text-[#0B1F3B]">
                            {row.status}
                          </td>
                          <td className="py-2.5 px-4 text-right">
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedEnquiry(row);
                                setEnqEditStatus(row.status);
                                setEnqEditNotes(row.followUpNotes || '');
                              }}
                              className="text-xs font-semibold text-[#1E40AF] hover:underline cursor-pointer"
                            >
                              Manage
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {selectedEnquiry && (
              <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
                <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
                  <div>
                    <div className="font-mono-tabular text-xs font-semibold text-[#C81E1E]">
                      {selectedEnquiry.referenceNumber}
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#0B1F3B]">
                      {selectedEnquiry.customerName}{' '}
                      {selectedEnquiry.companyName ? `— ${selectedEnquiry.companyName}` : ''}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedEnquiry(null)}
                    className="text-xs text-slate-500 hover:text-slate-800 cursor-pointer"
                  >
                    Close
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                  <div>
                    <span className="text-slate-500">Category:</span>{' '}
                    <span className="font-semibold text-slate-900">
                      {selectedEnquiry.customerCategory}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500">Mobile:</span>{' '}
                    <span className="font-mono-tabular font-semibold text-slate-900">
                      {selectedEnquiry.mobileNumber}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500">Email:</span>{' '}
                    <span className="font-semibold text-slate-900">
                      {selectedEnquiry.email || 'Not provided'}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500">Delivery Location:</span>{' '}
                    <span className="font-semibold text-slate-900">
                      {selectedEnquiry.deliveryLocation || `${selectedEnquiry.city}, ${selectedEnquiry.state}`}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500">Expected Date:</span>{' '}
                    <span className="font-mono-tabular font-semibold text-slate-900">
                      {selectedEnquiry.expectedPurchaseDate || 'Unspecified'}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500">Submitted:</span>{' '}
                    <span className="font-mono-tabular text-slate-700">
                      {new Date(selectedEnquiry.createdAt).toLocaleString()}
                    </span>
                  </div>
                </div>

                {selectedEnquiry.additionalRequirements && (
                  <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-700">
                    <span className="font-semibold">Customer Notes:</span>{' '}
                    {selectedEnquiry.additionalRequirements}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Update Status
                    </label>
                    <select
                      value={enqEditStatus}
                      onChange={(e) => setEnqEditStatus(e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                    >
                      {ENQUIRY_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Internal Follow-up Notes
                    </label>
                    <input
                      type="text"
                      value={enqEditNotes}
                      onChange={(e) => setEnqEditNotes(e.target.value)}
                      placeholder="Quoted INR rate, next call date, dispatch update..."
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                    />
                  </div>
                </div>

                <button
                  type="button"
                  disabled={savingEnquiry}
                  onClick={handleSaveEnquiry}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0B1F3B] hover:bg-[#15315B] rounded-lg cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>{savingEnquiry ? 'Saving...' : 'Save Status & Notes'}</span>
                </button>
              </div>
            )}
          </div>
        )}

        {/* DISTRIBUTORS TAB */}
        {activeTab === 'distributors' && (
          <div className="space-y-4">
            <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-wrap gap-3 items-center">
              <div className="relative flex-1 min-w-[220px]">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={distSearch}
                  onChange={(e) => setDistSearch(e.target.value)}
                  placeholder="Search firm name, applicant, city, state..."
                  className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-lg"
                />
              </div>
              <select
                value={distStatusFilter}
                onChange={(e) => setDistStatusFilter(e.target.value)}
                className="px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
              >
                <option value="All">All Statuses</option>
                {DISTRIBUTOR_STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                    <tr>
                      <th className="py-3 px-4">Ref #</th>
                      <th className="py-3 px-4">Firm / Applicant</th>
                      <th className="py-3 px-4">Mobile / WhatsApp</th>
                      <th className="py-3 px-4">Location</th>
                      <th className="py-3 px-4">Monthly Cap.</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {filteredDistributors.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="py-10 text-center text-slate-500 text-sm">
                          No distributor applications found.
                        </td>
                      </tr>
                    ) : (
                      filteredDistributors.map((d) => (
                        <tr key={d.id} className="hover:bg-slate-50">
                          <td className="py-2.5 px-4 font-mono-tabular text-xs font-semibold text-[#0B1F3B]">
                            {d.referenceNumber}
                          </td>
                          <td className="py-2.5 px-4">
                            <div className="font-medium text-slate-900">{d.firmName}</div>
                            <div className="text-xs text-slate-500">{d.applicantName}</div>
                          </td>
                          <td className="py-2.5 px-4 font-mono-tabular text-xs text-slate-700">
                            {d.mobileNumber}
                          </td>
                          <td className="py-2.5 px-4 text-xs text-slate-600">
                            {d.city}, {d.state}
                          </td>
                          <td className="py-2.5 px-4 font-mono-tabular text-xs text-slate-700">
                            {d.estimatedMonthlyCapacityMt}
                          </td>
                          <td className="py-2.5 px-4 text-xs font-semibold text-[#0B1F3B]">
                            {d.status}
                          </td>
                          <td className="py-2.5 px-4 text-right">
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedDist(d);
                                setDistEditStatus(d.status);
                                setDistEditNotes(d.reviewNotes || '');
                              }}
                              className="text-xs font-semibold text-[#1E40AF] hover:underline cursor-pointer"
                            >
                              Review
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {selectedDist && (
              <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
                <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
                  <div>
                    <div className="font-mono-tabular text-xs font-semibold text-[#C81E1E]">
                      {selectedDist.referenceNumber}
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#0B1F3B]">
                      {selectedDist.firmName} ({selectedDist.applicantName})
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedDist(null)}
                    className="text-xs text-slate-500 hover:text-slate-800 cursor-pointer"
                  >
                    Close
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div>
                    <span className="text-slate-500">Business Type:</span>{' '}
                    <span className="font-semibold">{selectedDist.existingBusinessType}</span>
                  </div>
                  <div>
                    <span className="text-slate-500">Warehouse:</span>{' '}
                    <span className="font-semibold">{selectedDist.warehouseAvailability}</span>
                  </div>
                  <div>
                    <span className="text-slate-500">GST:</span>{' '}
                    <span className="font-mono-tabular font-semibold">
                      {selectedDist.gstNumber || 'N/A'}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500">Current Brands:</span>{' '}
                    <span className="font-semibold">{selectedDist.currentBrands || 'N/A'}</span>
                  </div>
                  <div>
                    <span className="text-slate-500">Investment Capacity:</span>{' '}
                    <span className="font-semibold">
                      {selectedDist.investmentCapacity || 'Unspecified'}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500">Email:</span>{' '}
                    <span className="font-semibold">{selectedDist.email}</span>
                  </div>
                </div>

                <div className="text-xs text-slate-700 bg-slate-50 p-3.5 rounded-lg border border-slate-200">
                  <div>
                    <strong>Address:</strong> {selectedDist.businessAddress}, {selectedDist.city},{' '}
                    {selectedDist.district}, {selectedDist.state}
                  </div>
                  {selectedDist.additionalRemarks && (
                    <div className="mt-1">
                      <strong>Remarks:</strong> {selectedDist.additionalRemarks}
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Application Status
                    </label>
                    <select
                      value={distEditStatus}
                      onChange={(e) => setDistEditStatus(e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                    >
                      {DISTRIBUTOR_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Review Notes
                    </label>
                    <input
                      type="text"
                      value={distEditNotes}
                      onChange={(e) => setDistEditNotes(e.target.value)}
                      placeholder="Territory verification, godown inspection status..."
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                    />
                  </div>
                </div>

                <button
                  type="button"
                  disabled={savingDist}
                  onClick={handleSaveDist}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0B1F3B] hover:bg-[#15315B] rounded-lg cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>{savingDist ? 'Saving...' : 'Update Application'}</span>
                </button>
              </div>
            )}
          </div>
        )}

        {/* PRODUCTS & DATASHEETS TAB */}
        {activeTab === 'products' && productDraft && (
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-wrap gap-2">
              {products.map((p) => (
                <button
                  key={p.slug}
                  type="button"
                  onClick={() => setSelectedProductSlug(p.slug)}
                  className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                    selectedProductSlug === p.slug
                      ? 'bg-[#0B1F3B] text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {p.shortName}
                </button>
              ))}
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Bag Image & Datasheet Upload */}
                <div className="lg:col-span-4 space-y-4">
                  <div className="aspect-[4/4] bg-slate-100 border border-slate-200 rounded-xl p-4 flex items-center justify-center">
                    <SafeImage
                      src={productDraft.bagImageUrl}
                      alt={productDraft.name}
                      className="max-h-64 w-auto object-contain"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Upload New Cement Bag Image
                    </label>
                    <label className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#0B1F3B] bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer">
                      <Upload className="w-3.5 h-3.5" />
                      <span>{uploadingAsset ? 'Uploading...' : 'Select Image (JPG/PNG)'}</span>
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            handleFileUpload(file, (url) =>
                              setProductDraft({ ...productDraft, bagImageUrl: url })
                            );
                          }
                        }}
                      />
                    </label>
                  </div>

                  <div className="pt-2 border-t border-slate-100">
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Upload Technical Datasheet PDF
                    </label>
                    <label className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#0B1F3B] bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer">
                      <Upload className="w-3.5 h-3.5" />
                      <span>Upload PDF Datasheet</span>
                      <input
                        type="file"
                        accept="application/pdf"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            handleFileUpload(file, (url, originalName) =>
                              setProductDraft({
                                ...productDraft,
                                datasheetUrl: url,
                                datasheetFilename: originalName,
                              })
                            );
                          }
                        }}
                      />
                    </label>
                    {productDraft.datasheetUrl && (
                      <p className="text-[11px] text-emerald-700 mt-1.5 break-all">
                        Active PDF: {productDraft.datasheetFilename || productDraft.datasheetUrl}
                      </p>
                    )}
                  </div>
                </div>

                {/* Text & Spec Fields */}
                <div className="lg:col-span-8 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Product Name
                      </label>
                      <input
                        type="text"
                        value={productDraft.name}
                        onChange={(e) => setProductDraft({ ...productDraft, name: e.target.value })}
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Packaging
                      </label>
                      <input
                        type="text"
                        value={productDraft.packaging}
                        onChange={(e) =>
                          setProductDraft({ ...productDraft, packaging: e.target.value })
                        }
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Standard Reference
                    </label>
                    <input
                      type="text"
                      value={productDraft.bisStandard}
                      onChange={(e) =>
                        setProductDraft({ ...productDraft, bisStandard: e.target.value })
                      }
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Short Description (Card Summary)
                    </label>
                    <textarea
                      rows={2}
                      value={productDraft.shortDescription}
                      onChange={(e) =>
                        setProductDraft({ ...productDraft, shortDescription: e.target.value })
                      }
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Full Product Overview
                    </label>
                    <textarea
                      rows={3}
                      value={productDraft.overview}
                      onChange={(e) =>
                        setProductDraft({ ...productDraft, overview: e.target.value })
                      }
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Typical Applications (one per line)
                    </label>
                    <textarea
                      rows={3}
                      value={productDraft.typicalApplications.join('\n')}
                      onChange={(e) =>
                        setProductDraft({
                          ...productDraft,
                          typicalApplications: e.target.value
                            .split('\n')
                            .map((s) => s.trim())
                            .filter(Boolean),
                        })
                      }
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Curing Guidance
                    </label>
                    <textarea
                      rows={2}
                      value={productDraft.curingGuidance || ''}
                      onChange={(e) =>
                        setProductDraft({ ...productDraft, curingGuidance: e.target.value })
                      }
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                    />
                  </div>

                  {/* Specs Table Editor */}
                  <div className="space-y-2 pt-2">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-semibold text-slate-700">
                        Technical Specifications
                      </label>
                      <button
                        type="button"
                        onClick={() =>
                          setProductDraft({
                            ...productDraft,
                            specs: [
                              ...productDraft.specs,
                              {
                                parameter: 'New Parameter',
                                standardRef: productDraft.bisStandard,
                                requirement: '-',
                                verifiedResult: '-',
                              },
                            ],
                          })
                        }
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E40AF] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add Spec Row</span>
                      </button>
                    </div>
                    <div className="space-y-2">
                      {productDraft.specs.map((spec, idx) => (
                        <div
                          key={idx}
                          className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center bg-slate-50 p-2 rounded-lg border border-slate-200"
                        >
                          <input
                            type="text"
                            value={spec.parameter}
                            onChange={(e) => {
                              const next = [...productDraft.specs];
                              next[idx] = { ...spec, parameter: e.target.value };
                              setProductDraft({ ...productDraft, specs: next });
                            }}
                            placeholder="Parameter"
                            className="sm:col-span-4 px-2 py-1.5 text-xs border border-slate-300 rounded bg-white"
                          />
                          <input
                            type="text"
                            value={spec.standardRef}
                            onChange={(e) => {
                              const next = [...productDraft.specs];
                              next[idx] = { ...spec, standardRef: e.target.value };
                              setProductDraft({ ...productDraft, specs: next });
                            }}
                            placeholder="Standard"
                            className="sm:col-span-3 px-2 py-1.5 text-xs border border-slate-300 rounded bg-white"
                          />
                          <input
                            type="text"
                            value={spec.requirement}
                            onChange={(e) => {
                              const next = [...productDraft.specs];
                              next[idx] = { ...spec, requirement: e.target.value };
                              setProductDraft({ ...productDraft, specs: next });
                            }}
                            placeholder="Requirement"
                            className="sm:col-span-4 px-2 py-1.5 text-xs border border-slate-300 rounded bg-white"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const next = productDraft.specs.filter((_, i) => i !== idx);
                              setProductDraft({ ...productDraft, specs: next });
                            }}
                            className="sm:col-span-1 flex justify-center text-red-600 hover:text-red-800 cursor-pointer"
                            aria-label="Remove specification row"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {productDraft.isEditablePlaceholder && (
                    <label className="flex items-center gap-2 text-xs text-slate-700 pt-2">
                      <input
                        type="checkbox"
                        checked={!productDraft.isEditablePlaceholder}
                        onChange={(e) =>
                          setProductDraft({
                            ...productDraft,
                            isEditablePlaceholder: !e.target.checked,
                          })
                        }
                      />
                      <span>Mark specifications as verified and remove pending banner</span>
                    </label>
                  )}

                  <div className="pt-2">
                    <button
                      type="button"
                      disabled={savingProduct}
                      onClick={handleSaveProduct}
                      className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-white bg-[#C81E1E] hover:bg-[#A61717] rounded-lg cursor-pointer"
                    >
                      <Save className="w-4 h-4" />
                      <span>{savingProduct ? 'Saving Product...' : 'Save Product Changes'}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* BANNERS, MANUFACTURING & COMPANY INFO TAB */}
        {activeTab === 'settings' && (
          <div className="space-y-6">
            {/* Company Contact Info */}
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-[#0B1F3B]">
                Company & Contact Information
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Official Mobile Number
                  </label>
                  <input
                    type="text"
                    value={companyDraft.officialMobile}
                    onChange={(e) =>
                      setCompanyDraft({ ...companyDraft, officialMobile: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    WhatsApp Number (digits with country code, e.g. 9198XXXXXXXX)
                  </label>
                  <input
                    type="text"
                    value={companyDraft.whatsappNumber}
                    onChange={(e) =>
                      setCompanyDraft({ ...companyDraft, whatsappNumber: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg font-mono-tabular"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Official Email Address
                  </label>
                  <input
                    type="email"
                    value={companyDraft.emailAddress}
                    onChange={(e) =>
                      setCompanyDraft({ ...companyDraft, emailAddress: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Google Maps Embed URL (https://www.google.com/maps/embed?...)
                  </label>
                  <input
                    type="url"
                    value={companyDraft.googleMapsEmbedUrl}
                    onChange={(e) =>
                      setCompanyDraft({ ...companyDraft, googleMapsEmbedUrl: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Registered Office Address
                  </label>
                  <textarea
                    rows={2}
                    value={companyDraft.registeredOfficeAddress}
                    onChange={(e) =>
                      setCompanyDraft({
                        ...companyDraft,
                        registeredOfficeAddress: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Manufacturing Plant Address
                  </label>
                  <textarea
                    rows={2}
                    value={companyDraft.manufacturingPlantAddress}
                    onChange={(e) =>
                      setCompanyDraft({
                        ...companyDraft,
                        manufacturingPlantAddress: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Sales Office Address
                  </label>
                  <input
                    type="text"
                    value={companyDraft.salesOfficeAddress}
                    onChange={(e) =>
                      setCompanyDraft({ ...companyDraft, salesOfficeAddress: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                </div>
              </div>
            </div>

            {/* Website Banners */}
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-[#0B1F3B]">
                Website Banners & Hero Content
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Hero Headline
                  </label>
                  <input
                    type="text"
                    value={bannersDraft.heroHeadline}
                    onChange={(e) =>
                      setBannersDraft({ ...bannersDraft, heroHeadline: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Upload Custom Hero Banner Image
                  </label>
                  <label className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#0B1F3B] bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload Banner Image</span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          handleFileUpload(file, (url) =>
                            setBannersDraft({ ...bannersDraft, heroImageUrl: url })
                          );
                        }
                      }}
                    />
                  </label>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Hero Supporting Text
                  </label>
                  <textarea
                    rows={2}
                    value={bannersDraft.heroSupportingText}
                    onChange={(e) =>
                      setBannersDraft({ ...bannersDraft, heroSupportingText: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                </div>
              </div>
            </div>

            {/* Manufacturing Editable Fields */}
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-[#0B1F3B]">
                Manufacturing & Quality Verified Fields
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Plant Location
                  </label>
                  <input
                    type="text"
                    value={mfgDraft.plantLocation}
                    onChange={(e) => setMfgDraft({ ...mfgDraft, plantLocation: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Verified Quality Certifications
                  </label>
                  <input
                    type="text"
                    value={mfgDraft.qualityCertifications}
                    onChange={(e) =>
                      setMfgDraft({ ...mfgDraft, qualityCertifications: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Manufacturing Capabilities
                  </label>
                  <textarea
                    rows={2}
                    value={mfgDraft.manufacturingCapabilities}
                    onChange={(e) =>
                      setMfgDraft({ ...mfgDraft, manufacturingCapabilities: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Laboratory Facilities
                  </label>
                  <textarea
                    rows={2}
                    value={mfgDraft.laboratoryFacilities}
                    onChange={(e) =>
                      setMfgDraft({ ...mfgDraft, laboratoryFacilities: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                </div>
              </div>
            </div>

            <div>
              <button
                type="button"
                disabled={savingSettings}
                onClick={handleSaveAllSettings}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#C81E1E] hover:bg-[#A61717] rounded-lg cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>{savingSettings ? 'Saving Settings...' : 'Save All Website Settings'}</span>
              </button>
            </div>
          </div>
        )}

        {/* TEAM ROLES TAB (Admin Only) */}
        {activeTab === 'team' && staffProfile?.role === 'admin' && (
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="p-5 border-b border-slate-200">
              <h2 className="font-display font-bold text-base text-[#0B1F3B]">
                Staff Access & Role Management
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Users appear here after signing in with Google. Grant Sales Manager or Admin
                privileges only to authorized Concead Technologies personnel.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                  <tr>
                    <th className="py-3 px-4">Email</th>
                    <th className="py-3 px-4">Name</th>
                    <th className="py-3 px-4">Current Role</th>
                    <th className="py-3 px-4 text-right">Change Role</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {teamUsers.map((u) => (
                    <tr key={u.id}>
                      <td className="py-3 px-4 font-medium text-slate-900">{u.email}</td>
                      <td className="py-3 px-4 text-slate-600">{u.name || '-'}</td>
                      <td className="py-3 px-4 font-mono-tabular text-xs font-semibold text-[#0B1F3B]">
                        {u.role}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <select
                          value={u.role}
                          onChange={(e) => handleRoleChange(u.id, e.target.value)}
                          className="px-2.5 py-1.5 text-xs border border-slate-300 rounded-lg bg-white"
                        >
                          <option value="viewer">viewer</option>
                          <option value="sales_manager">sales_manager</option>
                          <option value="admin">admin</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
