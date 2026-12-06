export const company = {
  name: "Kayson Wheels India",
  brandLine: "Powered by Kayson Wheels India",
  phones: [
    { label: "+91 99150 00549", telephone: "+919915000549" },
    { label: "+91 89680 95777", telephone: "+918968095777" },
  ],
  email: "kaysoncycles@gmail.com",
  address: [
    "E-310, Phase IV-A, Focal Point",
    "Ludhiana – 141010, Punjab, India",
  ],
  mapsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=E-310%2C%20Phase%20IV-A%2C%20Focal%20Point%2C%20Ludhiana%2C%20Punjab%20141010%2C%20India",
  contactsConfirmed: true,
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

export const buyerQuestions = [
  [
    "What should I compare when choosing a chain manufacturer in India?",
    "Compare the chain series and specifications, manufacturing and testing approach, fitment support, and commercial supply terms. Ask for product-specific documentation and discuss your intended application with the manufacturer before deciding.",
  ],
  [
    "Where are K-TECH chains manufactured?",
    "K-TECH chains are manufactured by Kayson Wheels India in Ludhiana, Punjab, India. Our manufacturing approach combines fully automatic assembly with in-house testing and inspection.",
  ],
  [
    "Which chain and kit series can business buyers enquire about?",
    "The K-TECH chain range includes 420, 428, 428H, 10B and 8B. Chain and sprocket kits are offered in 420, 428 and 428H series, alongside front and rear motorcycle sprockets. Ask our team to confirm specifications and current supply options.",
  ],
  [
    "How can I become a K-TECH dealer or distributor?",
    "Contact Kayson Wheels India with your business name, market or territory, product interest and estimated quantities. Our team can discuss the range, pricing and supply requirements for your business.",
  ],
  [
    "Can Kayson discuss an OEM manufacturing requirement?",
    "Yes. Share your application, drawings or specifications and expected volumes through the OEM enquiry option. Our team will discuss the scope and suitability of the requirement with you.",
  ],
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
      "K-TECH chain and sprocket kits from Kayson Wheels India, Ludhiana. Explore our 420, 428 and 428H chain-kit range for motorcycle aftermarket dealers and distributors.",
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
      "Manufactured by Kayson Wheels India in Ludhiana, the K-TECH chain range covers 420, 428, 428H, 10B and 8B series. From motorcycle aftermarket requirements to other drive-chain applications, talk to our team about the right series and specifications for your business.",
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
      "Front and rear K-TECH motorcycle sprockets, manufactured by Kayson Wheels India in Ludhiana. Share your application or drawings so we can discuss specifications and supply for your product range.",
    details: [
      ["Product family", "Motorcycle sprockets"],
      ["Range", "Front & rear"],
      ["Enquire about", "Applications, dimensions and supply"],
    ],
  },
] as const;

export const productQuestions: Record<
  string,
  readonly (readonly [string, string])[]
> = {
  "chain-sprocket-kits": [
    [
      "Which K-TECH chain and sprocket kit series are available?",
      "The kit range covers 420, 428 and 428H series. Share the motorcycle model and application so our team can confirm the correct kit, fitment and supply options.",
    ],
    [
      "Can distributors enquire about bulk chain kit supply?",
      "Yes. Send your business details, territory, required kit series and estimated quantities to Kayson Wheels India. Pricing and supply arrangements are discussed directly with our team.",
    ],
    [
      "Where are K-TECH chain kits supplied from?",
      "K-TECH is powered by Kayson Wheels India, a chain and component manufacturer based in Ludhiana, Punjab, India. Contact our team for dealer, distributor and export supply enquiries.",
    ],
  ],
  "motorcycle-chains": [
    [
      "Which chain series does Kayson Wheels India manufacture?",
      "The K-TECH range includes 420, 428, 428H, 10B and 8B chains. Contact our Ludhiana team to confirm dimensions, application suitability and current supply options for your selected series.",
    ],
    [
      "How do I choose between 420, 428, 428H, 10B and 8B?",
      "A series code alone does not establish compatibility. Share your application, required dimensions, operating requirements and any drawings with our team before selecting or substituting a chain.",
    ],
    [
      "What information is useful for a wholesale chain enquiry?",
      "Include your business name, location, chain series, estimated quantity and application. For an OEM discussion, add the specifications or drawings you have and expected volumes.",
    ],
  ],
  "motorcycle-sprockets": [
    [
      "Does K-TECH offer front and rear motorcycle sprockets?",
      "Yes. The K-TECH range includes front and rear motorcycle sprockets. Share the application, dimensions or drawings so our team can discuss the correct specification.",
    ],
    [
      "Can I confirm motorcycle sprocket fitment before ordering?",
      "Contact Kayson Wheels India with the motorcycle model, chain series, required dimensions and any available drawing or reference. Our team will discuss fitment and specifications before supply is agreed.",
    ],
    [
      "How do I enquire about sprockets for my dealership?",
      "Use the product enquiry form with Motorcycle sprockets selected, or email kaysoncycles@gmail.com with your business, territory and estimated quantities.",
    ],
  ],
};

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
