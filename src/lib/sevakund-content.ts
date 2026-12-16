const agriculturePhoto = "/photos/agriculture-community-CUyB_acS.webp";
const founderPortrait = "/photos/anil-kumar-portrait-Bs0ZlD3j.webp";
const communityRelief = "/photos/community-relief-CiNi9Btn.webp";
const educationPhoto = "/photos/education-support-Cmg3kuni.webp";
const healthPhoto = "/photos/field-work-CKbdvrDC.webp";
const founderAwardsPhoto = "/photos/founder-awards-DbEeywoI.webp";
const watershedPhoto = "/photos/media-coverage-VfE3TcS4.webp";
const programsPhoto = "/photos/programs-collage-Cu6wTlX6.webp";
const womenPhoto = "/photos/women-event-C5XNmdOe.webp";

export const photos = {
  agriculture: agriculturePhoto,
  founder: founderPortrait,
  community: communityRelief,
  education: educationPhoto,
  health: healthPhoto,
  awards: founderAwardsPhoto,
  watershed: watershedPhoto,
  programs: programsPhoto,
  women: womenPhoto,
} as const;

export type FocusPath =
  | "/healthcare"
  | "/education"
  | "/women-empowerment"
  | "/watershed-rehabilitation"
  | "/sustainable-agriculture"
  | "/water-sanitation-hygiene";

export interface FocusArea {
  slug: string;
  path: FocusPath;
  title: string;
  navLabel: string;
  summary: string;
  image: string;
  alt: string;
}

const healthSummary =
  "Improve access to medical services, disease prevention, health education, and essential support for underserved communities.";
const educationSummary =
  "Support schools, scholarships, teachers, and educational resources for children and young people.";

export const focusAreas = [
  {
    slug: "healthcare",
    path: "/healthcare",
    title: "Health",
    navLabel: "Healthcare",
    summary: healthSummary,
    image: photos.health,
    alt: "Ground-level health and community outreach work",
  },
  {
    slug: "education",
    path: "/education",
    title: "Education",
    navLabel: "Education",
    summary: educationSummary,
    image: photos.education,
    alt: "Education support and outreach",
  },
  {
    slug: "women-empowerment",
    path: "/women-empowerment",
    title: "Women's Empowerment",
    navLabel: "Women Empowerment",
    summary:
      "Promote gender equality through livelihoods, confidence-building, and safer opportunities for women and girls.",
    image: photos.women,
    alt: "Women's event and community participation",
  },
  {
    slug: "watershed-rehabilitation",
    path: "/watershed-rehabilitation",
    title: "Watershed Rehabilitation",
    navLabel: "Watershed Rehabilitation",
    summary:
      "Strengthen local water systems and build long-term resilience through watershed-focused community work.",
    image: photos.watershed,
    alt: "Community activity connected to watershed rehabilitation",
  },
  {
    slug: "sustainable-agriculture",
    path: "/sustainable-agriculture",
    title: "Sustainable Agriculture",
    navLabel: "Sustainable Agriculture",
    summary:
      "Encourage farming practices that protect livelihoods, improve productivity, and support rural dignity.",
    image: photos.agriculture,
    alt: "Rural and agricultural community activity",
  },
  {
    slug: "water-sanitation-hygiene",
    path: "/water-sanitation-hygiene",
    title: "Water, Sanitation and Hygiene",
    navLabel: "Water, Sanitation & Hygiene",
    summary:
      "Advance cleaner, safer living conditions through water access, sanitation support, and hygiene awareness.",
    image: photos.community,
    alt: "Sevakund community support activity",
  },
] as const satisfies readonly FocusArea[];

export const heroSlides = [
  {
    id: "health",
    label: "FOCUS AREA · 01",
    title: "Health",
    description: "Medical support for underserved communities.",
    image: "/photos/hero/slider-1.png",
    alt: "Stethoscope, first aid kit and a potted plant",
    link: "/healthcare" as const,
    action: "Explore Healthcare",
  },
  {
    id: "education",
    label: "FOCUS AREA · 02",
    title: "Education",
    description: "School supplies, scholarships, and support for teachers.",
    image: "/photos/hero/slider-2.png",
    alt: "Books and a sapling overlooking a rural school",
    link: "/education" as const,
    action: "Explore Education",
  },
] as const;

