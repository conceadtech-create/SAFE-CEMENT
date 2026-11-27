import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  CompanyInfo,
  DEFAULT_COMPANY_INFO,
  DEFAULT_HOME_BANNERS,
  DEFAULT_MANUFACTURING_INFO,
  DEFAULT_PRODUCTS,
  HomeBanners,
  ManufacturingInfo,
  ProductRecord,
} from '../data/defaults';

interface SiteContextValue {
  products: ProductRecord[];
  companyInfo: CompanyInfo;
  homeBanners: HomeBanners;
  manufacturingInfo: ManufacturingInfo;
  loading: boolean;
  currentPath: string;
  navigate: (to: string) => void;
  refreshSiteData: () => Promise<void>;
  buildWhatsAppUrl: (customMessage?: string) => string;
}

const SiteContext = createContext<SiteContextValue | undefined>(undefined);

export const SiteProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<ProductRecord[]>(DEFAULT_PRODUCTS);
  const [companyInfo, setCompanyInfo] = useState<CompanyInfo>(DEFAULT_COMPANY_INFO);
  const [homeBanners, setHomeBanners] = useState<HomeBanners>(DEFAULT_HOME_BANNERS);
  const [manufacturingInfo, setManufacturingInfo] = useState<ManufacturingInfo>(
    DEFAULT_MANUFACTURING_INFO
  );
  const [loading, setLoading] = useState<boolean>(true);
  const [currentPath, setCurrentPath] = useState<string>(() => window.location.pathname || '/');

  const refreshSiteData = useCallback(async () => {
    try {
      const res = await fetch('/api/public/bootstrap');
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.products) && data.products.length > 0) {
          setProducts(data.products);
        }
        if (data.companyInfo) setCompanyInfo(data.companyInfo);
        if (data.homeBanners) setHomeBanners(data.homeBanners);
        if (data.manufacturingInfo) setManufacturingInfo(data.manufacturingInfo);
      }
    } catch (err) {
      console.error('Failed to load site data:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshSiteData();
  }, [refreshSiteData]);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to: string) => {
    const [rawPath, hashPart] = to.split('#');
    const targetPath = rawPath || '/';
    if (targetPath !== window.location.pathname) {
      window.history.pushState({}, '', to);
      setCurrentPath(targetPath);
    }
    if (hashPart) {
      setTimeout(() => {
        const el = document.getElementById(hashPart);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const buildWhatsAppUrl = useCallback(
    (customMessage?: string) => {
      const digits = (companyInfo.whatsappNumber || '919800000000').replace(/\D/g, '');
      const phone = digits.length >= 10 ? digits : '919800000000';
      const msg =
        customMessage ||
        'Hello SAFE CEMENT Team, I would like to know more about your cement products and request a quotation.';
      return `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
    },
    [companyInfo.whatsappNumber]
  );

  return (
    <SiteContext.Provider
      value={{
        products,
        companyInfo,
        homeBanners,
        manufacturingInfo,
        loading,
        currentPath,
        navigate,
        refreshSiteData,
        buildWhatsAppUrl,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
};

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error('useSite must be used inside SiteProvider');
  return ctx;
}

export function usePageSeo(options: {
  title: string;
  description: string;
  canonicalPath: string;
  structuredData?: Record<string, unknown> | null;
}) {
  useEffect(() => {
    document.title = options.title;

    const setMeta = (selector: string, attrName: string, attrVal: string, content: string) => {
      let el = document.querySelector(selector) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attrName, attrVal);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMeta('meta[name="description"]', 'name', 'description', options.description);
    setMeta('meta[property="og:title"]', 'property', 'og:title', options.title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', options.description);
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', options.title);
    setMeta(
      'meta[name="twitter:description"]',
      'name',
      'twitter:description',
      options.description
    );

    const canonicalUrl = `${window.location.origin}${options.canonicalPath}`;
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);
    setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);

    const ldId = 'dynamic-page-jsonld';
    const existingLd = document.getElementById(ldId);
    if (existingLd) existingLd.remove();

    if (options.structuredData) {
      const script = document.createElement('script');
      script.id = ldId;
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(options.structuredData);
      document.head.appendChild(script);
    }
  }, [options.title, options.description, options.canonicalPath, options.structuredData]);
}
