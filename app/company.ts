// Company facts shown on nozaklabs.com. Same source facts as lurnialp-web's
// lib/company.ts (owner rulings 2026-12-14 and 2026-12-16):
// - English name "Nozaklabs" (one word, this casing); full form "Nozaklabs LLC".
// - Only the tax registration no. is shown. The commercial register no. is
//   shown nowhere (owner ruling CO3, 2026-12-16): do not add it here.
export const COMPANY = {
  name: "Nozaklabs",
  legalNameEn: "Nozaklabs LLC",
  legalNameAr: "نوزاكلابز لتدريب الموارد البشرية (ذات مسئولية محدودة)",
  taxRegistrationNo: "101-453-841",
  addressEn: "440 Hadayek El Mohandessin Compound, Sheikh Zayed, Giza, Egypt",
  // Role aliases only: no personal address is published (owner, 2026-12-17).
  email: "hello@nozaklabs.com",
  partnersEmail: "partners@nozaklabs.com",
  url: "https://www.nozaklabs.com",
} as const;

export const LURNIALP = {
  name: "lurniALP",
  url: "https://lurnialp.com",
  supportEmail: "cs@lurnialp.com",
} as const;

// Contact form endpoint (Formspree). The address that receives submissions
// is set in the Formspree dashboard for this form, not here; it should be
// hello@nozaklabs.com. Override the endpoint per environment with
// NEXT_PUBLIC_CONTACT_FORM_ENDPOINT (e.g. to point at a different form).
export const CONTACT_FORM_ENDPOINT =
  process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT ||
  "https://formspree.io/f/mlgvwzow";
