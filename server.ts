import 'dotenv/config';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import express, { Request, Response } from 'express';
import multer from 'multer';
import { createServer as createViteServer } from 'vite';
import {
  createDistributorApplicationRecord,
  createEnquiryRecord,
  getAdminAnalytics,
  getAllProducts,
  getProductBySlug,
  getPublicSettings,
  listDistributorApplications,
  listEnquiries,
  listStaffUsers,
  updateDistributorApplicationById,
  updateEnquiryById,
  updateEnquiryEmailStatus,
  updateProductBySlug,
  updateUserRole,
  upsertSetting,
} from './src/db/queries.ts';
import { AuthRequest, requireAdmin, requireAuth, requireStaff } from './src/middleware/auth.ts';
import { sendSubmissionEmails } from './src/lib/mailer.ts';
import { generateProductDatasheetPdf } from './src/lib/pdf.ts';
import { DISTRIBUTOR_STATUSES, ENQUIRY_STATUSES } from './src/data/defaults.ts';

const app = express();
const PORT = 3000;

app.set('trust proxy', 1);
app.use(express.json({ limit: '2mb' }));

// Security headers for static/upload delivery
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

// Uploads directory with strict confinement
const uploadsDir = path.resolve(process.cwd(), 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const uploadStorage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadsDir),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase().replace(/[^a-z0-9.]/g, '');
    const safeBase = path
      .basename(file.originalname, path.extname(file.originalname))
      .toLowerCase()
      .replace(/[^a-z0-9_-]/g, '-')
      .slice(0, 40);
    cb(null, `${safeBase || 'asset'}-${Date.now()}-${crypto.randomBytes(4).toString('hex')}${ext}`);
  },
});

const upload = multer({
  storage: uploadStorage,
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const allowedMimes = new Set([
      'image/jpeg',
      'image/png',
      'image/webp',
      'application/pdf',
    ]);
    if (allowedMimes.has(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only JPG, PNG, WebP images and PDF datasheets are permitted.'));
    }
  },
});

// Serve uploaded files safely with path confinement
app.get('/uploads/:filename', (req: Request, res: Response) => {
  const filename = String(req.params.filename || '').replace(/[^a-zA-Z0-9._-]/g, '');
  if (!filename) {
    return res.status(400).send('Invalid filename');
  }
  const resolvedPath = path.resolve(uploadsDir, filename);
  if (!resolvedPath.startsWith(uploadsDir + path.sep)) {
    return res.status(403).send('Forbidden');
  }
  if (!fs.existsSync(resolvedPath)) {
    return res.status(404).send('File not found');
  }
  res.sendFile(resolvedPath);
});

// Simple in-memory rate limiter for public lead submissions
const submissionRateMap = new Map<string, { count: number; resetAt: number }>();

function getClientIpHash(req: Request): string {
  const ip =
    (req.headers['x-forwarded-for'] as string)?.split(',')[0]?.trim() ||
    req.socket.remoteAddress ||
    'unknown';
  return crypto.createHash('sha256').update(ip).digest('hex').slice(0, 16);
}

