export interface ProductSpecRow {
  parameter: string;
  standardRef: string;
  requirement: string;
  verifiedResult: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface ProductRecord {
  id?: number;
  slug: string;
  name: string;
  shortName: string;
  categoryLabel: string;
  shortDescription: string;
  overview: string;
  channelNote?: string | null;
  bagImageUrl: string;
  datasheetUrl?: string | null;
  datasheetFilename?: string | null;
  packaging: string;
  bisStandard: string;
  keyCharacteristics: string[];
  typicalApplications: string[];
  benefits: string[];
  specs: ProductSpecRow[];
  faqs: ProductFaq[];
  curingGuidance?: string | null;
  isEditablePlaceholder: boolean;
  displayOrder: number;
}

export interface CompanyInfo {
  companyName: string;
  brandName: string;
  registeredOfficeAddress: string;
  manufacturingPlantAddress: string;
  salesOfficeAddress: string;
  officialMobile: string;
  whatsappNumber: string;
  emailAddress: string;
  googleMapsUrl: string;
  googleMapsEmbedUrl: string;
  socialLinks: {
    linkedin: string;
    facebook: string;
    instagram: string;
    twitter: string;
  };
}

export interface ManufacturingStage {
  id: string;
  title: string;
  summary: string;
  controlledByCompany: boolean;
  editableDetails: string;
}

export interface ManufacturingInfo {
  plantLocation: string;
  manufacturingCapabilities: string;
  laboratoryFacilities: string;
  qualityCertifications: string;
  overviewNote: string;
  stages: ManufacturingStage[];
}

export interface HomeBanners {
  heroBrandTitle: string;
  heroHeadline: string;
  heroSupportingText: string;
  heroImageUrl: string;
  infrastructureImageUrl: string;
  qualityLabImageUrl: string;
  distributorHeadline: string;
  distributorSupportingText: string;
}

export const ENQUIRY_STATUSES = [
  'New',
  'Contacted',
  'Quotation Sent',
  'Follow-up',
  'Converted',
  'Closed',
] as const;

export const DISTRIBUTOR_STATUSES = [
  'New',
  'Under Review',
  'Follow-up',
  'Approved',
  'Rejected',
] as const;

export const CUSTOMER_CATEGORIES = [
  'Dealer',
  'Distributor',
  'Contractor',
  'Builder',
  'Individual Customer',
  'Infrastructure Company',
] as const;

export const PRODUCT_OPTIONS = [
  'OPC 43 Grade Trade',
  'OPC 43 Grade Non-Trade',
  'OPC 53 Grade',
  'PPC Cement',
  'SAFE PLUS Cement',
] as const;

export const INDIAN_STATES = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Delhi NCR',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jammu & Kashmir',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
] as const;

export const DEFAULT_COMPANY_INFO: CompanyInfo = {
  companyName: 'Concead Technologies Private Limited',
  brandName: 'SAFE CEMENT',
  registeredOfficeAddress: 'EVERSHINE TOWER\nAMARPALI CIRCLE, VAISHALI NAGAR\nJAIPUR Rajasthan 302021',
  manufacturingPlantAddress: 'Manufacturing / Grinding Unit Address — Update in Admin Settings, India',
  salesOfficeAddress: 'Corporate Sales & Distribution Office — Update in Admin Settings, India',
  officialMobile: '+91 98000 00000',
  whatsappNumber: '919800000000',
  emailAddress: 'customercare@safecementindia.com',
  googleMapsUrl: 'https://maps.google.com/?q=India',
  googleMapsEmbedUrl: '',
  socialLinks: {
    linkedin: '',
    facebook: '',
    instagram: '',
    twitter: '',
  },
};

export const DEFAULT_HOME_BANNERS: HomeBanners = {
  heroBrandTitle: 'SAFE CEMENT',
  heroHeadline: 'Building Strength. Creating Trust.',
  heroSupportingText:
    'Discover quality cement solutions from Concead Technologies Private Limited, offering a comprehensive range of cement products for residential, commercial, and infrastructure construction projects.',
  heroImageUrl: '/src/assets/images/hero_cement_plant_1795800201970.jpg',
  infrastructureImageUrl: '/src/assets/images/hero_infrastructure_bridge_1795800202546.jpg',
  qualityLabImageUrl: '/src/assets/images/manufacturing_quality_lab_1795800205797.jpg',
  distributorHeadline: 'Grow Your Business with SAFE CEMENT',
  distributorSupportingText:
    'Partner with SAFE CEMENT and explore opportunities in the growing construction materials market.',
};