export const trustFacts = [
  { value: "2023", label: "Established" },
  { value: "1 Feb 2024", label: "Registered" },
  { value: "9", label: "Board members" },
  { value: "6", label: "Focus areas" },
];

export const activities = [
  {
    title: "Education support drives",
    description:
      "Distributing study kits, uniforms, and school essentials to children and students in need.",
    image: photos.programs,
    alt: "Programs and distribution drives",
  },
  {
    title: "Healthcare access",
    description:
      "Improving healthcare reach through medical support, awareness, and essential community services.",
    image: photos.health,
    alt: "Ground-level health and community outreach work",
  },
  {
    title: "Women's empowerment initiatives",
    description:
      "Building confidence, access, and opportunity for women and girls through community-led support.",
    image: photos.women,
    alt: "Women's event and community participation",
  },
  {
    title: "Disaster relief response",
    description:
      "Providing urgent help to communities affected by natural disasters and local emergencies.",
    image: photos.community,
    alt: "Sevakund community support activity",
  },
  {
    title: "Food distribution",
    description:
      "Delivering meals and basic necessities to people facing poverty, instability, or immediate hardship.",
    image: photos.community,
    alt: "Community relief support",
  },
  {
    title: "Community development",
    description:
      "Supporting villages and neighborhoods with practical development work and local participation.",
    image: photos.awards,
    alt: "Community development and recognition",
  },
  {
    title: "Watershed and livelihood work",
    description:
      "Connecting water security with livelihood protection through community-centered watershed development.",
    image: photos.agriculture,
    alt: "Rural and agricultural community activity",
  },
  {
    title: "Sustainable agriculture support",
    description:
      "Helping farming communities adopt more resilient and sustainable agricultural practices.",
    image: photos.watershed,
    alt: "Community activity connected to watershed rehabilitation",
  },
  {
    title: "Water, sanitation and hygiene awareness",
    description:
      "Promoting healthy daily practices and safer environments through hygiene and sanitation outreach.",
    image: photos.community,
    alt: "Sevakund community support activity",
  },
] as const;

export const galleryItems = [
  {
    category: "Field Work",
    title: "Community relief support",
    image: photos.community,
    alt: "Community relief support",
  },
  {
    category: "Education",
    title: "Education support and outreach",
    image: photos.education,
    alt: "Education support and outreach",
  },
  {
    category: "Community",
    title: "Women's event highlights",
    image: photos.women,
    alt: "Women's event highlights",
  },
  {
    category: "Outreach",
    title: "Ground-level service moments",
    image: photos.health,
    alt: "Ground-level service moments",
  },
  {
    category: "Agriculture",
    title: "Rural and plantation activity",
    image: photos.agriculture,
    alt: "Rural and plantation activity",
  },
  {
    category: "Highlights",
    title: "Programs and distribution drives",
    image: photos.programs,
    alt: "Programs and distribution drives",
  },
];

export const founderAwards = [
  {
    year: "2024",
    title: "Lokmat Maharashtra Ratna Award",
    detail: "For outstanding contribution to public service.",
  },
  {
    year: "2023",
    title: "Rashtriya Gaurav Puraskar",
    detail: "Recognizing sustained social impact.",
  },
  { year: "2022", title: "SKOCH Award", detail: "Excellence in governance and innovation." },
  { year: "2020", title: "Best Engineer Award", detail: "Lifetime engineering achievement." },
] as const;

export const founderMilestones = [
  {
    year: "1985",
    title: "Graduated in Engineering",
    detail: "Began career in public infrastructure.",
  },
  {
    year: "1995",
    title: "Senior Government Service",
    detail: "Led key state development projects.",
  },
  { year: "2008", title: "First Village Medical Camp", detail: "The spark that became the Trust." },
  {
    year: "2024",
    title: "Trust formally registered",
    detail: "Dr. A.G.S.S.T formally established.",
  },
  { year: "2024", title: "20,000+ Lives Touched", detail: "Across 100+ villages in Maharashtra." },
];

