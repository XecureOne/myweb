// Menu, footer and contact details in one place.

export const CONTACT = {
  email: "support@xecureone.com",
  phone: { label: "+91 77089 39021", href: "tel:+917708939021" },
  whatsapp: { label: "+91 79946 95366", href: "https://wa.me/917994695366" },
  offices: "Coimbatore, Tamil Nadu · Bengaluru, Karnataka (opening soon)",
};

export const ANNOUNCEMENT = {
  text: "Need a VAPT report for an ISO 27001 or SOC 2 audit this quarter?",
  link: { label: "Get a fixed-price quote", to: "/contact/#book" },
};

// Each top-level item opens a small dropdown.
export const MENU = [
  {
    label: "Products",
    items: [
      { label: "VaptPal", note: "Turns scanner output into a short, ranked fix list. Early access.", to: "/products/vaptpal/" },
      { label: "CompliancePal", note: "ISO 27001, SOC 2 and DPDP readiness. Coming soon.", to: "/products/compliancepal/" },
      { label: "All products", to: "/products/" },
    ],
  },
  {
    label: "Services",
    items: [
      { label: "VAPT (penetration testing)", note: "Web, mobile, API, network and cloud", to: "/services/vapt/" },
      { label: "Source code review", note: "Add-on to a VAPT", to: "/services/vapt/#source-code" },
      { label: "Compliance readiness", note: "ISO 27001, SOC 2, DPDP", to: "/services/compliance-readiness/" },
      { label: "All services", to: "/services/" },
    ],
  },
  {
    label: "Training",
    items: [
      { label: "Labs & Training", note: "Workshops, labs and bootcamps", to: "/training/" },
      { label: "For colleges", note: "9 partner colleges, 600+ students", to: "/training/#colleges" },
      { label: "For companies", note: "Secure coding for developers", to: "/training/#companies" },
    ],
  },
  {
    label: "Customers",
    items: [
      { label: "What our clients say", to: "/about/#customers" },
      { label: "Where we work", note: "Coimbatore, Bengaluru and across India", to: "/about/#where" },
    ],
  },
  {
    label: "Company",
    items: [
      { label: "About XecureOne", to: "/about/" },
      { label: "Contact us", to: "/contact/" },
      { label: "Book a consultation", to: "/contact/#book" },
    ],
  },
];

export const FOOTER = [
  {
    title: "Products",
    links: [
      { label: "VaptPal", to: "/products/vaptpal/" },
      { label: "CompliancePal", to: "/products/compliancepal/", note: "(coming soon)" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "VAPT", to: "/services/vapt/" },
      { label: "Source code review", to: "/services/vapt/#source-code" },
      { label: "Compliance readiness", to: "/services/compliance-readiness/" },
      { label: "Labs & Training", to: "/training/" },
    ],
  },
  {
    title: "Locations",
    links: [
      { label: "VAPT in Coimbatore", to: "/vapt-services-coimbatore/" },
      { label: "VAPT in Bengaluru", to: "/vapt-services-bengaluru/" },
      { label: "VAPT in Kochi", to: "/vapt-services-kochi/" },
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