export const DEFAULT_MANUFACTURING_INFO: ManufacturingInfo = {
  plantLocation: 'Editable — Enter verified plant / grinding unit location in Admin Dashboard',
  manufacturingCapabilities:
    'Editable — Enter verified grinding, blending, or supply capabilities controlled by Concead Technologies Private Limited.',
  laboratoryFacilities:
    'Editable — Enter verified physical and chemical testing laboratory equipment and inspection protocols.',
  qualityCertifications:
    'Pending Verification — Only verified BIS licenses, ISO certifications, and accredited lab approvals should be entered here once issued.',
  overviewNote:
    'Concead Technologies Private Limited publishes only verified operational processes, quality checks, and logistics controls actually performed or managed under the SAFE CEMENT quality framework.',
  stages: [
    {
      id: 'overview',
      title: '01. Manufacturing Overview',
      summary:
        'Structured production and sourcing oversight focused on batch consistency, material traceability, and reliable regional supply.',
      controlledByCompany: true,
      editableDetails: 'Update plant operations and sourcing scope in Admin Settings.',
    },
    {
      id: 'raw-material',
      title: '02. Raw Material Selection',
      summary:
        'Incoming inspection of clinker, gypsum, and approved pozzolanic materials for chemical composition and moisture uniformity.',
      controlledByCompany: true,
      editableDetails: 'Configure verified raw material sourcing details in Admin Settings.',
    },
    {
      id: 'material-processing',
      title: '03. Material Processing',
      summary:
        'Controlled proportioning and dry handling protocols designed to maintain feed stability prior to grinding and blending.',
      controlledByCompany: true,
      editableDetails: 'Update verified crushing, drying, or dosing controls in Admin Settings.',
    },
    {
      id: 'grinding-blending',
      title: '04. Cement Grinding & Blending',
      summary:
        'Precision particle-size distribution control and homogeneous blending tailored to OPC 43, OPC 53, and PPC product grades.',
      controlledByCompany: true,
      editableDetails: 'Enter verified mill type and blending controls in Admin Settings.',
    },
    {
      id: 'quality-control',
      title: '05. Quality Control',
      summary:
        'Routine batch verification of fineness, setting time, soundness, and compressive strength in accordance with applicable Indian standards.',
      controlledByCompany: true,
      editableDetails: 'Enter verified laboratory instrumentation and test frequency in Admin Settings.',
    },
    {
      id: 'packaging',
      title: '06. Packaging',
      summary:
        'Moisture-resistant 50 kg industrial bags and project bulk dispatch formats with clear batch identification and handling markings.',
      controlledByCompany: true,
      editableDetails: 'Update verified packaging line types (HDPE / PP laminated / bulkers) in Admin Settings.',
    },
    {
      id: 'dispatch-logistics',
      title: '07. Dispatch & Logistics',
      summary:
        'Scheduled road dispatches serving authorized dealers, distributors, RMC plants, and institutional construction sites across India.',
      controlledByCompany: true,
      editableDetails: 'Update regional dispatch depots and delivery coverage in Admin Settings.',
    },
  ],
};

