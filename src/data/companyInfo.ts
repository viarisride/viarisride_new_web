export type LegalSectionId =
  | 'brand-ownership'
  | 'privacy'
  | 'terms'
  | 'community-guidelines';

export const COMPANY_INFO = {
  brandName: 'ViarisRide',
  displayBrandName: 'Viaris Ride',
  legalEntityName: 'Viaris Technologies Private Limited',
  entityType: 'Private Limited Company',
  cin: 'U62013TS2026PTC225680',
  websiteUrl: 'https://www.viarisride.com',
  websiteHost: 'www.viarisride.com',
  contactEmail: 'admin@viarisride.com',
  contactPhone: '+91 9866694931',
  contactPhoneHref: 'tel:+919866694931',
  registeredAddressLines: [
    'Flat 307, Block 32, Rain Tree Park',
    'Malaysian Township, KPHB 5th Phase, Kukatpally',
    'Hyderabad, Telangana - 500085, India',
  ],
  registeredAddressOneLine:
    'Flat 307, Block 32, Rain Tree Park, Malaysian Township, KPHB 5th Phase, Kukatpally, Hyderabad, Telangana 500085, India',
  relationshipSummary:
    'ViarisRide (Viaris Ride) is a proprietary digital mobility product and consumer-facing brand owned and operated by Viaris Technologies Private Limited.',
  relationshipDetail:
    'Viaris Technologies Private Limited is the registered legal entity responsible for platform development, management, commercialisation, contracts, billing, regulatory obligations, and customer communications.',
} as const;

export interface LegalDocumentTab {
  id: LegalSectionId;
  label: string;
  eyebrow: string;
  title: string;
  intro: string;
  sections: ReadonlyArray<{
    heading: string;
    paragraphs?: ReadonlyArray<string>;
    bullets?: ReadonlyArray<string>;
  }>;
}

