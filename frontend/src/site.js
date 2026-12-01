// Menu, footer and contact details in one place. Links point only at pages that exist today;
// PR 4 switches them to the new addresses (/products/, /services/vapt/, …) when those pages are built.

export const CONTACT = {
  email: "support@xecureone.com",
  phone: { label: "+91 77089 39021", href: "tel:+917708939021" },
  whatsapp: { label: "+91 79946 95366", href: "https://wa.me/917994695366" },
  offices: "Coimbatore, Tamil Nadu · Bengaluru, Karnataka (opening soon)",
};

export const ANNOUNCEMENT = {
  text: "Need a VAPT report for an ISO 27001 or SOC 2 audit this quarter?",
  link: { label: "Get a fixed-price quote", to: "/contact/" },
};

// Each top-level item opens a small dropdown. An item without `to` is shown as text (not yet available).
export const MENU = [
  {
    label: "Products",
    items: [
      { label: "VaptPal", note: "Turns scanner output into a short, ranked fix list. Early access.", to: "/contact/" },
      { label: "CompliancePal", note: "Coming soon" },
    ],
  },
  {
    label: "Services",
    items: [
      { label: "VAPT (penetration testing)", note: "Web, mobile, API, network and cloud", to: "/PenTesting/" },
      { label: "Source code review", note: "Add-on to a VAPT", to: "/SecureCodeReview/" },
      { label: "Compliance readiness", note: "ISO 27001, SOC 2, DPDP", to: "/contact/" },
    ],
  },
  {
    label: "Training",
    items: [{ label: "Labs & Training", note: "Colleges, companies and workshops", to: "/CyberSecurityTraining/" }],
  },
  {
    label: "Customers",
    items: [{ label: "What our clients say", to: "/about/" }],
  },
  {
    label: "Company",
    items: [
      { label: "About XecureOne", to: "/about/" },
      { label: "Contact us", to: "/contact/" },
    ],
  },
];

export const FOOTER = [
  {
    title: "Services",
    links: [
      { label: "VAPT", to: "/PenTesting/" },
      { label: "Source code review", to: "/SecureCodeReview/" },
      { label: "Compliance readiness", to: "/contact/" },
    ],
  },
  {
    title: "Training",
    links: [{ label: "Labs & Training", to: "/CyberSecurityTraining/" }],
  },
  {
    title: "Products",
    links: [
      { label: "VaptPal", to: "/contact/" },
      { label: "CompliancePal", note: "(coming soon)" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", to: "/about/" },
      { label: "Contact", to: "/contact/" },
    ],
  },
];
