export const company = {
  name: "Kayson Wheels India",
  phone: "+91 97792 67764",
  telephone: "+919779267764",
  email: "kaysonwheels@gmail.com",
  address: ["B-35A, Phase V, Focal Point", "Ludhiana – 141010, Punjab, India"],
  contactsConfirmed: false,
};

// Replace interim product photographs here when the actual factory shoot arrives.
// Video stays absent until approved footage exists; no film controls appear for a still.
export const media: {
  logo: string;
  hero: {
    poster: string;
    video?: string;
    mobileVideo?: string;
    isFactory: boolean;
  };
  manufacturing: { image: string; isFactory: boolean };
} = {
  logo: "/images/kayson/ktech-logo.jpg",
  hero: { poster: "/images/kayson/chain-kit.jpg", isFactory: false },
  manufacturing: {
    image: "/images/kayson/sprocket-detail.jpg",
    isFactory: false,
  },
};

export const exhibition = { enabled: true, label: "Let’s meet in February." };

export const products = [
  {
    id: "chain-sprocket-kits",
    number: "01",
    name: "Chain & sprocket kits",
    label: "THE COMPLETE KIT",
    tagline: "Dependable performance, together.",
    image: "/images/kayson/packaging-crop.jpg",
    alt: "Original black, red and silver K-TECH chain and sprocket kit packaging",
    dark: true,
    description:
      "Chain and sprockets, brought together under the K-TECH name. A considered addition to your motorcycle parts range, backed by Kayson Wheels India.",
    details: [
      ["Product family", "Motorcycle chain & sprocket kits"],
      ["Brand", "K-TECH"],
      ["Enquire about", "Applications, fitments and supply requirements"],
    ],
  },
  {
    id: "motorcycle-chains",
    number: "02",
    name: "Motorcycle chains",
    label: "428 & 428H",
    tagline: "Strength in every link.",
    image: "/images/kayson/chain-detail.jpg",
    alt: "Close view of a K-TECH motorcycle chain and front sprocket",
    dark: false,
    description:
      "Explore the K-TECH motorcycle chain range, including 428 and 428H. Talk to our team about the applications and specifications your business needs.",
    details: [
      ["Product family", "Motorcycle drive chains"],
      ["Range listed", "428 / 428H"],
      ["Enquire about", "Applications, specifications and supply"],
    ],
  },
  {
    id: "motorcycle-sprockets",
    number: "03",
    name: "Motorcycle sprockets",
    label: "FRONT & REAR",
    tagline: "Precision for the road ahead.",
    image: "/images/kayson/sprocket-detail.jpg",
    alt: "Close view of a K-TECH rear motorcycle sprocket",
    dark: false,
    description:
      "Front and rear motorcycle sprockets for your product range. Share your application or drawings so we can discuss the details of your requirement.",
    details: [
      ["Product family", "Motorcycle sprockets"],
      ["Range", "Front & rear"],
      ["Enquire about", "Applications, dimensions and supply"],
    ],
  },
] as const;

export const benefits = [
  [
    "Precision manufacturing",
    "Manufactured with a focus on fit and consistent quality. The detail in each component is central to the K-TECH promise.",
  ],
  [
    "High tensile strength",
    "Durable materials are part of the K-TECH product approach. Discuss the strength requirements and specifications for your application with our team.",
  ],
  [
    "Factory grease lubrication",
    "Factory-applied lubrication supports smooth operation and helps reduce wear. Ask about the lubrication details for your selected chain.",
  ],
  [
    "Corrosion resistance",
    "Protection against corrosion is a consideration throughout the range. Talk to us about the finish and operating conditions your application requires.",
  ],
  [
    "Pre-tensioned chain",
    "Pre-tensioning is part of the chain preparation process, helping establish the chain before use. Product-specific details are available for discussion.",
  ],
  [
    "Four-side riveting",
    "Attention to riveting supports the integrity of the chain assembly. Share your product requirements to discuss the construction in detail.",
  ],
] as const;
