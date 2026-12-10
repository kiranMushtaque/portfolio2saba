export type Project = {
  id: string;
  title: string;
  subtitle: string;
  category: "Branding" | "Campaigns" | "Fashion";
  image: string;
  alt: string;
  description: string;
  overview: string;
  services: string[];
  role: string;
};

// Replace any image in public/images and update its path here.
export const projects: Project[] = [
  {
    id: "nature-water",
    title: "Nature Water",
    subtitle: "Pure bottled water in Pakistan",
    category: "Branding",
    image: "/images/project-nature.jpg",
    alt: "Premium Nature bottled water campaign with a green landscape label",
    description:
      "Brand management, positioning, digital campaigns, product marketing, promotional activities and brand partnerships.",
    overview:
      "A refreshed brand world built around purity, freshness and everyday trust. The work connects thoughtful positioning with consistent digital storytelling and meaningful product communication.",
    services: [
      "Brand positioning",
      "Digital campaigns",
      "Product marketing",
      "Brand partnerships",
      "Promotional strategy",
    ],
    role: "Brand Manager",
  },
  {
    id: "asia-water",
    title: "Asia Water",
    subtitle: "Clean & lab-tested water delivery",
    category: "Campaigns",
    image: "/images/project-asia.jpg",
    alt: "Fresh bottled water campaign with a bright blue backdrop",
    description:
      "Promotional campaigns, bulk sales marketing, distributor-focused promotions and advertising communication.",
    overview:
      "A campaign approach designed to make quality visible and value clear, with communication tailored to distributors, bulk buyers and everyday consumers.",
    services: [
      "Promotional campaigns",
      "Bulk sales marketing",
      "Distributor-focused promotions",
      "Advertising communication",
    ],
    role: "Marketing & Promotions",
  },
  {
    id: "nature-custom",
    title: "Nature Custom",
    subtitle: "Custom-branded bottled water",
    category: "Branding",
    image: "/images/project-custom.jpg",
    alt: "Custom branded bottled water styled as a premium corporate gift",
    description:
      "Custom-branded bottled water, corporate branding, brand identity and promotional communication.",
    overview:
      "Turning a simple product into a memorable brand touchpoint through custom packaging, corporate identity and thoughtfully executed promotional communication.",
    services: [
      "Custom packaging",
      "Corporate branding",
      "Brand identity",
      "Promotional communication",
    ],
    role: "Brand Development",
  },
  {
    id: "pardah-collection",
    title: "Pardah Collection",
    subtitle: "A modern modest fashion identity",
    category: "Fashion",
    image: "/images/project-pardah.jpg",
    alt: "Editorial modest fashion campaign in warm neutral tones",
    description:
      "Fashion brand development, brand identity, positioning, creative direction and digital marketing concepts.",
    overview:
      "An elegant brand concept that balances cultural identity with a contemporary point of view, brought to life through visual direction, positioning and digital storytelling.",
    services: [
      "Brand identity",
      "Brand positioning",
      "Creative direction",
      "Digital marketing concepts",
    ],
    role: "Brand & Creative Strategy",
  },
];

export const natureResponsibilities = [
  "Brand management and positioning",
  "Social media strategy and content planning",
  "Digital marketing and promotional campaigns",
  "Marketing communications and brand storytelling",
  "Campaign planning and execution",
  "Competitor analysis and market positioning",
  "Influencer and barter collaborations",
  "Event partnerships and brand activations",
  "Coordination with creative and design teams",
  "Customer engagement and promotional strategies",
];

export const previousResponsibilities = [
  "Administrative coordination and office operations",
  "Documentation and organizational management",
  "Marketing coordination and promotional activities",
  "Business communication and operational support",
];

export const events = [
  { number: "01", name: "EXPO Events", type: "Exhibition" },
  { number: "02", name: "PTBPL Women’s Cricket League", type: "Sports" },
  { number: "03", name: "Healthcare Expo", type: "Exhibition" },
  { number: "04", name: "IEEEP Fair Expo", type: "Exhibition" },
  { number: "05", name: "Book Fair", type: "Culture" },
  { number: "06", name: "IBA TechBaithak", type: "Technology" },
  { number: "07", name: "She Rides — IQRA University", type: "Community" },
  { number: "08", name: "Ziauddin University Bakesale", type: "Community" },
  { number: "09", name: "Pakistan–South Africa Economic Council", type: "Official · Governor House" },
  { number: "10", name: "VFAT Blood Donation Drive", type: "Community · Governor House" },
  { number: "11", name: "IQRA University AKS PhotoWalk", type: "Community" },
  { number: "12", name: "IQRA University Spectrum 2.0", type: "University" },
  { number: "13", name: "Greenwich University 25th Convocation", type: "Official · Governor House" },
];

export const eventExpertise = [
  "Opportunity identification & partnership development",
  "Client and stakeholder communication",
  "Event proposals and management coordination",
  "Budget and event requirement discussions",
  "Event branding, stalls, backdrops and promotional materials",
  "Creative team and logistics coordination",
  "On-ground event supervision and execution",
  "Post-event follow-ups and coordination",
];

export const professionalSkills = [
  "Brand Management",
  "Marketing Strategy",
  "Digital Marketing",
  "Social Media Management",
  "Event Management",
  "Brand Positioning",
  "Marketing Communications",
  "Campaign Management",
  "Partnership Development",
  "Business Coordination",
  "Administrative Operations",
];

export const creativeSkills = [
  "Creative Concept Development",
  "Advertising Ideas",
  "Content Planning",
  "Visual Content Strategy",
  "Brand Storytelling",
  "Creative Direction",
];

export const credentials = [
  {
    title: "Academic Qualifications",
    description: "A strong academic foundation supporting a practical, strategic approach to brand building.",
  },
  {
    title: "Professional Certifications",
    description: "Focused professional learning in marketing, communication and brand management.",
  },
  {
    title: "Digital Marketing Training",
    description: "Hands-on training across digital channels, campaign planning and audience engagement.",
  },
  {
    title: "Google Ads Learning",
    description: "Working knowledge of paid search, campaign structure and performance-led advertising.",
  },
  {
    title: "Workshops & Development",
    description: "Continuous learning through industry workshops, creative exposure and professional development.",
  },
];

export const interests = [
  { title: "Motorcycle Riding", icon: "bike", image: "/images/beyond-road.jpg" },
  { title: "Exploring New Places", icon: "compass" },
  { title: "Personal Creativity", icon: "sparkles" },
  { title: "Makeup & Beauty", icon: "palette" },
  { title: "Henna Art", icon: "flower", image: "/images/beyond-henna.jpg" },
];
