export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
  hasPhoneAction?: boolean;
  phoneLabel?: string;
}

export const FARMER_FAQS: FaqEntry[] = [
  {
    id: 'what-is-dharasetu',
    question: '1. What is DharaSetu?',
    answer:
      'DharaSetu is a rural access layer for digital agriculture built in Bharatpur, Rajasthan. It helps organize structured farmer profiles, crop and input needs, and assisted agricultural guidance through participating local village centers.',
  },
  {
    id: 'is-farmer-access-free',
    question: '2. Is farmer access free?',
    answer:
      'Yes. In DharaSetu’s model, farmer access is kept free—farmers are not charged to get started, ask for assistance, or explore platform information. DharaSetu also does not sell agricultural products, lend money directly, or hold farmer money.',
  },
  {
    id: 'what-is-kisan-id',
    question: '3. What is a DharaSetu Kisan ID?',
    answer:
      'A DharaSetu Kisan ID is an internal platform reference identifier assigned when a structured farmer profile is recorded through an authorized center workflow. It helps centers track submissions, prevent duplicate entries, and issue a reference receipt.',
  },
  {
    id: 'how-create-profile',
    question: '4. How can I create a farmer profile?',
    answer:
      'Farmers do not create profiles through self-service logins today. Instead, farmer profiles are created through assisted onboarding at participating local DharaSetu Centers with an authorized center operator who records farmer details, crop information, service interests, and consent confirmation.',
  },
  {
    id: 'is-government-id',
    question: '5. Is DharaSetu Kisan ID a government Farmer ID?',
    answer:
      'No. A DharaSetu Kisan ID is solely DharaSetu’s own platform identifier. It is not a government-issued Farmer ID, does not represent government ownership, and registering on DharaSetu does not guarantee government scheme recognition or approval.',
  },
  {
    id: 'how-verification-works',
    question: '6. How does farmer verification work?',
    answer:
      'When an operator submits a farmer profile at a participating center, the workflow runs duplicate checks and records explicit consent confirmation, while sensitive fields such as Aadhaar references are masked in display records. Profiles then go through structured administrative status review inside DharaSetu’s operations workflow.',
  },
  {
    id: 'what-services-available',
    question: '7. What agricultural services are available?',
    answer:
      'Today, structured Farmer Profile & Verification workflows and Local Center Assistance are LIVE through participating centers. Seasonal Input Demand Aggregation (crop/input intake LIVE, cluster coordination in development) and Crop & Scheme Information support (interest intake LIVE, advisory tools in development) are actively progressing, while external credit, insurance, and market linkages remain PLANNED.',
  },
  {
    id: 'does-dharasetu-provide-loans',
    question: '8. Does DharaSetu provide loans?',
    answer:
      'No. DharaSetu does not directly lend money, evaluate credit approvals, or store farmer funds. Where applicable in future phases, institutional financial or insurance offerings will be facilitated strictly through relevant external partner institutions, with no guarantee of approval.',
  },
  {
    id: 'how-connect-local-center',
    question: '9. How can I connect with a local center?',
    answer:
      'Because the network is currently centered around Bharatpur, Rajasthan pilot operations, you can request local center assistance or callback coordination directly using the Farmer Assistance Request form on this page or by calling DharaSetu’s verified Bharatpur helpline.',
  },
  {
    id: 'how-contact-dharasetu',
    question: '10. How can I contact DharaSetu?',
    answer:
      'You can submit a Farmer Assistance Request using the inquiry drawer on this page ("Connect With Us" or "Get Started") or reach our Bharatpur coordination helpline directly by phone at +91 8619152422.',
    hasPhoneAction: true,
    phoneLabel: 'Call Helpline: +91 8619152422',
  },
];

export const CENTER_FAQS: FaqEntry[] = [
  {
    id: 'who-can-apply',
    question: '1. Who can apply to become a DharaSetu Center?',
    answer:
      'Existing CSC / VLE operators, rural digital seva desks, agri-service coordinators, and local village entrepreneurs with a trusted physical desk and basic digital equipment can submit an application inquiry.',
  },
  {
    id: 'login-vs-apply',
    question:
      '2. Why cannot new operators sign up directly on the Center Login page?',
    answer:
      'The Center Login portal (/center/login) is strictly for already-approved operators using an Admin-issued Operator ID, registered mobile number, and security PIN. New applicants first submit an onboarding inquiry so district teams can verify readiness and provision credentials safely.',
  },
  {
    id: 'portal-tools',
    question: '3. What tools are available inside the Center Operator Portal?',
    answer:
      'Approved operators access the Center Dashboard (/center/dashboard), 6-step Farmer Onboarding (/center/add-farmer) with duplicate checks and consent capture, My Farmers tracking, downloadable receipts and spreadsheet exports, wallet/commission tracking, and direct helpdesk support.',
  },
  {
    id: 'farmer-pricing-rule',
    question: '4. Can DharaSetu Centers charge farmers for creating a profile?',
    answer:
      'No. Under DharaSetu’s core business principles, farmer access and profile creation remain free for farmers. Applicable internal operator settlement structures are reviewed directly during authorized onboarding.',
  },
  {
    id: 'commission-terms',
    question: '5. How are operator commercial terms and commissions structured?',
    answer:
      'DharaSetu tracks operator wallet balances and commissions inside the authenticated portal based on admin-configured settings. Exact commercial terms, eligibility criteria, and district guidelines are shared directly with applicants during verification review rather than published as blanket public guarantees.',
  },
  {
    id: 'priority-locations',
    question: '6. Which regions is DharaSetu prioritizing right now?',
    answer:
      'Active pilot onboarding is centered in Bharatpur, Rajasthan, with planned phased expansion toward neighboring Eastern Rajasthan districts as center operations scale.',
    hasPhoneAction: true,
    phoneLabel: 'Call Center Onboarding Desk: +91 8619152422',
  },
];

