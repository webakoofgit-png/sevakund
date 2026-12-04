export const siteProfile = {
  name: "Dr. Anilkumar Gaikwad Samajik Sevakund Trust",
  shortName: "Dr. A.G.S.S.T",
  marathiName: "डॉ. अनिलकुमार गायकवाड सामाजिक सेवाकुंड ट्रस्ट",
  yearEstablished: 2023,
  boardMembers: 9,
  registrationDate: "1 February 2024",
  summary:
    "Founded in 2023 and formally registered on 1 February 2024, the trust works across Maharashtra in health, education, women's empowerment, watershed rehabilitation, sustainable agriculture, and water, sanitation and hygiene.",
  vision:
    "Every person has the opportunity to achieve their fullest potential and participate in all aspects of life.",
  missions: [
    "Care: We seek a world of hope, tolerance, and social justice where poverty has been overcome and people live in dignity and security.",
    "Green Peace: We work toward an earth that is ecologically healthy and able to nurture life in all its diversity.",
  ],
  values: [
    "Mutual trust and respect",
    "Transparency and accountability",
    "Independence and neutrality",
    "Honesty and integrity",
  ],
  coreCompetencies: [
    "Monitoring and evaluation",
    "Capacity building of institutions through training",
    "Livelihood security through watershed development",
    "Skill development",
  ],
  pillars: [
    "The communities we work with",
    "Stakeholders",
    "Staff",
    "Volunteers",
    "Donor partners",
  ],
  aims: [
    ["Poverty alleviation", "Improve access to basic necessities, vocational training, economic opportunities, and sustainable livelihoods."],
    ["Healthcare", "Improve access to medical services, health education, disease prevention, and essential medicines."],
    ["Education", "Support schools, scholarships, teacher training, and educational resources."],
    ["Human rights", "Promote fair treatment, support marginalized communities, and raise awareness of human rights abuses."],
    ["Environmental conservation", "Promote conservation, sustainable practices, and environmental education."],
    ["Gender equality", "Empower women and girls and address gender-based violence and discrimination."],
    ["Disaster relief", "Support communities affected by natural disasters, conflict, and other crises."],
    ["Community development", "Support local infrastructure and economic development so communities can address their needs."],
    ["Advocacy and policy change", "Advocate for policies, laws, and practices that support positive social change."],
    ["Cultural preservation", "Support cultural heritage, traditions, languages, and cultural exchange."],
  ],
  focusAreas: [
    {
      title: "Health",
      description:
        "Improve access to medical services, disease prevention, health education, and essential support for underserved communities.",
    },
    {
      title: "Education",
      description:
        "Support schools, scholarships, teachers, and educational resources for children and young people.",
    },
    {
      title: "Women's Empowerment",
      description:
        "Promote gender equality through livelihoods, confidence-building, and safer opportunities for women and girls.",
    },
    {
      title: "Watershed Rehabilitation",
      description:
        "Strengthen local water systems and build long-term resilience through watershed-focused community work.",
    },
    {
      title: "Sustainable Agriculture",
      description:
        "Encourage farming practices that protect livelihoods, improve productivity, and support rural dignity.",
    },
    {
      title: "Water, Sanitation and Hygiene",
      description:
        "Advance cleaner, safer living conditions through water access, sanitation support, and hygiene awareness.",
    },
  ],
  activityHighlights: [
    {
      title: "Education support drives",
      description:
        "Distributing study kits, uniforms, and school essentials to children and students in need.",
    },
    {
      title: "Healthcare access",
      description:
        "Improving healthcare reach through medical support, awareness, and essential community services.",
    },
    {
      title: "Women's empowerment initiatives",
      description:
        "Building confidence, access, and opportunity for women and girls through community-led support.",
    },
    {
      title: "Disaster relief response",
      description:
        "Providing urgent help to communities affected by natural disasters and local emergencies.",
    },
    {
      title: "Food distribution",
      description:
        "Delivering meals and basic necessities to people facing poverty, instability, or immediate hardship.",
    },
    {
      title: "Community development",
      description:
        "Supporting villages and neighborhoods with practical development work and local participation.",
    },
    {
      title: "Watershed and livelihood work",
      description:
        "Connecting water security with livelihood protection through community-centered watershed development.",
    },
    {
      title: "Sustainable agriculture support",
      description:
        "Helping farming communities adopt more resilient and sustainable agricultural practices.",
    },
    {
      title: "Water, sanitation and hygiene awareness",
      description:
        "Promoting healthy daily practices and safer environments through hygiene and sanitation outreach.",
    },
  ],
  address:
    "Dr. Anilkumar Gaikwad Samajik Sevakund Trust Office, Swami Kripa Building, Survey No. 4/2B/1B/1/1B, Office No. 301, in front of the Mumbai-Bangalore Flyover, NDA Road, Warje, Pune, Maharashtra 411058",
  addressShort: "Office No. 301, Swami Kripa Building, NDA Road, Warje, Pune 411058",
  mapQuery: "Office No. 301, Swami Kripa Building, NDA Road, Warje, Pune, Maharashtra 411058",
  phoneNumbers: ["8788390876", "7219028550"],
  primaryPhone: "8788390876",
  whatsappNumber: "918788390876",
  email: "sevakund01@gmail.com",
  website: "https://sevakund.com",
  registrations: [
    {
      label: "Public Trust Registration",
      value: "E-0013603(THN)",
      date: "1 February 2024",
    },
    {
      label: "PAN",
      value: "AAETD6438K",
      date: "1 February 2024",
    },
    {
      label: "NITI Aayog / NGO Darpan",
      value: "MH/2024/0409169",
      date: "8 May 2024",
    },
    {
      label: "80G",
      value: "AAETD6438KF20241",
      date: "24 February 2024",
    },
    {
      label: "12A",
      value: "AAETD6438KE20231",
      date: "24 February 2024",
    },
    {
      label: "CSR",
      value: "CSR00073035",
      date: "17 May 2024",
    },
  ],
  bankDetails: {
    accountName: "DR ANILKUMAR GAIKWAD SAMAJIK SEVAKUND",
    accountNumber: "729405002659",
    ifscCode: "ICIC0007294",
    bankName: "ICICI BANK",
    branchName: "SHIVANE BRANCH",
    branchAddress:
      "S. No. 1/1A, Near Nav Bharath School, NDA Road, Shivane, Pune, Maharashtra 411023",
  },
} as const;

export const trustFactCards = [
  { label: "Established", value: String(siteProfile.yearEstablished) },
  { label: "Registered", value: siteProfile.registrationDate },
  { label: "Board members", value: String(siteProfile.boardMembers) },
  { label: "Focus areas", value: String(siteProfile.focusAreas.length) },
  { label: "Core competencies", value: String(siteProfile.coreCompetencies.length) },
  { label: "Website", value: "sevakund.com" },
] as const;

export const complianceCards = [
  {
    title: "80G approval",
    value: "AAETD6438KF20241",
    detail: "The 2024 profile records provisional approval dated 24 February 2024 for AY 2024–25 through AY 2026–27.",
  },
  {
    title: "12A registration",
    value: "AAETD6438KE20231",
    detail: "The 2024 profile records provisional registration dated 24 February 2024 for AY 2024–25 through AY 2026–27.",
  },
  {
    title: "NITI Aayog / NGO Darpan",
    value: "MH/2024/0409169",
    detail: "Registered on 8 May 2024.",
  },
  {
    title: "CSR registration",
    value: "CSR00073035",
    detail: "Entity registration dated 17 May 2024.",
  },
] as const;
