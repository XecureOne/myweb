// Facts shown on more than one page, in one place. Everything here is confirmed by the founder or taken from a
// cited source (docs/REBRAND_PLAN.md, section 1). Don't add a number or a claim that isn't.
import punexpress from "../assets/clients/punexpress.png";
import tbf from "../assets/clients/tbf.png";
import citynews from "../assets/clients/citynews.png";
import clientX from "../assets/clients/client-x.png";
import kgdigital from "../assets/clients/kgdigital.png";
import yourstutor from "../assets/clients/yourstutor.png";
import assistinfotech from "../assets/clients/assistinfotech.png";
import cyberfort from "../assets/clients/cyberfort.png";

export const CLIENTS = [
  [punexpress, "Pune Xpress"],
  [tbf, "Client logo"],
  [citynews, "City News Chandigarh"],
  [clientX, "Client logo"],
  [kgdigital, "KG Digital"],
  [yourstutor, "YoursTutor"],
  [assistinfotech, "Assist Infotech"],
  [cyberfort, "CyberFort Academy"],
];

export const QUOTES = [
  [cyberfort, "CyberFort Academy", "XecureOne's penetration testing exposed and fixed critical flaws in our systems. They explain everything clearly and are always ready to help."],
  [yourstutor, "YoursTutor", "Protecting student data was a challenge until XecureOne stepped in. They uncovered hidden flaws and fixed them thoroughly."],
  [assistinfotech, "Assist Infotech", "Protecting sensitive insurance data is crucial. XecureOne fixed vulnerabilities and secured all assets, with quick response and clear guidance."],
];

// [name, place, state]
export const COLLEGES = [
  ["SRM Madurai College for Engineering and Technology", "Madurai", "Tamil Nadu"],
  ["Sri Venkateswara College of Engineering and Technology", "Chittoor", "Andhra Pradesh"],
  ["Sri Krishna College of Engineering and Technology", "Coimbatore", "Tamil Nadu"],
  ["Dr. N.G.P. Institute of Technology", "Coimbatore", "Tamil Nadu"],
  ["PSG Polytechnic College", "Coimbatore", "Tamil Nadu"],
  ["St. Mary's College, Puthanangadi", "Malappuram", "Kerala"],
  ["MES College of Engineering", "Kuttippuram", "Kerala"],
  ["De Paul Institute of Science and Technology", "Nilambur", "Kerala"],
  ["KMCT College of Engineering", "Kozhikode", "Kerala"],
];

export const WORKSHOPS = [
  ["Web app hacking", "Students attack a deliberately vulnerable web app: injection, broken access control, session flaws, the OWASP Top 10 in practice."],
  ["Bug bounty bootcamp", "How real bug bounty programmes work, how to scope and test responsibly, and how to write a report a security team acts on."],
  ["Secure coding for developers", "For development teams: the flaws behind the OWASP Top 10, shown in real code, and how to write it safely."],
  ["Faculty development programmes", "For faculty: the labs, tools and exercises we use in our workshops, so they can run them in class."],
];

export const NEEDS = [
  ["Sales", "An enterprise customer sent a security questionnaire", "Banks, insurers and large companies ask vendors for a recent third-party penetration test report before they sign. We give you one they accept."],
  ["Audit", "ISO 27001 or SOC 2 audit coming up", "Auditors expect regular technical testing and proof that findings were fixed. You get the report and a clean retest report."],
  ["Regulation", "You work with RBI, SEBI or IRDAI regulated entities", "Regulated companies and their vendors must test critical applications periodically. We scope the test to what your regulator or client asks for."],
  ["Launch", "A new app or major release is going live", "Test before customers and attackers see it. We fit around your release date and report critical issues the same day."],
  ["Data", "You handle personal data under the DPDP Act", "India's Digital Personal Data Protection Act expects reasonable security safeguards. Regular VAPT is the simplest way to show them."],
  ["Incident", "Something already went wrong", "After a breach or a bug bounty report, we test the whole system so the same door isn't left open somewhere else."],
];

// [city, note, page] — a city gets a page only where there is something true and local to say (SEO plan, section 3).
export const CITIES = [
  ["Coimbatore", "Office · Tamil Nadu · opening soon", "/vapt-services-coimbatore/"],
  ["Bengaluru", "Office · Karnataka · opening soon", "/vapt-services-bengaluru/"],
  ["Chennai", "Tamil Nadu · on-site or remote"],
  ["Madurai", "Tamil Nadu · on-site or remote"],
  ["Kochi", "Kerala · on-site or remote", "/vapt-services-kochi/"],
  ["Kozhikode", "Kerala · on-site or remote"],
  ["Malappuram", "Kerala · on-site or remote"],
  ["Tirupati & Chittoor", "Andhra Pradesh · on-site or remote"],
];

export const PRICES = [
  ["Web application VAPT", ["One web app and its user roles", "OWASP Top 10 and business logic", "3–5 working days", "Report in 24 hours, free retest"]],
  ["Mobile app VAPT", ["Android or iOS app and its API", "OWASP MASVS", "4–6 working days", "Report in 24 hours, free retest"]],
  ["Network & cloud VAPT", ["External and internal network, or one cloud account", "CIS benchmarks for cloud", "2–5 working days, by size", "Report in 24 hours, free retest"]],
];

export const WE_NEED = [
  "Signed scope and testing authorisation",
  "Test accounts for each user role",
  "URLs, app builds (APK / IPA) or IP ranges in scope",
  "One technical contact during testing",
];

export const YOU_RECEIVE = [
  "Executive summary for management and auditors",
  "Every finding ranked Fix now, Fix soon, Plan or Track, with the reason",
  "Proof of concept, impact and step-by-step fixes",
  "Walkthrough call with your developers",
  "Retest report once fixes are confirmed",
];
