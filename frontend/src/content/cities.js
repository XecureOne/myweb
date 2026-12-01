// City pages. Google treats near-identical city pages as doorway pages, so each one says only what is true and
// local (SEO plan, section 3): an office, partner colleges, on-site options. Add a city only with real local facts.
export const CITY_PAGES = {
  coimbatore: {
    name: "Coimbatore",
    state: "Tamil Nadu",
    path: "/vapt-services-coimbatore",
    status: "Office opening soon",
    lead: "Penetration testing, compliance readiness and hands-on training from a Coimbatore team. Our office here is opening soon, and three of our nine partner colleges are in the city.",
    local: [
      ["Office", "Opening soon in Coimbatore", "Our Coimbatore office is one of our two offices, with Bengaluru. Until it opens, everything below is already available."],
      ["On site", "We come to you", "Internal network tests, workshops and report walkthroughs happen at your premises. Web, mobile, API and cloud testing is done remotely."],
      ["Colleges", "Three partner colleges in Coimbatore", "Sri Krishna College of Engineering and Technology, Dr. N.G.P. Institute of Technology and PSG Polytechnic College."],
    ],
    collegePlaces: ["Coimbatore"],
    collegesTitle: "Our partner colleges in Coimbatore",
  },
  bengaluru: {
    name: "Bengaluru",
    state: "Karnataka",
    path: "/vapt-services-bengaluru",
    status: "Office opening soon",
    lead: "Penetration testing and compliance readiness for Bengaluru companies preparing for an enterprise customer, an ISO 27001 or SOC 2 audit, or a launch. Our Bengaluru office is opening soon.",
    local: [
      ["Office", "Opening soon in Bengaluru", "Bengaluru is one of our two offices, with Coimbatore. Until it opens, everything below is already available."],
      ["On site", "We come to you", "Internal network tests and report walkthroughs happen at your premises. Web, mobile, API and cloud testing is done remotely."],
      ["Audits", "Ready for your customer's security review", "A report enterprise customers and auditors accept, every finding ranked by VaptPal, and a free retest report once fixes are in."],
    ],
  },
  kochi: {
    name: "Kochi",
    state: "Kerala",
    path: "/vapt-services-kochi",
    status: "On-site or remote",
    lead: "Penetration testing, compliance readiness and training for companies in Kochi and across Kerala. Four of our nine partner colleges are in Kerala, and our testers come on site when the work needs it.",
    local: [
      ["Kerala", "Four partner colleges in Kerala", "In Malappuram, Kuttippuram, Nilambur and Kozhikode: hands-on ethical hacking workshops for their students."],
      ["On site", "We come to Kochi", "Internal network tests, workshops and report walkthroughs happen at your premises. Web, mobile, API and cloud testing is done remotely."],
      ["Nearest office", "Coimbatore, opening soon", "Our nearest office to Kochi is in Coimbatore, with a second in Bengaluru."],
    ],
    collegeStates: ["Kerala"],
    collegesTitle: "Our partner colleges in Kerala",
  },
};
