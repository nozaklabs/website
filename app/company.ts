// Company facts shown on nozaklabs.com (owner rulings, 14 to 17 December 2026):
// - English name "Nozaklabs" (one word, this casing); full form "Nozaklabs LLC".
// - Only the legal name and the tax registration no. are published. The Arabic
//   legal name, the registered address, the commercial register no. and the
//   managers' names are shown nowhere: do not add them here.
// - Role aliases only: no personal address is published.
export const COMPANY = {
  name: "Nozaklabs",
  legalNameEn: "Nozaklabs LLC",
  taxRegistrationNo: "101-453-841",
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