export const LEGAL_DOCUMENTS: ReadonlyArray<LegalDocumentTab> = [
  {
    id: 'brand-ownership',
    label: 'Brand Ownership',
    eyebrow: 'CORPORATE IDENTITY & BRAND OWNERSHIP',
    title: `${COMPANY_INFO.brandName} & ${COMPANY_INFO.legalEntityName}`,
    intro:
      `${COMPANY_INFO.brandName} (${COMPANY_INFO.displayBrandName}) is a proprietary digital mobility platform and consumer-facing product owned and operated by ${COMPANY_INFO.legalEntityName}.`,
    sections: [
      {
        heading: 'Legal Entity Details',
        bullets: [
          `Registered Legal Name: ${COMPANY_INFO.legalEntityName} (${COMPANY_INFO.entityType})`,
          `Corporate Identification Number (CIN): ${COMPANY_INFO.cin}`,
          `Brand / Product Name: ${COMPANY_INFO.brandName} (${COMPANY_INFO.displayBrandName})`,
          `Registered Office Address: ${COMPANY_INFO.registeredAddressOneLine}`,
          `Official Website: ${COMPANY_INFO.websiteUrl}`,
          `Official Contact Email: ${COMPANY_INFO.contactEmail}`,
          `Authorised Contact Number: ${COMPANY_INFO.contactPhone}`,
        ],
      },
      {
        heading: 'Relationship Between ViarisRide and Viaris Technologies Private Limited',
        paragraphs: [
          `${COMPANY_INFO.brandName} is the consumer-facing brand under which ${COMPANY_INFO.legalEntityName} presents and provides its digital mobility and community-oriented transportation platform — supporting community ride-sharing and carpooling, corporate commuting, and related mobility solutions.`,
          `Using the ${COMPANY_INFO.brandName} name, logo, website, or mobile applications in customer-facing communications does not create a separate legal entity. All contracts, statutory obligations, billing, and regulatory responsibilities remain with ${COMPANY_INFO.legalEntityName}.`,
        ],
      },
      {
        heading: 'Platform & Service Communications',
        paragraphs: [
          `${COMPANY_INFO.legalEntityName} uses the ${COMPANY_INFO.brandName} brand across web, mobile applications, and transactional notifications in compliance with applicable regulatory standards:`,
        ],
        bullets: [
          'One-time passwords (OTP) and user or account verification',
          'Account registration, login, and security alerts',
          'Ride requests, booking confirmations, live ride status, and service updates',
          'Wallet, payment, and cost-sharing transaction notifications',
          'Customer support and service-related communications',
        ],
      },
    ],
  },
  {
    id: 'privacy',
    label: 'Privacy Policy',
    eyebrow: 'DATA PROTECTION & PRIVACY',
    title: 'Privacy Policy',
    intro:
      `This Privacy Policy explains how ${COMPANY_INFO.legalEntityName} (operating the ${COMPANY_INFO.brandName} platform) collects, uses, and safeguards personal information across its web properties and mobile apps.`,
    sections: [
      {
        heading: 'Data Controller',
        paragraphs: [
          `Personal data processed through ${COMPANY_INFO.brandName} is controlled by ${COMPANY_INFO.legalEntityName} (CIN: ${COMPANY_INFO.cin}), Registered Office: ${COMPANY_INFO.registeredAddressOneLine}.`,
        ],
      },
      {
        heading: 'Information We Collect & Why',
        bullets: [
          'Account & Community Verification: Name, phone number, email, community affiliation, and optional identity/vehicle verification documents for driver eligibility and trust.',
          'Ride Matching & Safety: Route origin, destination, departure time, and active trip location signals needed to match co-commuters and support live ride safety features.',
          'Cost-Sharing Ledger: Carpool point transfers, booking states, and wallet transaction history for ride cost settlement and customer support.',
        ],
      },
      {
        heading: 'Privacy Requests & Grievance Contact',
        paragraphs: [
          `To access, update, or request deletion of your account information, or for any privacy concern, contact ${COMPANY_INFO.contactEmail} or call ${COMPANY_INFO.contactPhone}.`,
        ],
      },
    ],
  },
  {
    id: 'terms',
    label: 'Terms of Service',
    eyebrow: 'PLATFORM TERMS & CONDITIONS',
    title: 'Terms & Conditions',
    intro:
      `${COMPANY_INFO.brandName} is a technology platform owned and operated by ${COMPANY_INFO.legalEntityName} (CIN: ${COMPANY_INFO.cin}) to facilitate non-commercial peer-to-peer carpooling within trusted communities.`,
    sections: [
      {
        heading: 'Nature of Platform & Legal Entity',
        paragraphs: [
          `${COMPANY_INFO.brandName} acts solely as a technology intermediary connecting verified private vehicle owners ("Carpool Givers") and co-passengers ("Carpool Takers") travelling along similar routes to share fuel and commute expenses.`,
          `All platform agreements, billing, and regulatory compliance responsibilities rest with ${COMPANY_INFO.legalEntityName}.`,
        ],
      },
      {
        heading: 'Eligibility & Non-Commercial Use',
        bullets: [
          'Users must be at least 18 years of age with valid identity verification and maintain one authentic account.',
          'Carpool Givers must hold a valid Driving License, vehicle Registration Certificate, Insurance Policy, and PUC certificate, and may not operate for commercial hire or profit.',
          'Cost-sharing is facilitated exclusively via agreed Carpool Points within platform policies.',
        ],
      },
      {
        heading: 'Grievances & Support',
        paragraphs: [
          `For platform support or grievance redressal under applicable Indian law, write to ${COMPANY_INFO.contactEmail} or reach us at ${COMPANY_INFO.registeredAddressOneLine}.`,
        ],
      },
    ],
  },
  {
    id: 'community-guidelines',
    label: 'Community Guidelines',
    eyebrow: 'TRUST, SAFETY & CONDUCT',
    title: 'Community Guidelines',
    intro:
      `${COMPANY_INFO.brandName} communities are built on mutual trust between neighbours and colleagues travelling together.`,
    sections: [
      {
        heading: 'Core Ride Standards',
        bullets: [
          'Strictly non-commercial cost-sharing only — never solicit extra cash payments or operate commercial taxi trips.',
          'Seatbelts are mandatory for all occupants, and drivers must follow all traffic safety rules.',
          'Be punctual at pickup points, communicate delays respectfully in-app, and maintain a clean, smoke-free ride.',
          'Zero tolerance for harassment, misrepresentation of community membership, or unsafe driving.',
        ],
      },
    ],
  },
];

