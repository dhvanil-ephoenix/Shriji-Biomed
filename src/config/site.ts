// Single source for facts used across header, footer, contact page, sitemap and schema.
// Contact details come from the client's document (SHRIJI BIOMED Services.docx, footer).

export const site = {
  name: "Shriji Biomed",
  email: "shrijibiovet@gmail.com",
  phone: "+91 90990 66560",
  phoneHref: "tel:+919099066560",
  address: {
    street: "E303, Sector 3, Suncity, S P Ring Road, South Bopal",
    locality: "Ahmedabad",
    postalCode: "380058",
    country: "IN",
  },
  logo: "/brand/logo.png",
} as const;

/** Service pages, in the order the client lists them. Text lives in messages (Services.items.<id>). */
export const SERVICES = [
  { id: "glp", slug: "preclinical-glp-study-monitoring", image: "/images/svc-pde-mouse-pills.jpg" },
  { id: "cro", slug: "cro-monitoring-and-oversight", image: "/images/svc-cro-notes-sample-tray.jpg" },
  { id: "pde", slug: "pde-assessment", image: "/images/svc-glp-petri-gloves.jpg" },
  { id: "tox", slug: "toxicological-review-and-report-writing", image: "/images/svc-tox-rat-glassware.jpg" },
  { id: "oel", slug: "oel-assessment", image: "/images/svc-oel-capsule-filling.jpg" },
  { id: "ear", slug: "environmental-assessment-report", image: "/images/svc-ear-soil-samples.jpg" },
  { id: "qsar", slug: "qsar-assessment", image: "/images/svc-qsar-pipette-structures.jpg" },
  { id: "nabl", slug: "nabl-iso-iec-17025-consultancy", image: "/images/svc-nabl-microscope-lab.jpg" },
  { id: "pm", slug: "project-management-services", image: "/images/svc-pm-clipboard-goggles.jpg" },
] as const;

export type Service = (typeof SERVICES)[number];
export type ServiceId = Service["id"];

export const serviceBySlug = (slug: string) => SERVICES.find((s) => s.slug === slug);

/** Top-level pages, used by the header, footer and sitemap. */
export const PAGES = {
  home: "/",
  services: "/services",
  expertise: "/expertise",
  industries: "/industries",
  about: "/about",
  contact: "/contact",
} as const;

/** Anchor of the enquiry form on the contact page. */
export const ENQUIRY_ANCHOR = "enquiry";
/** Every "Send an enquiry" button links straight to the form. */
export const ENQUIRY_HREF = `${PAGES.contact}#${ENQUIRY_ANCHOR}`;

export const servicePath = (slug: string) => `${PAGES.services}/${slug}`;

/** Photos (free licences, see public/images/CREDITS.md). */
export const IMAGES = {
  hero: "/images/hero-microscope-slide.jpg",
  homeAbout: "/images/home-about-microscope-gloves.jpg",
  homeServices: "/images/home-services-pills-glassware.jpg",
  expGlp: "/images/exp-glp-mouse-organ-chip.jpg",
  expTox: "/images/exp-tox-pill-dish.jpg",
  indPharma: "/images/ind-pharma-pill-dishes.jpg",
  indAgro: "/images/ind-agro-plant-tubes.jpg",
  indHealth: "/images/ind-cosmetics-jars.jpg",
  indCro: "/images/ind-cro-tube-rack.jpg",
  pageAbout: "/images/page-about-microscope.jpg",
  pageServices: "/images/page-services-capsule-glove.jpg",
  pageExpertise: "/images/page-expertise-flask-molecules.jpg",
  pageIndustries: "/images/page-industries-plant-tubes.jpg",
  pageContact: "/images/page-contact-lab-workstation.jpg",
  /** Supplied by the client: Dr. Bipinchandra Trada, Chief Scientific Officer. */
  leader: "/images/leader.jpg",
} as const;
