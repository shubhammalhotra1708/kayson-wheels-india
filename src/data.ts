export const company = {
  name: "Kayson Wheels India",
  brandLine: "Powered by Kayson Wheels India",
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
  team?: { image: string; alt: string };
} = {
  logo: "/images/kayson/ktech-logo.jpg",
  hero: { poster: "/images/kayson/chain-kit.jpg", isFactory: false },
  manufacturing: {
    image: "/images/kayson/sprocket-detail.jpg",
    isFactory: false,
  },
};

export const exhibition = { enabled: true, label: "Let’s meet in February." };

export const navigation = [
  ["/range", "Our products"],
  ["/manufacturing", "Quality & testing"],
  ["/why-ktech", "Why K-TECH"],
  ["/company", "About us"],
] as const;

// Interim client copy approved for this review draft; see docs/CONTENT-SOURCES.md.
export const trustFigures = [
  ["50 lakh+", "Chains sold"],
  ["40+", "Years of trust"],
] as const;

export const qualityChecks = [
  [
    "Breaking-load testing",
    "Checking chain strength under controlled loads to assess its performance and consistency.",
  ],
  [
    "Chain-length measurement",
    "Measuring chain length to check dimensional consistency and support the right fit for the application.",
  ],
  [
    "Case-depth analysis",
    "Examining the depth of the hardened layer as part of our heat-treatment quality checks.",
  ],
  [
    "Final inspection",
    "Reviewing the finished chain for assembly, finish and overall product quality before packing.",
  ],
  [
    "Pre-dispatch verification",
    "A final check of the product and packing before the order leaves our floor.",
  ],
] as const;

export const founderMessage = {
  paragraphs: [
    "We believe lasting partnerships begin with a product you can trust. Our journey in chain and component manufacturing has always been guided by attention to quality, practical engineering and the needs of the businesses we serve.",
    "With K-TECH, we carry that commitment forward: dependable products, competitive pricing and a long-term approach to working with our distributors and manufacturing partners.",
  ],
};

export const products = [
  {
    id: "chain-sprocket-kits",
    number: "01",
    name: "Chain & sprocket kits",
    label: "420 / 428 / 428H",
    seriesLabel: "Kit series",
    series: ["420", "428", "428H"],
    tagline: "Dependable performance, together.",
    image: "/images/kayson/packaging-crop.jpg",
    alt: "Original black, red and silver K-TECH chain and sprocket kit packaging",
    dark: true,
    description:
      "Chain and sprockets, brought together under the K-TECH name. Explore our 420, 428 and 428H chain-kit range for the motorcycle aftermarket, powered by Kayson Wheels India.",
    details: [
      ["Product family", "Motorcycle chain & sprocket kits"],
      ["Kit series", "420 / 428 / 428H"],
      ["Brand", "K-TECH"],
      ["Enquire about", "Applications, fitments and supply requirements"],
    ],
  },
  {
    id: "motorcycle-chains",
    number: "02",
    name: "Chains",
    label: "420 / 428 / 428H / 10B / 8B",
    seriesLabel: "Chain series",
    series: ["420", "428", "428H", "10B", "8B"],
    tagline: "Strength in every link.",
    image: "/images/kayson/chain-detail.jpg",
    alt: "Close view of a K-TECH motorcycle chain and front sprocket",
    dark: false,
    description:
      "Explore K-TECH chains in 420, 428, 428H, 10B and 8B series. From motorcycle aftermarket requirements to other drive-chain applications, talk to our team about the right series and specifications for your business.",
    details: [
      ["Product family", "K-TECH drive chains"],
      ["Chain series", "420 / 428 / 428H / 10B / 8B"],
      ["Enquire about", "Applications, specifications and supply"],
    ],
  },
  {
    id: "motorcycle-sprockets",
    number: "03",
    name: "Motorcycle sprockets",
    label: "FRONT & REAR",
    seriesLabel: "Sprocket range",
    series: ["Front", "Rear"],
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
    "Premium, fully automatic manufacturing",
    "Precision-led manufacturing and fully automatic assembly bring consistency to every stage of the K-TECH chain-making process.",
  ],
  [
    "Pre-tensioned chains",
    "Pre-tensioning helps settle the chain assembly before it reaches your application, supporting consistent performance from the start.",
  ],
  [
    "High tensile strength",
    "Built for strength and dependable power transmission. Materials, manufacturing and testing work together to support the demands of everyday use.",
  ],
  [
    "Four-side riveting",
    "Four-side riveting secures the chain assembly with attention to joint integrity and consistent construction.",
  ],
  [
    "Grease-lubricated chains",
    "Factory-applied grease supports smooth movement between chain components and helps reduce friction and wear.",
  ],
  [
    "Corrosion resistance",
    "A considered finish helps protect chain components against corrosion. Discuss the finish and operating conditions for your selected product with our team.",
  ],
] as const;
