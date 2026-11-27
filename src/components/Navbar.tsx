import React, { useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { BrandLogoMark } from './BrandMark';

export const Navbar: React.FC = () => {
  const { currentPath, navigate, products } = useSite();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsMenuOpen, setProductsMenuOpen] = useState(false);

  const handleLink = (path: string) => {
    setMobileOpen(false);
    setProductsMenuOpen(false);
    navigate(path);
  };

  const isActive = (path: string) =>
    path === '/' ? currentPath === '/' : currentPath.startsWith(path);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Logo */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLink('/');
          }}
          className="flex items-center whitespace-nowrap shrink-0 group py-1"
        >
          <BrandLogoMark className="h-12 w-auto" />
          <span className="sr-only">SAFE CEMENT</span>
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-700"
          aria-label="Primary Navigation"
        >
          <a
            href="/about"
            onClick={(e) => {
              e.preventDefault();
              handleLink('/about');
            }}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
              isActive('/about')
                ? 'border-[#C81E1E] text-[#0B1F3B] font-semibold'
                : 'border-transparent hover:text-[#0B1F3B] hover:border-slate-300'
            }`}
          >
            About Us
          </a>

          <div
            className="relative"
            onMouseEnter={() => setProductsMenuOpen(true)}
            onMouseLeave={() => setProductsMenuOpen(false)}
          >
            <button
              type="button"
              onClick={() => handleLink('/products')}
              aria-expanded={productsMenuOpen}
              className={`flex items-center gap-1 whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                isActive('/products')
                  ? 'border-[#C81E1E] text-[#0B1F3B] font-semibold'
                  : 'border-transparent hover:text-[#0B1F3B] hover:border-slate-300'
              }`}
            >
              <span>Products</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {productsMenuOpen && (
              <div className="absolute left-0 top-full pt-2 w-72 z-50">
                <div className="bg-white border border-slate-200 rounded-xl shadow-xl py-2">
                  <a
                    href="/products"
                    onClick={(e) => {
                      e.preventDefault();
                      handleLink('/products');
                    }}
                    className="block px-4 py-2 text-xs font-semibold text-[#1E40AF] hover:bg-slate-50 border-b border-slate-100"
                  >
                    View All Cement Products
                  </a>
                  {products.map((p) => (
                    <a
                      key={p.slug}
                      href={`/products/${p.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLink(`/products/${p.slug}`);
                      }}
                      className={`block px-4 py-2.5 text-sm transition-colors ${
                        currentPath === `/products/${p.slug}`
                          ? 'bg-slate-50 text-[#C81E1E] font-semibold'
                          : 'text-slate-700 hover:bg-slate-50 hover:text-[#0B1F3B]'
                      }`}
                    >
                      {p.shortName}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          <a
            href="/manufacturing-quality"
            onClick={(e) => {
              e.preventDefault();
              handleLink('/manufacturing-quality');
            }}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
              isActive('/manufacturing-quality')
                ? 'border-[#C81E1E] text-[#0B1F3B] font-semibold'
                : 'border-transparent hover:text-[#0B1F3B] hover:border-slate-300'
            }`}
          >
            Manufacturing
          </a>

          <a
            href="/applications-solutions"
            onClick={(e) => {
              e.preventDefault();
              handleLink('/applications-solutions');
            }}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
              isActive('/applications-solutions')
                ? 'border-[#C81E1E] text-[#0B1F3B] font-semibold'
                : 'border-transparent hover:text-[#0B1F3B] hover:border-slate-300'
            }`}
          >
            Applications
          </a>

          <a
            href="/become-a-distributor"
            onClick={(e) => {
              e.preventDefault();
              handleLink('/become-a-distributor');
            }}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
              isActive('/become-a-distributor')
                ? 'border-[#C81E1E] text-[#0B1F3B] font-semibold'
                : 'border-transparent hover:text-[#0B1F3B] hover:border-slate-300'
            }`}
          >
            Distributors
          </a>

          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              handleLink('/contact');
            }}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
              isActive('/contact')
                ? 'border-[#C81E1E] text-[#0B1F3B] font-semibold'
                : 'border-transparent hover:text-[#0B1F3B] hover:border-slate-300'
            }`}
          >
            Contact Us
          </a>
        </nav>

        {/* Zone 3: 1 Primary CTA Button + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/enquiry"
            onClick={(e) => {
              e.preventDefault();
              handleLink('/enquiry');
            }}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#C81E1E] hover:bg-[#A61717] rounded-lg transition-colors whitespace-nowrap shrink-0 shadow-sm"
          >
            Get a Quote
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 max-h-[80vh] overflow-y-auto">
          <div className="px-4 py-4 space-y-1">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                handleLink('/');
              }}
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-800 hover:bg-slate-50"
            >
              Home
            </a>
            <a
              href="/about"
              onClick={(e) => {
                e.preventDefault();
                handleLink('/about');
              }}
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-800 hover:bg-slate-50"
            >
              About Us
            </a>
            <div className="pt-1 pb-1">
              <a
                href="/products"
                onClick={(e) => {
                  e.preventDefault();
                  handleLink('/products');
                }}
                className="block px-3 py-2 rounded-lg text-sm font-semibold text-[#0B1F3B] hover:bg-slate-50"
              >
                Our Products
              </a>
              <div className="pl-4 space-y-1 mt-1">
                {products.map((p) => (
                  <a
                    key={p.slug}
                    href={`/products/${p.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLink(`/products/${p.slug}`);
                    }}
                    className="block px-3 py-2 rounded-lg text-sm text-slate-600 hover:bg-slate-50"
                  >
                    {p.shortName}
                  </a>
                ))}
              </div>
            </div>
            <a
              href="/manufacturing-quality"
              onClick={(e) => {
                e.preventDefault();
                handleLink('/manufacturing-quality');
              }}
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-800 hover:bg-slate-50"
            >
              Manufacturing & Quality
            </a>
            <a
              href="/applications-solutions"
              onClick={(e) => {
                e.preventDefault();
                handleLink('/applications-solutions');
              }}
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-800 hover:bg-slate-50"
            >
              Applications & Solutions
            </a>
            <a
              href="/become-a-distributor"
              onClick={(e) => {
                e.preventDefault();
                handleLink('/become-a-distributor');
              }}
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-800 hover:bg-slate-50"
            >
              Become a Distributor
            </a>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                handleLink('/contact');
              }}
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-800 hover:bg-slate-50"
            >
              Contact Us
            </a>
            <div className="pt-3 flex flex-col gap-2">
              <a
                href="/enquiry"
                onClick={(e) => {
                  e.preventDefault();
                  handleLink('/enquiry');
                }}
                className="w-full text-center px-4 py-3 text-sm font-semibold text-white bg-[#C81E1E] rounded-lg"
              >
                Get a Quote
              </a>
              <a
                href="/become-a-distributor"
                onClick={(e) => {
                  e.preventDefault();
                  handleLink('/become-a-distributor');
                }}
                className="w-full text-center px-4 py-3 text-sm font-semibold text-[#0B1F3B] border border-slate-300 rounded-lg"
              >
                Become a Distributor
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