export const DEFAULT_PRODUCTS: ProductRecord[] = [
  {
    slug: 'opc-43-grade-trade',
    name: 'SAFE CEMENT OPC 43 Grade – Trade',
    shortName: 'OPC 43 Grade – Trade',
    categoryLabel: 'Ordinary Portland Cement · Trade Channel',
    shortDescription: 'Ordinary Portland Cement designed for general construction applications.',
    overview:
      'SAFE CEMENT OPC 43 Grade is an Ordinary Portland Cement product intended for general construction applications. OPC 43 Grade is classified based on its specified 28-day compressive strength under applicable Indian standards.',
    channelNote:
      'Supplied through our authorized dealer and retail distributor network for residential builders, contractors, and individual home construction.',
    bagImageUrl: '/assets/aistudio/opc_43_grade_safe_cement_8d050f55.jpeg',
    datasheetUrl: '',
    datasheetFilename: '',
    packaging: '50 kg Moisture-Resistant Woven Bag',
    bisStandard: 'IS 269:2015 (Applicable Indian Standard Reference for OPC 43 Grade)',
    keyCharacteristics: [
      'Balanced strength development suited for everyday general civil construction',
      'Consistent workability for masonry mortar and plastering mixes',
      'Predictable setting characteristics under standard site curing practices',
      'Available across authorized SAFE CEMENT retail dealers and distributors',
    ],
    typicalApplications: [
      'Residential construction',
      'Brick and block masonry',
      'Plastering work',
      'Flooring',
      'General concrete work',
      'Repair and renovation',
    ],
    benefits: [
      'Reliable performance across general concrete, plaster, and masonry applications',
      'Smooth finishability in internal and external wall plastering',
      'Consistent bag weight and protective packaging for retail storage',
      'Supported by batch traceability and technical guidance upon request',
    ],
    specs: [
      {
        parameter: '28-Day Compressive Strength (Min)',
        standardRef: 'IS 269:2015',
        requirement: '43.0 MPa (Min) / 58.0 MPa (Max)',
        verifiedResult: 'Pending Verified Plant Test Value (Editable in Admin)',
      },
      {
        parameter: '7-Day Compressive Strength (Min)',
        standardRef: 'IS 269:2015',
        requirement: '33.0 MPa (Min)',
        verifiedResult: 'Pending Verified Plant Test Value (Editable in Admin)',
      },
      {
        parameter: '3-Day Compressive Strength (Min)',
        standardRef: 'IS 269:2015',
        requirement: '23.0 MPa (Min)',
        verifiedResult: 'Pending Verified Plant Test Value (Editable in Admin)',
      },
      {
        parameter: 'Initial Setting Time',
        standardRef: 'IS 269:2015',
        requirement: 'Not less than 30 minutes',
        verifiedResult: 'Pending Verified Plant Test Value (Editable in Admin)',
      },
      {
        parameter: 'Final Setting Time',
        standardRef: 'IS 269:2015',
        requirement: 'Not more than 600 minutes',
        verifiedResult: 'Pending Verified Plant Test Value (Editable in Admin)',
      },
      {
        parameter: 'Fineness (Blaine Air Permeability)',
        standardRef: 'IS 269:2015',
        requirement: 'Not less than 225 m²/kg',
        verifiedResult: 'Pending Verified Plant Test Value (Editable in Admin)',
      },
      {
        parameter: 'Soundness (Le-Chatelier Expansion)',
        standardRef: 'IS 269:2015',
        requirement: 'Not more than 10 mm',
        verifiedResult: 'Pending Verified Plant Test Value (Editable in Admin)',
      },
    ],
    faqs: [
      {
        question: 'What is the primary use of SAFE CEMENT OPC 43 Grade – Trade?',
        answer:
          'It is designed for general residential and commercial construction including masonry, plastering, flooring, repair works, and standard concrete elements.',
      },
      {
        question: 'How is OPC 43 Grade classified?',
        answer:
          'OPC 43 Grade is classified under IS 269:2015 based on its specified minimum 28-day compressive strength of 43 MPa tested on standard mortar cubes.',
      },
      {
        question: 'How can I verify batch test values for a delivery?',
        answer:
          'Batch-specific test certificates are available through our sales team when placing an order or requesting a quotation.',
      },
    ],
    curingGuidance:
      'Maintain continuous moist curing for at least 7 days after placement (longer in hot or dry conditions) to support proper hydration and minimize shrinkage cracking.',
    isEditablePlaceholder: false,
    displayOrder: 1,
  },
  {
    slug: 'opc-43-grade-non-trade',
    name: 'SAFE CEMENT OPC 43 Grade – Non-Trade',
    shortName: 'OPC 43 Grade – Non-Trade',
    categoryLabel: 'Ordinary Portland Cement · Non-Trade Bulk Channel',
    shortDescription:
      'OPC 43 Grade cement supplied for project-based and institutional requirements through non-trade channels.',
    overview:
      'SAFE CEMENT OPC 43 Grade Non-Trade is offered for eligible project-based, institutional, and bulk construction requirements through non-trade supply channels.',
    channelNote:
      'Important Industry Clarification: Trade and Non-Trade refer strictly to commercial sales and distribution channels (retail dealer network vs. direct project/institutional supply), NOT inherently different cement strength grades.',
    bagImageUrl: '/assets/aistudio/opc_43_grade_safe_cement_8d050f55.jpeg',
    datasheetUrl: '',
    datasheetFilename: '',
    packaging: '50 kg Project Bag / Bulk Tanker Supply (Subject to Project Terms)',
    bisStandard: 'IS 269:2015 (Applicable Indian Standard Reference for OPC 43 Grade)',
    keyCharacteristics: [
      'Direct institutional and project-channel pricing and scheduling',
      'Identical OPC 43 Grade technical classification as Trade cement under IS 269:2015',
      'Designed for bulk procurement by contractors, RMC operators, and developers',
      'Dedicated coordination for phased site deliveries and documentation',
    ],
    typicalApplications: [
      'Commercial construction',
      'Institutional projects',
      'Residential developments',
      'General civil construction',
      'Bulk project supply',
    ],
    benefits: [
      'Streamlined bulk procurement directly aligned with project schedules',
      'Consistent batch supply for large-scale concrete and masonry works',
      'Transparent channel documentation for GST-registered project entities',
      'Direct commercial coordination with Concead Technologies sales desk',
    ],
    specs: [
      {
        parameter: '28-Day Compressive Strength (Min)',
        standardRef: 'IS 269:2015',
        requirement: '43.0 MPa (Min) / 58.0 MPa (Max)',
        verifiedResult: 'Pending Verified Plant Test Value (Editable in Admin)',
      },
      {
        parameter: '7-Day Compressive Strength (Min)',
        standardRef: 'IS 269:2015',
        requirement: '33.0 MPa (Min)',
        verifiedResult: 'Pending Verified Plant Test Value (Editable in Admin)',
      },
      {
        parameter: '3-Day Compressive Strength (Min)',
        standardRef: 'IS 269:2015',
        requirement: '23.0 MPa (Min)',
        verifiedResult: 'Pending Verified Plant Test Value (Editable in Admin)',
      },
      {
        parameter: 'Initial / Final Setting Time',
        standardRef: 'IS 269:2015',
        requirement: 'Min 30 min / Max 600 min',
        verifiedResult: 'Pending Verified Plant Test Value (Editable in Admin)',
      },
      {
        parameter: 'Supply Channel Classification',
        standardRef: 'Commercial Channel',
        requirement: 'Non-Trade (Institutional / Direct Project)',
        verifiedResult: 'Verified Direct Bulk Channel Supply',
      },
    ],
    faqs: [
      {
        question: 'Is OPC 43 Non-Trade lower in strength than OPC 43 Trade?',
        answer:
          'No. Trade and Non-Trade refer solely to the sales and distribution channel (retail dealers versus direct institutional/project supply), not to different strength grades. Both follow OPC 43 Grade classification under IS 269:2015.',
      },
      {
        question: 'Who is eligible to purchase Non-Trade cement?',
        answer:
          'Eligible buyers typically include registered construction companies, infrastructure contractors, government/institutional projects, real estate developers, and RMC producers procuring for direct project consumption.',
      },
      {
        question: 'How do I request bulk project pricing?',
        answer:
          'Use the Request Bulk Pricing button on this page to submit your project location, estimated MT quantity, and delivery schedule.',
      },
    ],
    curingGuidance:
      'Follow project structural mix specifications and ensure uninterrupted moist curing for at least 7 days after concrete placement or masonry work.',
    isEditablePlaceholder: false,
    displayOrder: 2,
  },
  {
    slug: 'opc-53-grade',
    name: 'SAFE CEMENT OPC 53 Grade',
    shortName: 'OPC 53 Grade',
    categoryLabel: 'Ordinary Portland Cement · High-Strength Grade',
    shortDescription:
      'High-strength-grade Ordinary Portland Cement suitable for applications requiring higher specified cement strength.',
    overview:
      'SAFE CEMENT OPC 53 Grade is an Ordinary Portland Cement grade characterized by its specified higher 28-day compressive strength classification. It can be considered for structural concrete applications where project design, mix requirements, and applicable standards permit.',
    channelNote:
      'Recommended for engineered structural concrete where higher early and 28-day cement strength grades are specified by structural consultants.',
    bagImageUrl: '/assets/aistudio/opc_53_grade_29ae3916.jpeg',
    datasheetUrl: '',
    datasheetFilename: '',
    packaging: '50 kg Heavy-Duty Bag / Bulk Project Supply',
    bisStandard: 'IS 269:2015 (Applicable Indian Standard Reference for OPC 53 Grade)',
    keyCharacteristics: [
      'Higher specified 28-day compressive strength classification (53 MPa minimum under IS 269:2015)',
      'Supports timely formwork turnaround where engineered mix design permits',
      'Suitable for structural RCC and precast manufacturing applications',
      'Requires disciplined water-cement ratio control and prompt curing',
    ],
    typicalApplications: [
      'Reinforced concrete construction',
      'RCC columns and beams',
      'Slabs and foundations',
      'Precast concrete components',
      'Commercial and infrastructure projects',
    ],
    benefits: [
      'Enables high-strength structural concrete mix designs when properly proportioned',
      'Supports precast concrete elements requiring reliable early strength gain',
      'Suitable for multi-storey commercial frames, bridges, and industrial floors',
      'Backed by technical support from Concead Technologies Private Limited',
    ],
    specs: [
      {
        parameter: '28-Day Compressive Strength (Min)',
        standardRef: 'IS 269:2015',
        requirement: '53.0 MPa (Min)',
        verifiedResult: 'Pending Verified Plant Test Value (Editable in Admin)',
      },
      {
        parameter: '7-Day Compressive Strength (Min)',
        standardRef: 'IS 269:2015',
        requirement: '37.0 MPa (Min)',
        verifiedResult: 'Pending Verified Plant Test Value (Editable in Admin)',
      },
      {
        parameter: '3-Day Compressive Strength (Min)',
        standardRef: 'IS 269:2015',
        requirement: '27.0 MPa (Min)',
        verifiedResult: 'Pending Verified Plant Test Value (Editable in Admin)',
      },
      {
        parameter: 'Initial Setting Time',
        standardRef: 'IS 269:2015',
        requirement: 'Not less than 30 minutes',
        verifiedResult: 'Pending Verified Plant Test Value (Editable in Admin)',
      },
      {
        parameter: 'Final Setting Time',
        standardRef: 'IS 269:2015',
        requirement: 'Not more than 600 minutes',
        verifiedResult: 'Pending Verified Plant Test Value (Editable in Admin)',
      },
      {
        parameter: 'Fineness (Blaine Air Permeability)',
        standardRef: 'IS 269:2015',
        requirement: 'Not less than 225 m²/kg',
        verifiedResult: 'Pending Verified Plant Test Value (Editable in Admin)',
      },
      {
        parameter: 'Soundness (Le-Chatelier Expansion)',
        standardRef: 'IS 269:2015',
        requirement: 'Not more than 10 mm',
        verifiedResult: 'Pending Verified Plant Test Value (Editable in Admin)',
      },
    ],
    faqs: [
      {
        question: 'Where should OPC 53 Grade be used instead of OPC 43 Grade?',
        answer:
          'OPC 53 Grade is typically specified for structural RCC elements—columns, beams, heavy slabs, foundations, precast components, and high-grade concrete mixes—where higher specified cement strength is required by the structural engineer.',
      },
      {
        question: 'Why is curing especially critical for OPC 53 Grade?',
        answer:
          'Because OPC 53 Grade hydrates more rapidly and generates higher heat of hydration during early setting, timely and continuous wet curing is essential to control thermal and plastic shrinkage cracking.',
      },
      {
        question: 'Can OPC 53 Grade be used for plastering?',
        answer:
          'While technically possible, OPC 43 Grade or PPC is generally preferred for masonry and plastering due to lower heat of hydration and smoother workability unless specified otherwise.',
      },
    ],
    curingGuidance:
      'Initiate curing promptly once concrete surface finishes set. Maintain continuous moisture curing for a minimum of 7–10 days (10–14 days for mass pours or hot weather) and adhere strictly to designed water-cement ratios.',
    isEditablePlaceholder: false,
    displayOrder: 3,
  },
  {
    slug: 'ppc-cement',
    name: 'SAFE CEMENT PPC',
    shortName: 'PPC Cement',
    categoryLabel: 'Portland Pozzolana Cement',
    shortDescription:
      'Portland Pozzolana Cement suitable for a broad range of construction applications, including masonry, plastering, and concrete work where appropriate.',
    overview:
      'SAFE CEMENT PPC is a Portland Pozzolana Cement category intended for a wide variety of construction applications. PPC incorporates pozzolanic materials and can offer beneficial long-term performance characteristics when properly specified, mixed, placed, and cured.',
    channelNote:
      'Role of Pozzolanic Materials: Pozzolanic materials react with calcium hydroxide liberated during cement hydration to form additional cementitious compounds (C-S-H gel), supporting dense concrete pore structure and long-term durability when properly cured.',
    bagImageUrl: '/assets/aistudio/ppc_a97076f5.jpeg',
    datasheetUrl: '',
    datasheetFilename: '',
    packaging: '50 kg Moisture-Resistant Bag',
    bisStandard: 'IS 1489 (Part 1):2015 (Applicable Indian Standard Reference for Fly Ash-based PPC)',
    keyCharacteristics: [
      'Blended with reactive pozzolanic material for improved pore refinement over time',
      'Lower heat of hydration compared to high-grade OPC, reducing thermal cracking risk',
      'Cohesive mortar and concrete workability suited for plastering and masonry',
      'Long-term strength progression dependent on thorough moisture curing',
    ],
    typicalApplications: [
      'Residential buildings',
      'Masonry',
      'Plastering',
      'Flooring',
      'Concrete construction',
      'General civil works',
    ],
    benefits: [
      'Reduced permeability and improved long-term durability when cured appropriately',
      'Excellent cohesiveness and reduced bleeding in masonry and plastering applications',
      'Lower heat evolution beneficial in thick concrete sections and warm climates',
      'Versatile all-purpose cement choice for residential and general civil construction',
    ],
    specs: [
      {
        parameter: '28-Day Compressive Strength (Min)',
        standardRef: 'IS 1489 (Part 1):2015',
        requirement: '33.0 MPa (Min)',
        verifiedResult: 'Pending Verified Plant Test Value (Editable in Admin)',
      },
      {
        parameter: '7-Day Compressive Strength (Min)',
        standardRef: 'IS 1489 (Part 1):2015',
        requirement: '22.0 MPa (Min)',
        verifiedResult: 'Pending Verified Plant Test Value (Editable in Admin)',
      },
      {
        parameter: '3-Day Compressive Strength (Min)',
        standardRef: 'IS 1489 (Part 1):2015',
        requirement: '16.0 MPa (Min)',
        verifiedResult: 'Pending Verified Plant Test Value (Editable in Admin)',
      },
      {
        parameter: 'Initial Setting Time',
        standardRef: 'IS 1489 (Part 1):2015',
        requirement: 'Not less than 30 minutes',
        verifiedResult: 'Pending Verified Plant Test Value (Editable in Admin)',
      },
      {
        parameter: 'Final Setting Time',
        standardRef: 'IS 1489 (Part 1):2015',
        requirement: 'Not more than 600 minutes',
        verifiedResult: 'Pending Verified Plant Test Value (Editable in Admin)',
      },
      {
        parameter: 'Fineness (Blaine Air Permeability)',
        standardRef: 'IS 1489 (Part 1):2015',
        requirement: 'Not less than 300 m²/kg',
        verifiedResult: 'Pending Verified Plant Test Value (Editable in Admin)',
      },
    ],
    faqs: [
      {
        question: 'How do pozzolanic materials improve PPC performance?',
        answer:
          'Pozzolanic materials undergo a secondary chemical reaction with free lime (calcium hydroxide) released during clinker hydration, producing additional binding gel that fills capillary pores and enhances long-term durability.',
      },
      {
        question: 'Why does PPC require thorough curing?',
        answer:
          'Because the pozzolanic reaction continues over an extended period after initial setting, maintaining adequate moisture for 10 to 14 days allows PPC concrete and plaster to achieve its intended density and long-term strength.',
      },
      {
        question: 'Is PPC suitable for residential construction?',
        answer:
          'Yes. PPC is widely used across residential foundations, slabs (as permitted by structural design), brick/block masonry, flooring, and plastering.',
      },
    ],
    curingGuidance:
      'Appropriate moisture curing is essential for PPC so the secondary pozzolanic reaction progresses fully. Maintain continuous wet curing for 10–14 days for concrete elements and at least 7 days for masonry and plastering.',
    isEditablePlaceholder: false,
    displayOrder: 4,
  },
  {
    slug: 'safe-plus-cement',
    name: 'SAFE PLUS Cement',
    shortName: 'SAFE PLUS',
    categoryLabel: 'Specialized SAFE CEMENT Offering',
    shortDescription:
      'A specialized cement offering under the SAFE CEMENT brand. Verified features, specifications, and applications can be published via the Admin Dashboard.',
    overview:
      'SAFE PLUS Cement is a product offering from the SAFE CEMENT portfolio, developed to serve defined construction requirements. Verified composition, strength classification, technical standards, and approved application guidelines are maintained directly by Concead Technologies Private Limited.',
    channelNote:
      'Company-Editable Product Record: Technical specifications, composition details, applicable standards, and approved performance claims for SAFE PLUS Cement are intentionally held as editable sections until verified product documentation is entered by authorized administrators.',
    bagImageUrl: '/assets/aistudio/plus_bag_fef962f2.jpeg',
    datasheetUrl: '',
    datasheetFilename: '',
    packaging: 'Editable — Configure Verified Packaging Format in Admin',
    bisStandard: 'Editable — Enter Applicable Verified Standard Reference in Admin',
    keyCharacteristics: [
      'Editable Characteristic 1 — Enter verified product attribute in Admin Dashboard',
      'Editable Characteristic 2 — Enter verified formulation or handling highlight in Admin Dashboard',
      'Editable Characteristic 3 — Enter verified supply channel information in Admin Dashboard',
    ],
    typicalApplications: [
      'Editable — Enter approved construction applications once verified by technical team',
    ],
    benefits: [
      'Editable — Enter verified performance benefits approved by Concead Technologies Private Limited',
    ],
    specs: [
      {
        parameter: 'Product Classification & Grade',
        standardRef: 'Pending Company Input',
        requirement: 'Editable in Admin Dashboard',
        verifiedResult: 'Awaiting Verified Company Specification',
      },
      {
        parameter: 'Applicable Standard Reference',
        standardRef: 'Pending Company Input',
        requirement: 'Editable in Admin Dashboard',
        verifiedResult: 'Awaiting Verified Company Specification',
      },
      {
        parameter: 'Compressive Strength / Physical Parameters',
        standardRef: 'Pending Company Input',
        requirement: 'Editable in Admin Dashboard',
        verifiedResult: 'Awaiting Verified Laboratory Test Values',
      },
    ],
    faqs: [
      {
        question: 'How can I obtain the latest approved technical specification for SAFE PLUS Cement?',
        answer:
          'Please submit an enquiry on this page or contact our technical sales desk directly. Approved specifications and test certificates are shared directly once finalized for your project.',
      },
      {
        question: 'Can Concead Technologies staff update SAFE PLUS Cement details?',
        answer:
          'Yes. Authorized administrators can sign in to the Admin Dashboard to populate verified composition, BIS standards, test tables, applications, and upload the official technical datasheet PDF.',
      },
    ],
    curingGuidance:
      'Follow project engineer instructions and verified technical datasheet guidance issued by Concead Technologies Private Limited upon product specification release.',
    isEditablePlaceholder: true,
    displayOrder: 5,
  },
];
