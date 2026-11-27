import crypto from 'crypto';
import { desc, eq, sql } from 'drizzle-orm';
import { db } from './index.ts';
import {
  distributorApplications,
  enquiries,
  products,
  siteSettings,
  users,
} from './schema.ts';
import {
  CompanyInfo,
  DEFAULT_COMPANY_INFO,
  DEFAULT_HOME_BANNERS,
  DEFAULT_MANUFACTURING_INFO,
  DEFAULT_PRODUCTS,
  HomeBanners,
  ManufacturingInfo,
  ProductRecord,
} from '../data/defaults.ts';

let seedInitPromise: Promise<void> | null = null;

export async function ensureSeeded(): Promise<void> {
  if (!seedInitPromise) {
    seedInitPromise = (async () => {
      try {
        const existingProducts = await db.select({ slug: products.slug }).from(products).limit(1);
        if (existingProducts.length === 0) {
          for (const p of DEFAULT_PRODUCTS) {
            await db
              .insert(products)
              .values({
                slug: p.slug,
                name: p.name,
                shortName: p.shortName,
                categoryLabel: p.categoryLabel,
                shortDescription: p.shortDescription,
                overview: p.overview,
                channelNote: p.channelNote || null,
                bagImageUrl: p.bagImageUrl,
                datasheetUrl: p.datasheetUrl || null,
                datasheetFilename: p.datasheetFilename || null,
                packaging: p.packaging,
                bisStandard: p.bisStandard,
                keyCharacteristicsJson: JSON.stringify(p.keyCharacteristics),
                typicalApplicationsJson: JSON.stringify(p.typicalApplications),
                benefitsJson: JSON.stringify(p.benefits),
                specsJson: JSON.stringify(p.specs),
                faqsJson: JSON.stringify(p.faqs),
                curingGuidance: p.curingGuidance || null,
                isEditablePlaceholder: p.isEditablePlaceholder,
                displayOrder: p.displayOrder,
              })
              .onConflictDoNothing({ target: products.slug });
          }
        }

        const defaultSettings: Array<{ key: string; value: unknown }> = [
          { key: 'company_info', value: DEFAULT_COMPANY_INFO },
          { key: 'home_banners', value: DEFAULT_HOME_BANNERS },
          { key: 'manufacturing_info', value: DEFAULT_MANUFACTURING_INFO },
        ];

        for (const s of defaultSettings) {
          await db
            .insert(siteSettings)
            .values({
              key: s.key,
              valueJson: JSON.stringify(s.value),
            })
            .onConflictDoNothing({ target: siteSettings.key });
        }
      } catch (err) {
        seedInitPromise = null;
        console.error('Lazy seed failed:', err);
        throw new Error('Failed to initialize default website data.', { cause: err });
      }
    })();
  }
  return seedInitPromise;
}

function mapProductRow(row: typeof products.$inferSelect): ProductRecord {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    shortName: row.shortName,
    categoryLabel: row.categoryLabel,
    shortDescription: row.shortDescription,
    overview: row.overview,
    channelNote: row.channelNote,
    bagImageUrl: row.bagImageUrl,
    datasheetUrl: row.datasheetUrl,
    datasheetFilename: row.datasheetFilename,
    packaging: row.packaging,
    bisStandard: row.bisStandard,
    keyCharacteristics: safeParseJson(row.keyCharacteristicsJson, []),
    typicalApplications: safeParseJson(row.typicalApplicationsJson, []),
    benefits: safeParseJson(row.benefitsJson, []),
    specs: safeParseJson(row.specsJson, []),
    faqs: safeParseJson(row.faqsJson, []),
    curingGuidance: row.curingGuidance,
    isEditablePlaceholder: row.isEditablePlaceholder,
    displayOrder: row.displayOrder,
  };
}