export const PARTNER_FAQS: FaqEntry[] = [
  {
    id: 'fpo-benefits',
    question: '1. How can an FPO or farmer cooperative work with DharaSetu?',
    answer:
      'FPOs can collaborate on assisted member profiling, recording seasonal crop plans (Rabi, Kharif, Zaid) and pre-season input requirements at participating desks, and reviewing structured village cluster spreadsheets exported from verified center records.',
  },
  {
    id: 'demand-aggregation-status',
    question: '2. What is LIVE today versus IN DEVELOPMENT for input demand aggregation?',
    answer:
      'Capturing crop details, seasonal expectations, FPO membership flags, and current input requirements during center onboarding—as well as exporting structured .xlsx reports—is LIVE today. Dedicated self-service FPO cluster dashboards and automated procurement workflows remain IN DEVELOPMENT.',
  },
  {
    id: 'institutional-facilitation',
    question: '3. How do banks, insurers, and AgriTechs integrate with DharaSetu?',
    answer:
      'DharaSetu operates strictly as a rural last-mile access and facilitation layer. We prepare structured profile records and interest flags (KCC, warehouse receipt finance, crop insurance, advisory interest), while actual financial underwriting, lending, insurance issuance, or product supply stays exclusively with external institutions.',
  },
  {
    id: 'consent-governance',
    question: '4. How is farmer data privacy and consent handled?',
    answer:
      'Center onboarding records explicit consent confirmation, restricts dashboard access by authenticated operator or admin role, and masks sensitive display references such as Aadhaar numbers. Granular self-service consent revocation dashboards and third-party API connectors are planned future governance enhancements.',
  },
  {
    id: 'active-pilot-geography',
    question: '5. Where are institutional and FPO pilots currently focused?',
    answer:
      'Active pilot collaboration is concentrated in Bharatpur district, Rajasthan, with planned progressive expansion across Eastern Rajasthan as center coverage and FPO workflows mature.',
  },
  {
    id: 'start-conversation',
    question: '6. How do FPOs or institutions initiate a pilot discussion?',
    answer:
      'Use any partnership inquiry button on this page to submit your organization name, stakeholder category, district, and focus details directly to our Bharatpur coordination desk, or call +91 8619152422.',
    hasPhoneAction: true,
    phoneLabel: 'Partnerships Desk: +91 8619152422',
  },
];

export const PLATFORM_FAQS: FaqEntry[] = [
  {
    id: 'agristack-status',
    question: '1. Is DharaSetu currently connected to AgriStack or government registries?',
    answer:
      'No. DharaSetu does not currently have live API integration with government AgriStack, Apna Khata, or DLRMP portals. Our schemas organize village, landholding, and crop fields cleanly so future authorized interoperability remains feasible if and when approved.',
  },
  {
    id: 'aadhaar-protection',
    question: '2. How are sensitive identity fields such as Aadhaar handled today?',
    answer:
      'During assisted onboarding, Aadhaar display references are stored in masked form (showing only last-4 context where recorded), explicit farmer consent acknowledgement is captured before submission, and portal access is restricted by authenticated JWT/PIN roles.',
  },
  {
    id: 'offline-reality',
    question: '3. Does offline-first syncing work completely offline today?',
    answer:
      'Not yet for full submission. Center onboarding currently runs online with idempotency safeguards and instant receipts, while PWA scaffolding exists cleanly in the codebase. Full encrypted offline queueing and automatic background synchronization remain IN DEVELOPMENT on the roadmap.',
  },
  {
    id: 'consent-revocation',
    question: '4. Can farmers log in to view or revoke consent online right now?',
    answer:
      'No. Today farmers do not have direct self-service login accounts; consent is confirmed during center onboarding and reviewed via administrative governance workflows. Self-service farmer consent history and granular permission controls are PLANNED capabilities.',
  },
  {
    id: 'tech-stack',
    question: '5. What core engineering stack powers DharaSetu?',
    answer:
      'DharaSetu is built using Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Mongoose/MongoDB persistence, role-scoped JWT + 4-digit PIN authentication, and structured XLSX export generation.',
  },
  {
    id: 'technical-collaboration',
    question: '6. How can technical teams or evaluators discuss integration architecture?',
    answer:
      'Use the "Discuss Technical Collaboration" action on this page to submit your inquiry to our Bharatpur team, or reach out on +91 8619152422.',
    hasPhoneAction: true,
    phoneLabel: 'Technical & Partner Desk: +91 8619152422',
  },
];
