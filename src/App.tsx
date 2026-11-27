import React from 'react';
import { AuthProvider } from './context/AuthContext';
import { SiteProvider, useSite } from './context/SiteContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ProductsCatalogPage } from './pages/ProductsCatalogPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ManufacturingQualityPage } from './pages/ManufacturingQualityPage';
import { ApplicationsSolutionsPage } from './pages/ApplicationsSolutionsPage';
import { DistributorPage } from './pages/DistributorPage';
import { EnquiryPage } from './pages/EnquiryPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';

const AppRouter: React.FC = () => {
  const { currentPath, navigate } = useSite();
  const path = currentPath === '/' ? '/' : currentPath.replace(/\/+$/, '');

  const isAdminRoute = path === '/admin';

  const renderPage = () => {
    if (path === '/') return <HomePage />;
    if (path === '/about') return <AboutPage />;
    if (path === '/products') return <ProductsCatalogPage />;
    if (path === '/products/opc-43-grade-trade') {
      return <ProductDetailPage slug="opc-43-grade-trade" />;
    }
    if (path === '/products/opc-43-grade-non-trade') {
      return <ProductDetailPage slug="opc-43-grade-non-trade" />;
    }
    if (path === '/products/opc-53-grade') {
      return <ProductDetailPage slug="opc-53-grade" />;
    }
    if (path === '/products/ppc-cement') {
      return <ProductDetailPage slug="ppc-cement" />;
    }
    if (path === '/products/safe-plus-cement') {
      return <ProductDetailPage slug="safe-plus-cement" />;
    }
    if (path === '/manufacturing-quality') return <ManufacturingQualityPage />;
    if (path === '/applications-solutions') return <ApplicationsSolutionsPage />;
    if (path === '/become-a-distributor') return <DistributorPage />;
    if (path === '/enquiry') return <EnquiryPage />;
    if (path === '/contact') return <ContactPage />;
    if (path === '/privacy-policy') return <PrivacyPolicyPage />;
    if (path === '/admin') return <AdminDashboardPage />;

    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center space-y-4">
        <div className="text-xs font-semibold uppercase tracking-wider text-[#C81E1E]">
          404 · Page Not Found
        </div>
        <h1 className="font-display text-3xl font-bold text-[#0B1F3B]">
          The requested page could not be found
        </h1>
        <p className="text-sm text-slate-600 max-w-md">
          Explore our SAFE CEMENT products or request a quotation directly from our home page.
        </p>
        <button
          type="button"
          onClick={() => navigate('/')}
          className="px-6 py-2.5 text-sm font-semibold text-white bg-[#0B1F3B] hover:bg-[#15315B] rounded-lg cursor-pointer"
        >
          Go to Home Page
        </button>
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {!isAdminRoute && <Navbar />}
      <main className="flex-1">{renderPage()}</main>
      {!isAdminRoute && <Footer />}
    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <SiteProvider>
        <AppRouter />
      </SiteProvider>
    </AuthProvider>
  );
}