function safeParseJson<T>(raw: string, fallback: T): T {
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export async function getAllProducts(): Promise<ProductRecord[]> {
  await ensureSeeded();
  try {
    const rows = await db.select().from(products).orderBy(products.displayOrder);
    return rows.map(mapProductRow);
  } catch (error) {
    console.error('Database query failed (getAllProducts):', error);
    throw new Error('Unable to load product catalog.', { cause: error });
  }
}

export async function getProductBySlug(slug: string): Promise<ProductRecord | null> {
  await ensureSeeded();
  try {
    const rows = await db.select().from(products).where(eq(products.slug, slug)).limit(1);
    return rows.length > 0 ? mapProductRow(rows[0]) : null;
  } catch (error) {
    console.error('Database query failed (getProductBySlug):', error);
    throw new Error('Unable to load product details.', { cause: error });
  }
}

export async function updateProductBySlug(slug: string, data: Partial<ProductRecord>) {
  await ensureSeeded();
  try {
    const updatePayload: Partial<typeof products.$inferInsert> = {
      updatedAt: new Date(),
    };
    if (data.name !== undefined) updatePayload.name = data.name;
    if (data.shortName !== undefined) updatePayload.shortName = data.shortName;
    if (data.categoryLabel !== undefined) updatePayload.categoryLabel = data.categoryLabel;
    if (data.shortDescription !== undefined) updatePayload.shortDescription = data.shortDescription;
    if (data.overview !== undefined) updatePayload.overview = data.overview;
    if (data.channelNote !== undefined) updatePayload.channelNote = data.channelNote;
    if (data.bagImageUrl !== undefined) updatePayload.bagImageUrl = data.bagImageUrl;
    if (data.datasheetUrl !== undefined) updatePayload.datasheetUrl = data.datasheetUrl;
    if (data.datasheetFilename !== undefined) updatePayload.datasheetFilename = data.datasheetFilename;
    if (data.packaging !== undefined) updatePayload.packaging = data.packaging;
    if (data.bisStandard !== undefined) updatePayload.bisStandard = data.bisStandard;
    if (data.curingGuidance !== undefined) updatePayload.curingGuidance = data.curingGuidance;
    if (data.isEditablePlaceholder !== undefined) {
      updatePayload.isEditablePlaceholder = data.isEditablePlaceholder;
    }
    if (data.keyCharacteristics !== undefined) {
      updatePayload.keyCharacteristicsJson = JSON.stringify(data.keyCharacteristics);
    }
    if (data.typicalApplications !== undefined) {
      updatePayload.typicalApplicationsJson = JSON.stringify(data.typicalApplications);
    }
    if (data.benefits !== undefined) {
      updatePayload.benefitsJson = JSON.stringify(data.benefits);
    }
    if (data.specs !== undefined) {
      updatePayload.specsJson = JSON.stringify(data.specs);
    }
    if (data.faqs !== undefined) {
      updatePayload.faqsJson = JSON.stringify(data.faqs);
    }

    const updated = await db
      .update(products)
      .set(updatePayload)
      .where(eq(products.slug, slug))
      .returning();

    return updated.length > 0 ? mapProductRow(updated[0]) : null;
  } catch (error) {
    console.error('Database update failed (updateProductBySlug):', error);
    throw new Error('Unable to update product.', { cause: error });
  }
}

export async function getPublicSettings(): Promise<{
  companyInfo: CompanyInfo;
  homeBanners: HomeBanners;
  manufacturingInfo: ManufacturingInfo;
}> {
  await ensureSeeded();
  try {
    const rows = await db.select().from(siteSettings);
    const map = new Map(rows.map((r) => [r.key, r.valueJson]));
    return {
      companyInfo: safeParseJson(map.get('company_info') || '', DEFAULT_COMPANY_INFO),
      homeBanners: safeParseJson(map.get('home_banners') || '', DEFAULT_HOME_BANNERS),
      manufacturingInfo: safeParseJson(map.get('manufacturing_info') || '', DEFAULT_MANUFACTURING_INFO),
    };
  } catch (error) {
    console.error('Database query failed (getPublicSettings):', error);
    throw new Error('Unable to load site configuration.', { cause: error });
  }
}

export async function upsertSetting(key: string, value: unknown) {
  await ensureSeeded();
  try {
    const json = JSON.stringify(value);
    await db
      .insert(siteSettings)
      .values({ key, valueJson: json, updatedAt: new Date() })
      .onConflictDoUpdate({
        target: siteSettings.key,
        set: { valueJson: json, updatedAt: new Date() },
      });
  } catch (error) {
    console.error('Database upsert failed (upsertSetting):', error);
    throw new Error('Unable to save settings.', { cause: error });
  }
}

export function generateReferenceNumber(prefix: 'SC-ENQ' | 'SC-DIST'): string {
  const year = new Date().getFullYear();
  const rand = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `${prefix}-${year}-${rand}`;
}

export async function createEnquiryRecord(input: {
  source: string;
  customerName: string;
  companyName?: string | null;
  mobileNumber: string;
  email?: string | null;
  state: string;
  district?: string | null;
  city: string;
  customerCategory: string;
  productSelection: string;
  quantity: string;
  quantityUnit: string;
  deliveryLocation?: string | null;
  expectedPurchaseDate?: string | null;
  additionalRequirements?: string | null;
  consentAccepted: boolean;
  ipHash?: string | null;
  emailNotificationStatus: string;
}) {
  try {
    const referenceNumber = generateReferenceNumber('SC-ENQ');
    const [inserted] = await db
      .insert(enquiries)
      .values({
        referenceNumber,
        source: input.source,
        customerName: input.customerName,
        companyName: input.companyName || null,
        mobileNumber: input.mobileNumber,
        email: input.email || null,
        state: input.state,
        district: input.district || null,
        city: input.city,
        customerCategory: input.customerCategory,
        productSelection: input.productSelection,
        quantity: input.quantity,
        quantityUnit: input.quantityUnit,
        deliveryLocation: input.deliveryLocation || null,
        expectedPurchaseDate: input.expectedPurchaseDate || null,
        additionalRequirements: input.additionalRequirements || null,
        status: 'New',
        consentAccepted: input.consentAccepted,
        ipHash: input.ipHash || null,
        emailNotificationStatus: input.emailNotificationStatus,
      })
      .returning();
    return inserted;
  } catch (error) {
    console.error('Database insert failed (createEnquiryRecord):', error);
    throw new Error('Unable to save enquiry.', { cause: error });
  }
}

export async function updateEnquiryEmailStatus(id: number, status: string) {
  try {
    await db
      .update(enquiries)
      .set({ emailNotificationStatus: status, updatedAt: new Date() })
      .where(eq(enquiries.id, id));
  } catch (error) {
    console.error('Failed updating enquiry email status:', error);
  }
}

export async function createDistributorApplicationRecord(input: {
  applicantName: string;
  firmName: string;
  mobileNumber: string;
  whatsappNumber: string;
  email: string;
  gstNumber?: string | null;
  state: string;
  district: string;
  city: string;
  businessAddress: string;
  existingBusinessType: string;
  currentBrands?: string | null;
  estimatedMonthlyCapacityMt: string;
  warehouseAvailability: string;
  investmentCapacity?: string | null;
  additionalRemarks?: string | null;
  consentAccepted: boolean;
}) {
  try {
    const referenceNumber = generateReferenceNumber('SC-DIST');
    const [inserted] = await db
      .insert(distributorApplications)
      .values({
        referenceNumber,
        applicantName: input.applicantName,
        firmName: input.firmName,
        mobileNumber: input.mobileNumber,
        whatsappNumber: input.whatsappNumber,
        email: input.email,
        gstNumber: input.gstNumber || null,
        state: input.state,
        district: input.district,
        city: input.city,
        businessAddress: input.businessAddress,
        existingBusinessType: input.existingBusinessType,
        currentBrands: input.currentBrands || null,
        estimatedMonthlyCapacityMt: input.estimatedMonthlyCapacityMt,
        warehouseAvailability: input.warehouseAvailability,
        investmentCapacity: input.investmentCapacity || null,
        additionalRemarks: input.additionalRemarks || null,
        status: 'New',
        consentAccepted: input.consentAccepted,
      })
      .returning();
    return inserted;
  } catch (error) {
    console.error('Database insert failed (createDistributorApplicationRecord):', error);
    throw new Error('Unable to submit distributor application.', { cause: error });
  }
}

export async function listEnquiries() {
  try {
    return await db.select().from(enquiries).orderBy(desc(enquiries.createdAt));
  } catch (error) {
    console.error('Database query failed (listEnquiries):', error);
    throw new Error('Unable to load enquiries.', { cause: error });
  }
}

export async function updateEnquiryById(id: number, status: string, followUpNotes?: string) {
  try {
    const payload: Partial<typeof enquiries.$inferInsert> = {
      status,
      updatedAt: new Date(),
    };
    if (followUpNotes !== undefined) {
      payload.followUpNotes = followUpNotes;
    }
    const [updated] = await db
      .update(enquiries)
      .set(payload)
      .where(eq(enquiries.id, id))
      .returning();
    return updated || null;
  } catch (error) {
    console.error('Database update failed (updateEnquiryById):', error);
    throw new Error('Unable to update enquiry.', { cause: error });
  }
}

export async function listDistributorApplications() {
  try {
    return await db
      .select()
      .from(distributorApplications)
      .orderBy(desc(distributorApplications.createdAt));
  } catch (error) {
    console.error('Database query failed (listDistributorApplications):', error);
    throw new Error('Unable to load distributor applications.', { cause: error });
  }
}

export async function updateDistributorApplicationById(
  id: number,
  status: string,
  reviewNotes?: string
) {
  try {
    const payload: Partial<typeof distributorApplications.$inferInsert> = {
      status,
      updatedAt: new Date(),
    };
    if (reviewNotes !== undefined) {
      payload.reviewNotes = reviewNotes;
    }
    const [updated] = await db
      .update(distributorApplications)
      .set(payload)
      .where(eq(distributorApplications.id, id))
      .returning();
    return updated || null;
  } catch (error) {
    console.error('Database update failed (updateDistributorApplicationById):', error);
    throw new Error('Unable to update distributor application.', { cause: error });
  }
}

export async function listStaffUsers() {
  try {
    return await db.select().from(users).orderBy(desc(users.createdAt));
  } catch (error) {
    console.error('Database query failed (listStaffUsers):', error);
    throw new Error('Unable to load team members.', { cause: error });
  }
}

export async function updateUserRole(userId: number, role: string) {
  try {
    const [updated] = await db
      .update(users)
      .set({ role })
      .where(eq(users.id, userId))
      .returning();
    return updated || null;
  } catch (error) {
    console.error('Database update failed (updateUserRole):', error);
    throw new Error('Unable to update user role.', { cause: error });
  }
}

export async function getAdminAnalytics() {
  try {
    const allEnquiries = await db.select().from(enquiries).orderBy(desc(enquiries.createdAt));
    const allDistributors = await db
      .select()
      .from(distributorApplications)
      .orderBy(desc(distributorApplications.createdAt));

    const totalEnquiries = allEnquiries.length;
    const newEnquiries = allEnquiries.filter((e) => e.status === 'New').length;
    const pendingFollowUps = allEnquiries.filter(
      (e) => e.status === 'Follow-up' || e.status === 'Contacted' || e.status === 'Quotation Sent'
    ).length;
    const totalDistributors = allDistributors.length;

    const byProductMap = new Map<string, number>();
    const byStateMap = new Map<string, number>();
    const byMonthMap = new Map<string, number>();

    for (const e of allEnquiries) {
      byProductMap.set(e.productSelection, (byProductMap.get(e.productSelection) || 0) + 1);
      byStateMap.set(e.state, (byStateMap.get(e.state) || 0) + 1);
      const d = new Date(e.createdAt);
      const ym = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      byMonthMap.set(ym, (byMonthMap.get(ym) || 0) + 1);
    }

    const productWise = Array.from(byProductMap.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);

    const stateWise = Array.from(byStateMap.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);

    const monthlyTrends = Array.from(byMonthMap.entries())
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([month, count]) => ({ month, count }));

    // Ensure SQL count query works for verification if needed
    await db.select({ count: sql<number>`count(*)` }).from(enquiries);

    return {
      summary: {
        totalEnquiries,
        newEnquiries,
        pendingFollowUps,
        totalDistributors,
      },
      productWise,
      stateWise,
      monthlyTrends,
    };
  } catch (error) {
    console.error('Database query failed (getAdminAnalytics):', error);
    throw new Error('Unable to load dashboard analytics.', { cause: error });
  }
}