export const partnershipOptions = [
  {
    quote: "Help students start the school year with uniforms, study kits and other essentials.",
    attribution: "Education support",
    image: photos.programs,
  },
  {
    quote: "Work with Sevakund to bring health camps and medical support to underserved villages.",
    attribution: "Healthcare outreach",
    image: photos.health,
  },
  {
    quote: "Help families affected by floods get food and emergency supplies when they need them most.",
    attribution: "Disaster relief",
    image: photos.community,
  },
];

export const testimonials = [
  {
    quote: "The cataract surgery camp gave my mother her sight back. We have no words.",
    attribution: "Sunita P., Satara",
    image: photos.health,
  },
  {
    quote: "Their scholarship let me finish my engineering degree.",
    attribution: "Rohit M., Pune",
    image: photos.education,
  },
  {
    quote: "When the floods came, they were the first to arrive. Truly selfless.",
    attribution: "Village Head, Kolhapur",
    image: photos.community,
  },
] as const;

export const trustVision =
  "Every person has the opportunity to achieve their fullest potential and participate in all aspects of life.";

export const trustMission = [
  "Care: We seek a world of hope, tolerance, and social justice where poverty has been overcome and people live in dignity and security.",
  "Green Peace: We work toward an earth that is ecologically healthy and able to nurture life in all its diversity.",
];

export const trustValues = [
  "Mutual trust and respect",
  "Transparency and accountability",
  "Independence and neutrality",
  "Honesty and integrity",
];

export const bankDetails = [
  { label: "Account name", value: "DR ANILKUMAR GAIKWAD SAMAJIK SEVAKUND" },
  { label: "Account number", value: "729405002659" },
  { label: "IFSC code", value: "ICIC0007294" },
  { label: "Bank name", value: "ICICI BANK" },
  { label: "Branch", value: "SHIVANE BRANCH" },
  {
    label: "Branch address",
    value: "S. No. 1/1A, Near Nav Bharath School, NDA Road, Shivane, Pune, Maharashtra 411023",
  },
];

export const registrationDetails = [
  {
    label: "Public Trust Registration",
    value: "E-0013603(THN)",
    note: "Registered on 1 February 2024.",
  },
  { label: "PAN", value: "AAETD6438K", note: "" },
  {
    label: "80G approval",
    value: "AAETD6438KF20241",
    note: "Provisional approval dated 24 February 2024 for AY 2024–25 through AY 2026–27.",
  },
  {
    label: "12A registration",
    value: "AAETD6438KE20231",
    note: "Provisional registration dated 24 February 2024 for AY 2024–25 through AY 2026–27.",
  },
  { label: "NITI Aayog / NGO Darpan", value: "MH/2024/0409169", note: "Registered on 8 May 2024." },
  {
    label: "CSR registration",
    value: "CSR00073035",
    note: "Entity registration dated 17 May 2024.",
  },
];

export const trustOffice = {
  address:
    "Dr. Anilkumar Gaikwad Samajik Sevakund Trust Office, Swami Kripa Building, Survey No. 4/2B/1B/1/1B, Office No. 301, in front of the Mumbai-Bangalore Flyover, NDA Road, Warje, Pune, Maharashtra 411058",
  phone: "8788390876",
  alternatePhone: "7219028550",
  email: "sevakund01@gmail.com",
  directions:
    "https://www.google.com/maps/search/?api=1&query=Office%20No.%20301%2C%20Swami%20Kripa%20Building%2C%20NDA%20Road%2C%20Warje%2C%20Pune%2C%20Maharashtra%20411058",
  whatsapp: "https://wa.me/918788390876",
};

export const trustIntroduction =
  "Dr. Anilkumar Gaikwad Samajik Sevakund Trust combines community care with practical development work. The trust profile highlights its vision for human dignity, its service focus across Maharashtra, and its formal registration details from 2024.";

export const founderBiography =
  "Dr. Anilkumar Baliram Gaikwad is a distinguished engineer and public servant whose career spans decades of dedicated service to the people of Maharashtra. From contributing to landmark government infrastructure projects to founding the Samajik Sevakund Trust, his work embodies the union of technical excellence and human-centered leadership.";