function checkRateLimit(ipHash: string, maxRequests = 10, windowMs = 15 * 60 * 1000): boolean {
  const now = Date.now();
  const entry = submissionRateMap.get(ipHash);
  if (!entry || now > entry.resetAt) {
    submissionRateMap.set(ipHash, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (entry.count >= maxRequests) {
    return false;
  }
  entry.count += 1;
  return true;
}

function cleanStr(val: unknown, maxLen = 500): string {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

function isValidMobile(val: string): boolean {
  const digits = val.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15;
}

function isValidEmail(val: string): boolean {
  if (!val) return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
}

function escapeCsvCell(val: unknown): string {
  let str = String(val ?? '');
  if (/^[=+\-@\t\r]/.test(str)) {
    str = `'${str}`;
  }
  return `"${str.replace(/"/g, '""')}"`;
}

// SEO endpoints
app.get('/robots.txt', (req: Request, res: Response) => {
  const baseUrl = process.env.APP_URL || `${req.protocol}://${req.get('host')}`;
  res.type('text/plain').send(
    [
      'User-agent: *',
      'Allow: /',
      'Disallow: /admin',
      'Disallow: /api/',
      `Sitemap: ${baseUrl.replace(/\/$/, '')}/sitemap.xml`,
    ].join('\n')
  );
});

app.get('/sitemap.xml', (req: Request, res: Response) => {
  const baseUrl = (process.env.APP_URL || `${req.protocol}://${req.get('host')}`).replace(/\/$/, '');
  const today = new Date().toISOString().split('T')[0];
  const routes = [
    { path: '/', priority: '1.0', changefreq: 'weekly' },
    { path: '/about', priority: '0.8', changefreq: 'monthly' },
    { path: '/products', priority: '0.9', changefreq: 'weekly' },
    { path: '/products/opc-43-grade-trade', priority: '0.9', changefreq: 'monthly' },
    { path: '/products/opc-43-grade-non-trade', priority: '0.9', changefreq: 'monthly' },
    { path: '/products/opc-53-grade', priority: '0.9', changefreq: 'monthly' },
    { path: '/products/ppc-cement', priority: '0.9', changefreq: 'monthly' },
    { path: '/products/safe-plus-cement', priority: '0.8', changefreq: 'monthly' },
    { path: '/manufacturing-quality', priority: '0.8', changefreq: 'monthly' },
    { path: '/applications-solutions', priority: '0.8', changefreq: 'monthly' },
    { path: '/become-a-distributor', priority: '0.9', changefreq: 'monthly' },
    { path: '/enquiry', priority: '0.9', changefreq: 'monthly' },
    { path: '/contact', priority: '0.8', changefreq: 'monthly' },
    { path: '/privacy-policy', priority: '0.4', changefreq: 'yearly' },
  ];

  const urls = routes
    .map(
      (r) =>
        `  <url>\n    <loc>${baseUrl}${r.path}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${r.changefreq}</changefreq>\n    <priority>${r.priority}</priority>\n  </url>`
    )
    .join('\n');

  res
    .type('application/xml')
    .send(
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`
    );
});

// Public API Routes
app.get('/api/public/bootstrap', async (_req: Request, res: Response) => {
  try {
    const [productsList, settings] = await Promise.all([getAllProducts(), getPublicSettings()]);
    res.json({
      products: productsList,
      ...settings,
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Failed to load site data' });
  }
});

app.get('/api/products', async (_req: Request, res: Response) => {
  try {
    const items = await getAllProducts();
    res.json(items);
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Failed to load products' });
  }
});

app.get('/api/products/:slug', async (req: Request, res: Response) => {
  try {
    const item = await getProductBySlug(String(req.params.slug || ''));
    if (!item) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json(item);
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Failed to load product' });
  }
});

app.get('/api/products/:slug/datasheet', async (req: Request, res: Response) => {
  try {
    const product = await getProductBySlug(String(req.params.slug || ''));
    if (!product) {
      return res.status(404).send('Product not found');
    }
    if (product.datasheetUrl && product.datasheetUrl.startsWith('/uploads/')) {
      const filename = product.datasheetUrl.replace('/uploads/', '').replace(/[^a-zA-Z0-9._-]/g, '');
      const resolvedPath = path.resolve(uploadsDir, filename);
      if (resolvedPath.startsWith(uploadsDir + path.sep) && fs.existsSync(resolvedPath)) {
        res.setHeader(
          'Content-Disposition',
          `attachment; filename="${product.datasheetFilename || `${product.slug}-datasheet.pdf`}"`
        );
        return res.sendFile(resolvedPath);
      }
    }

    const { companyInfo } = await getPublicSettings();
    const pdfBuffer = generateProductDatasheetPdf({
      name: product.name,
      categoryLabel: product.categoryLabel,
      bisStandard: product.bisStandard,
      packaging: product.packaging,
      overview: product.overview,
      specs: product.specs,
      applications: product.typicalApplications,
      contactPhone: companyInfo.officialMobile,
      contactEmail: companyInfo.emailAddress,
    });

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="${product.slug}-technical-datasheet.pdf"`
    );
    res.send(pdfBuffer);
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Failed to generate datasheet' });
  }
});

// Public Customer Enquiry Submission
app.post('/api/enquiries', async (req: Request, res: Response) => {
  const ipHash = getClientIpHash(req);
  if (!checkRateLimit(ipHash, 10, 15 * 60 * 1000)) {
    return res.status(429).json({
      error: 'Too many submissions from your connection. Please try again in 15 minutes.',
    });
  }

  const body = req.body || {};
  // Honeypot spam protection
  if (cleanStr(body.website_url, 100) !== '') {
    return res.status(400).json({ error: 'Invalid submission detected.' });
  }

  const customerName = cleanStr(body.customerName, 120);
  const companyName = cleanStr(body.companyName, 160);
  const mobileNumber = cleanStr(body.mobileNumber, 25);
  const email = cleanStr(body.email, 160);
  const state = cleanStr(body.state, 80);
  const district = cleanStr(body.district, 80);
  const city = cleanStr(body.city, 80);
  const customerCategory = cleanStr(body.customerCategory, 60);
  const productSelection = cleanStr(body.productSelection, 100);
  const quantity = cleanStr(body.quantity, 40);
  const quantityUnit = cleanStr(body.quantityUnit, 10) === 'Bags' ? 'Bags' : 'MT';
  const deliveryLocation = cleanStr(body.deliveryLocation, 200);
  const expectedPurchaseDate = cleanStr(body.expectedPurchaseDate, 40);
  const additionalRequirements = cleanStr(body.additionalRequirements, 1500);
  const source = cleanStr(body.source, 40) || 'enquiry_page';
  const consentAccepted = body.consentAccepted === true;

  if (!customerName || customerName.length < 2) {
    return res.status(400).json({ error: 'Please enter a valid customer name.' });
  }
  if (!isValidMobile(mobileNumber)) {
    return res.status(400).json({ error: 'Please enter a valid 10-digit mobile number.' });
  }
  if (!isValidEmail(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }
  if (!state || !city) {
    return res.status(400).json({ error: 'Please provide both State and City.' });
  }
  if (!productSelection || !quantity) {
    return res.status(400).json({ error: 'Please select a product and required quantity.' });
  }
  if (!consentAccepted) {
    return res.status(400).json({ error: 'Please accept the privacy consent checkbox before submitting.' });
  }

  try {
    const record = await createEnquiryRecord({
      source,
      customerName,
      companyName: companyName || null,
      mobileNumber,
      email: email || null,
      state,
      district: district || null,
      city,
      customerCategory: customerCategory || 'Individual Customer',
      productSelection,
      quantity,
      quantityUnit,
      deliveryLocation: deliveryLocation || null,
      expectedPurchaseDate: expectedPurchaseDate || null,
      additionalRequirements: additionalRequirements || null,
      consentAccepted: true,
      ipHash,
      emailNotificationStatus: 'pending',
    });

    const { companyInfo } = await getPublicSettings();
    const emailStatus = await sendSubmissionEmails({
      type: 'enquiry',
      referenceNumber: record.referenceNumber,
      customerName,
      customerEmail: email || null,
      mobileNumber,
      salesRecipientEmail: companyInfo.emailAddress,
      summaryLines: [
        `Company: ${companyName || 'N/A'}`,
        `Category: ${record.customerCategory}`,
        `Product: ${productSelection}`,
        `Quantity: ${quantity} ${quantityUnit}`,
        `Location: ${city}, ${district ? district + ', ' : ''}${state}`,
        deliveryLocation ? `Delivery Location: ${deliveryLocation}` : '',
        expectedPurchaseDate ? `Expected Purchase Date: ${expectedPurchaseDate}` : '',
        additionalRequirements ? `Notes: ${additionalRequirements}` : '',
      ].filter(Boolean),
    });

    await updateEnquiryEmailStatus(record.id, emailStatus);

    res.status(201).json({
      success: true,
      referenceNumber: record.referenceNumber,
      message: 'Your enquiry has been securely recorded. Our sales desk will contact you shortly.',
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Unable to submit enquiry at this time.' });
  }
});

// Public Distributor Application Submission
app.post('/api/distributors', async (req: Request, res: Response) => {
  const ipHash = getClientIpHash(req);
  if (!checkRateLimit(ipHash, 6, 15 * 60 * 1000)) {
    return res.status(429).json({
      error: 'Too many applications submitted recently. Please try again later.',
    });
  }

  const body = req.body || {};
  if (cleanStr(body.website_url, 100) !== '') {
    return res.status(400).json({ error: 'Invalid submission detected.' });
  }

  const applicantName = cleanStr(body.applicantName, 120);
  const firmName = cleanStr(body.firmName, 180);
  const mobileNumber = cleanStr(body.mobileNumber, 25);
  const whatsappNumber = cleanStr(body.whatsappNumber, 25);
  const email = cleanStr(body.email, 160);
  const gstNumber = cleanStr(body.gstNumber, 30);
  const state = cleanStr(body.state, 80);
  const district = cleanStr(body.district, 80);
  const city = cleanStr(body.city, 80);
  const businessAddress = cleanStr(body.businessAddress, 400);
  const existingBusinessType = cleanStr(body.existingBusinessType, 100);
  const currentBrands = cleanStr(body.currentBrands, 250);
  const estimatedMonthlyCapacityMt = cleanStr(body.estimatedMonthlyCapacityMt, 50);
  const warehouseAvailability = cleanStr(body.warehouseAvailability, 120);
  const investmentCapacity = cleanStr(body.investmentCapacity, 80);
  const additionalRemarks = cleanStr(body.additionalRemarks, 1500);
  const consentAccepted = body.consentAccepted === true;

  if (!applicantName || !firmName) {
    return res.status(400).json({ error: 'Applicant Name and Firm / Company Name are required.' });
  }
  if (!isValidMobile(mobileNumber) || !isValidMobile(whatsappNumber)) {
    return res.status(400).json({ error: 'Please enter valid Mobile and WhatsApp numbers.' });
  }
  if (!email || !isValidEmail(email)) {
    return res.status(400).json({ error: 'Please enter a valid business email address.' });
  }
  if (!state || !district || !city || !businessAddress) {
    return res.status(400).json({ error: 'Complete location and business address fields are required.' });
  }
  if (!existingBusinessType || !estimatedMonthlyCapacityMt || !warehouseAvailability) {
    return res.status(400).json({
      error: 'Please fill Existing Business Type, Estimated Monthly Capacity, and Warehouse Availability.',
    });
  }
  if (!consentAccepted) {
    return res.status(400).json({ error: 'Please confirm your consent to submit this application.' });
  }

  try {
    const record = await createDistributorApplicationRecord({
      applicantName,
      firmName,
      mobileNumber,
      whatsappNumber,
      email,
      gstNumber: gstNumber || null,
      state,
      district,
      city,
      businessAddress,
      existingBusinessType,
      currentBrands: currentBrands || null,
      estimatedMonthlyCapacityMt,
      warehouseAvailability,
      investmentCapacity: investmentCapacity || null,
      additionalRemarks: additionalRemarks || null,
      consentAccepted: true,
    });

    const { companyInfo } = await getPublicSettings();
    await sendSubmissionEmails({
      type: 'distributor',
      referenceNumber: record.referenceNumber,
      customerName: applicantName,
      customerEmail: email,
      mobileNumber,
      salesRecipientEmail: companyInfo.emailAddress,
      summaryLines: [
        `Firm Name: ${firmName}`,
        `Location: ${city}, ${district}, ${state}`,
        `Business Type: ${existingBusinessType}`,
        `Est. Monthly Capacity: ${estimatedMonthlyCapacityMt} MT`,
        `Warehouse: ${warehouseAvailability}`,
        gstNumber ? `GST: ${gstNumber}` : '',
      ].filter(Boolean),
    });

    res.status(201).json({
      success: true,
      referenceNumber: record.referenceNumber,
      message: 'Your distributor application has been received and logged for review.',
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Unable to submit distributor application.' });
  }
});

// Auth profile endpoint
app.get('/api/auth/me', requireAuth, (req: AuthRequest, res: Response) => {
  res.json({
    user: req.dbUser,
  });
});

// Admin / Staff Protected Routes
app.get('/api/admin/overview', requireAuth, requireStaff, async (_req: AuthRequest, res: Response) => {
  try {
    const analytics = await getAdminAnalytics();
    res.json(analytics);
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Failed to load analytics' });
  }
});

app.get('/api/admin/enquiries', requireAuth, requireStaff, async (_req: AuthRequest, res: Response) => {
  try {
    const rows = await listEnquiries();
    res.json(rows);
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Failed to load enquiries' });
  }
});

app.patch('/api/admin/enquiries/:id', requireAuth, requireStaff, async (req: AuthRequest, res: Response) => {
  const id = Number(req.params.id);
  const status = cleanStr(req.body?.status, 40);
  const followUpNotes =
    typeof req.body?.followUpNotes === 'string' ? req.body.followUpNotes.slice(0, 2000) : undefined;

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'Invalid enquiry ID' });
  }
  if (!ENQUIRY_STATUSES.includes(status as any)) {
    return res.status(400).json({ error: 'Invalid enquiry status' });
  }

  try {
    const updated = await updateEnquiryById(id, status, followUpNotes);
    if (!updated) {
      return res.status(404).json({ error: 'Enquiry not found' });
    }
    res.json(updated);
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Failed to update enquiry' });
  }
});

app.get('/api/admin/enquiries/export', requireAuth, requireStaff, async (_req: AuthRequest, res: Response) => {
  try {
    const rows = await listEnquiries();
    const headers = [
      'Reference Number',
      'Date',
      'Status',
      'Source',
      'Customer Name',
      'Company Name',
      'Mobile Number',
      'Email',
      'Category',
      'Product',
      'Quantity',
      'Unit',
      'State',
      'District',
      'City',
      'Delivery Location',
      'Expected Purchase Date',
      'Requirements',
      'Follow-up Notes',
    ];
    const csvLines = [
      headers.map(escapeCsvCell).join(','),
      ...rows.map((r) =>
        [
          r.referenceNumber,
          new Date(r.createdAt).toISOString(),
          r.status,
          r.source,
          r.customerName,
          r.companyName || '',
          r.mobileNumber,
          r.email || '',
          r.customerCategory,
          r.productSelection,
          r.quantity,
          r.quantityUnit,
          r.state,
          r.district || '',
          r.city,
          r.deliveryLocation || '',
          r.expectedPurchaseDate || '',
          r.additionalRequirements || '',
          r.followUpNotes || '',
        ]
          .map(escapeCsvCell)
          .join(',')
      ),
    ];

    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="safe-cement-enquiries.csv"');
    res.send(csvLines.join('\r\n'));
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Failed to export enquiries' });
  }
});

app.get('/api/admin/distributors', requireAuth, requireStaff, async (_req: AuthRequest, res: Response) => {
  try {
    const rows = await listDistributorApplications();
    res.json(rows);
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Failed to load distributor applications' });
  }
});

app.patch(
  '/api/admin/distributors/:id',
  requireAuth,
  requireStaff,
  async (req: AuthRequest, res: Response) => {
    const id = Number(req.params.id);
    const status = cleanStr(req.body?.status, 40);
    const reviewNotes =
      typeof req.body?.reviewNotes === 'string' ? req.body.reviewNotes.slice(0, 2000) : undefined;

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: 'Invalid application ID' });
    }
    if (!DISTRIBUTOR_STATUSES.includes(status as any)) {
      return res.status(400).json({ error: 'Invalid distributor status' });
    }

    try {
      const updated = await updateDistributorApplicationById(id, status, reviewNotes);
      if (!updated) {
        return res.status(404).json({ error: 'Application not found' });
      }
      res.json(updated);
    } catch (error: any) {
      res.status(500).json({ error: error.message || 'Failed to update application' });
    }
  }
);

app.put('/api/admin/products/:slug', requireAuth, requireStaff, async (req: AuthRequest, res: Response) => {
  const slug = cleanStr(req.params.slug, 80);
  if (!slug) {
    return res.status(400).json({ error: 'Invalid product slug' });
  }
  try {
    const updated = await updateProductBySlug(slug, req.body || {});
    if (!updated) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json(updated);
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Failed to update product' });
  }
});

app.put('/api/admin/settings/:key', requireAuth, requireStaff, async (req: AuthRequest, res: Response) => {
  const key = cleanStr(req.params.key, 40);
  if (!['company_info', 'home_banners', 'manufacturing_info'].includes(key)) {
    return res.status(400).json({ error: 'Invalid settings key' });
  }
  try {
    await upsertSetting(key, req.body || {});
    const settings = await getPublicSettings();
    res.json(settings);
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Failed to update settings' });
  }
});

app.post(
  '/api/admin/upload',
  requireAuth,
  requireStaff,
  upload.single('file'),
  (req: AuthRequest, res: Response) => {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }
    res.json({
      url: `/uploads/${req.file.filename}`,
      originalName: req.file.originalname,
      mimeType: req.file.mimetype,
    });
  }
);

app.get('/api/admin/users', requireAuth, requireAdmin, async (_req: AuthRequest, res: Response) => {
  try {
    const rows = await listStaffUsers();
    res.json(rows);
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Failed to load users' });
  }
});

app.patch('/api/admin/users/:id', requireAuth, requireAdmin, async (req: AuthRequest, res: Response) => {
  const id = Number(req.params.id);
  const role = cleanStr(req.body?.role, 30);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'Invalid user ID' });
  }
  if (!['admin', 'sales_manager', 'viewer'].includes(role)) {
    return res.status(400).json({ error: 'Invalid role' });
  }
  try {
    const updated = await updateUserRole(id, role);
    if (!updated) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(updated);
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Failed to update user role' });
  }
});

// Upload error handler
app.use((err: any, _req: Request, res: Response, next: any) => {
  if (err && err.message) {
    return res.status(400).json({ error: err.message });
  }
  next(err);
});

async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SAFE CEMENT server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
