export interface DonationNeed {
  id: string;
  orgId: string;
  orgName: string;
  item: string;
  quantity: number;
  unit: string;
  category: "food" | "clothing" | "hygiene" | "medical" | "shelter" | "misc";
  urgency: "high" | "medium" | "low";
  description: string;
  reason: string;
  address: string;
  lat: number;
  lng: number;
  postedDate: string;
  fulfillmentDeadline?: string;
  estimatedCost?: string;
  tags: string[];
  aiGenerated?: {
    whyThisHelps: string;
    impact: string;
  };
}

export const donationNeeds: DonationNeed[] = [
  {
    id: "need-1",
    orgId: "org-7",
    orgName: "Fresh Start Food Bank",
    item: "Canned Vegetables",
    quantity: 500,
    unit: "cans",
    category: "food",
    urgency: "high",
    description: "Urgently need canned vegetables (corn, green beans, mixed vegetables) to restock our pantry.",
    reason: "Our weekly food box program serves 200 families and we're running critically low on vegetables.",
    address: "123 Central Ave, Los Angeles, CA 90012",
    lat: 34.0545,
    lng: -118.2389,
    postedDate: "2025-01-20",
    fulfillmentDeadline: "2025-01-27",
    estimatedCost: "$200-300",
    tags: ["urgent", "food-pantry", "weekly-program", "families"],
    aiGenerated: {
      whyThisHelps: "Vegetables provide essential nutrients often missing from food-insecure diets. Canned vegetables have long shelf life and can serve families for weeks.",
      impact: "Will provide nutritious meals for 200 families this week, serving approximately 600 people including children."
    }
  },
  {
    id: "need-2",
    orgId: "org-4",
    orgName: "Clean Start Initiative",
    item: "Travel-Size Shampoo",
    quantity: 300,
    unit: "bottles",
    category: "hygiene",
    urgency: "high",
    description: "Need travel-size shampoo bottles for our mobile shower units and hygiene kit distribution.",
    reason: "We serve 80+ people daily through showers and distribute 100 hygiene kits weekly. Current supply depleted.",
    address: "321 Wilshire Blvd, Los Angeles, CA 90015",
    lat: 34.0498,
    lng: -118.2645,
    postedDate: "2025-01-21",
    fulfillmentDeadline: "2025-01-28",
    estimatedCost: "$150-200",
    tags: ["urgent", "hygiene", "daily-use", "mobile-services"],
    aiGenerated: {
      whyThisHelps: "Personal hygiene is crucial for health, dignity, and job interview success. Many experiencing homelessness lack access to basic shower supplies.",
      impact: "Will support 560+ shower visits per week and help maintain dignity and cleanliness for those seeking employment."
    }
  },
  {
    id: "need-3",
    orgId: "org-3",
    orgName: "Downtown Shelter Alliance",
    item: "Twin Size Blankets",
    quantity: 75,
    unit: "blankets",
    category: "shelter",
    urgency: "high",
    description: "New or gently used warm blankets for our 200-bed emergency shelter facility.",
    reason: "Many of our blankets are worn out and winter temperatures require warm bedding for all residents.",
    address: "890 Hope St, Los Angeles, CA 90014",
    lat: 34.0456,
    lng: -118.2589,
    postedDate: "2025-01-19",
    estimatedCost: "$400-600",
    tags: ["urgent", "shelter", "winter-need", "bedding"],
    aiGenerated: {
      whyThisHelps: "Warm blankets are essential for safe overnight shelter during winter months. Hypothermia is a real risk for those sleeping in cold conditions.",
      impact: "Will provide warmth and comfort for 75 shelter residents nightly, improving sleep quality and health outcomes."
    }
  },
  {
    id: "need-4",
    orgId: "org-1",
    orgName: "Hope Community Center",
    item: "Disposable Gloves",
    quantity: 10,
    unit: "boxes (100ct each)",
    category: "medical",
    urgency: "medium",
    description: "Nitrile or latex disposable gloves for our food service and medical clinic operations.",
    reason: "Health and safety protocols require gloves for meal preparation and basic medical care.",
    address: "1234 Main St, Los Angeles, CA 90012",
    lat: 34.0522,
    lng: -118.2437,
    postedDate: "2025-01-21",
    estimatedCost: "$80-120",
    tags: ["safety", "food-service", "medical", "ongoing-need"],
    aiGenerated: {
      whyThisHelps: "Proper food handling and basic medical care require disposable gloves to prevent disease transmission and maintain health standards.",
      impact: "Ensures safe food preparation for 200+ daily meals and supports basic health services for 50+ clients weekly."
    }
  },
  {
    id: "need-5",
    orgId: "org-2",
    orgName: "St. Mary's Outreach",
    item: "Men's Socks (New)",
    quantity: 200,
    unit: "pairs",
    category: "clothing",
    urgency: "medium",
    description: "New white or black crew socks in various sizes for our weekend distribution.",
    reason: "Socks are the most requested clothing item. Clean socks prevent blisters and foot infections.",
    address: "567 Oak Ave, Los Angeles, CA 90013",
    lat: 34.0489,
    lng: -118.2512,
    postedDate: "2025-01-20",
    estimatedCost: "$150-250",
    tags: ["clothing", "health", "most-requested", "dignity"],
    aiGenerated: {
      whyThisHelps: "Clean socks are critical for foot health, especially for those who walk long distances. Prevents infections, blisters, and serious complications.",
      impact: "Will provide foot protection and comfort for 200 individuals, reducing risk of infection and supporting mobility."
    }
  },
  {
    id: "need-6",
    orgId: "org-5",
    orgName: "Neighborhood Medical Clinic",
    item: "Reading Glasses",
    quantity: 50,
    unit: "pairs (various strengths)",
    category: "medical",
    urgency: "low",
    description: "Reading glasses in common strengths (+1.0 to +3.0) for vision assistance.",
    reason: "Many clients need reading glasses for job applications, reading medical info, and daily activities.",
    address: "445 Broadway, Los Angeles, CA 90013",
    lat: 34.0512,
    lng: -118.2423,
    postedDate: "2025-01-18",
    estimatedCost: "$100-200",
    tags: ["medical", "accessibility", "job-readiness", "quality-of-life"],
    aiGenerated: {
      whyThisHelps: "Vision assistance is essential for reading job applications, medical instructions, and accessing services. Often overlooked but critical need.",
      impact: "Will help 50 individuals read important documents, fill out forms, and improve their ability to access services and employment."
    }
  },
  {
    id: "need-7",
    orgId: "org-7",
    orgName: "Fresh Start Food Bank",
    item: "Peanut Butter (Bulk)",
    quantity: 40,
    unit: "large jars",
    category: "food",
    urgency: "high",
    description: "Large jars of peanut butter (protein source) for our daily meal service and food boxes.",
    reason: "Affordable protein source that doesn't require refrigeration. Essential for balanced nutrition.",
    address: "123 Central Ave, Los Angeles, CA 90012",
    lat: 34.0545,
    lng: -118.2389,
    postedDate: "2025-01-22",
    fulfillmentDeadline: "2025-01-29",
    estimatedCost: "$120-180",
    tags: ["urgent", "protein", "non-perishable", "nutrition"],
    aiGenerated: {
      whyThisHelps: "Peanut butter provides protein, healthy fats, and calories - crucial nutrients for food-insecure individuals. Shelf-stable and versatile.",
      impact: "Will provide protein-rich food for 400+ daily meals and 200 weekly food boxes, supporting nutritional needs."
    }
  },
  {
    id: "need-8",
    orgId: "org-4",
    orgName: "Clean Start Initiative",
    item: "Laundry Detergent (Pods)",
    quantity: 20,
    unit: "containers (50ct each)",
    category: "hygiene",
    urgency: "medium",
    description: "Laundry detergent pods for our free laundry service program.",
    reason: "We provide free laundry to 40 people daily. Pods are easy to use and prevent overuse of detergent.",
    address: "321 Wilshire Blvd, Los Angeles, CA 90015",
    lat: 34.0498,
    lng: -118.2645,
    postedDate: "2025-01-21",
    estimatedCost: "$200-300",
    tags: ["hygiene", "laundry", "daily-program", "dignity"],
    aiGenerated: {
      whyThisHelps: "Clean clothes are essential for job interviews, health, and self-esteem. Laundry access helps people maintain dignity and employment.",
      impact: "Will support 280+ loads of laundry per week, helping people maintain clean clothes for work and daily life."
    }
  },
  {
    id: "need-9",
    orgId: "org-1",
    orgName: "Hope Community Center",
    item: "Backpacks (Adult)",
    quantity: 30,
    unit: "backpacks",
    category: "misc",
    urgency: "low",
    description: "Durable adult-sized backpacks for individuals to carry their belongings safely.",
    reason: "Many clients carry all possessions with them. A quality backpack keeps items dry and organized.",
    address: "1234 Main St, Los Angeles, CA 90012",
    lat: 34.0522,
    lng: -118.2437,
    postedDate: "2025-01-19",
    estimatedCost: "$300-450",
    tags: ["storage", "mobility", "protection", "practical"],
    aiGenerated: {
      whyThisHelps: "A good backpack protects important documents, medications, and personal items from weather and theft. Essential for those without stable housing.",
      impact: "Will help 30 individuals safely carry and organize their belongings, protecting important documents and personal items."
    }
  },
  {
    id: "need-10",
    orgId: "org-3",
    orgName: "Downtown Shelter Alliance",
    item: "Toiletry Kits (Men's)",
    quantity: 100,
    unit: "kits",
    category: "hygiene",
    urgency: "high",
    description: "Complete toiletry kits with soap, shampoo, deodorant, toothbrush, toothpaste, and razor.",
    reason: "We provide hygiene kits to all new shelter residents. Currently out of stock.",
    address: "890 Hope St, Los Angeles, CA 90014",
    lat: 34.0456,
    lng: -118.2589,
    postedDate: "2025-01-22",
    fulfillmentDeadline: "2025-01-26",
    estimatedCost: "$400-600",
    tags: ["urgent", "hygiene", "new-residents", "shelter-intake"],
    aiGenerated: {
      whyThisHelps: "Basic hygiene supplies restore dignity and are often the first step toward stability. Clean appearance is crucial for job searching.",
      impact: "Will provide essential hygiene supplies for 100 new shelter residents, supporting their transition to stability."
    }
  },
  {
    id: "need-11",
    orgId: "org-5",
    orgName: "Neighborhood Medical Clinic",
    item: "First Aid Supplies",
    quantity: 1,
    unit: "bulk order",
    category: "medical",
    urgency: "medium",
    description: "Bandages, antibiotic ointment, gauze, medical tape, and antiseptic wipes for wound care.",
    reason: "We treat minor wounds, cuts, and infections daily. Need to restock our first aid supply.",
    address: "445 Broadway, Los Angeles, CA 90013",
    lat: 34.0512,
    lng: -118.2423,
    postedDate: "2025-01-20",
    estimatedCost: "$150-250",
    tags: ["medical", "wound-care", "daily-use", "health"],
    aiGenerated: {
      whyThisHelps: "Street living leads to cuts, scrapes, and infections. Proper wound care prevents serious complications and hospitalizations.",
      impact: "Will support treatment of 50+ patients weekly with minor wounds, preventing infections and serious health issues."
    }
  },
  {
    id: "need-12",
    orgId: "org-2",
    orgName: "St. Mary's Outreach",
    item: "Women's Underwear (New)",
    quantity: 100,
    unit: "packages",
    category: "clothing",
    urgency: "high",
    description: "New women's underwear in various sizes for our clothing distribution program.",
    reason: "One of the most needed but least donated items. Essential for health and dignity.",
    address: "567 Oak Ave, Los Angeles, CA 90013",
    lat: 34.0489,
    lng: -118.2512,
    postedDate: "2025-01-21",
    estimatedCost: "$200-350",
    tags: ["urgent", "womens-health", "dignity", "essential"],
    aiGenerated: {
      whyThisHelps: "Clean underwear is critical for health, hygiene, and dignity. Often overlooked but one of the most essential clothing needs.",
      impact: "Will provide essential undergarments for 100 women, supporting health, hygiene, and dignity."
    }
  },
  {
    id: "need-13",
    orgId: "org-6",
    orgName: "Second Chance Legal Aid",
    item: "Copy Paper (Reams)",
    quantity: 30,
    unit: "reams",
    category: "misc",
    urgency: "low",
    description: "White copy paper for printing legal documents, applications, and client paperwork.",
    reason: "We process hundreds of legal documents monthly for ID recovery and record expungement.",
    address: "778 Spring St, Los Angeles, CA 90012",
    lat: 34.0531,
    lng: -118.2478,
    postedDate: "2025-01-18",
    estimatedCost: "$120-180",
    tags: ["office-supplies", "legal-services", "ongoing-need"],
    aiGenerated: {
      whyThisHelps: "Legal documents and ID paperwork are essential for accessing services, housing, and employment. Paper supplies support these critical processes.",
      impact: "Will support processing of 200+ legal cases for ID recovery and record clearing, helping people rebuild their lives."
    }
  },
  {
    id: "need-14",
    orgId: "org-7",
    orgName: "Fresh Start Food Bank",
    item: "Instant Oatmeal Packets",
    quantity: 300,
    unit: "packets",
    category: "food",
    urgency: "medium",
    description: "Individual instant oatmeal packets (various flavors) for breakfast program.",
    reason: "Quick, nutritious breakfast option that can be prepared with just hot water.",
    address: "123 Central Ave, Los Angeles, CA 90012",
    lat: 34.0545,
    lng: -118.2389,
    postedDate: "2025-01-20",
    estimatedCost: "$90-150",
    tags: ["food", "breakfast", "easy-prep", "nutrition"],
    aiGenerated: {
      whyThisHelps: "Oatmeal provides filling, nutritious breakfast that's easy to prepare. Important for people with limited cooking access.",
      impact: "Will provide nutritious breakfasts for 300 people, supporting energy and health throughout the day."
    }
  },
  {
    id: "need-15",
    orgId: "org-4",
    orgName: "Clean Start Initiative",
    item: "Feminine Hygiene Products",
    quantity: 200,
    unit: "boxes/packages",
    category: "hygiene",
    urgency: "high",
    description: "Pads and tampons in variety pack for our hygiene kit distribution to women.",
    reason: "Critical health need for women. High demand, low donation rate.",
    address: "321 Wilshire Blvd, Los Angeles, CA 90015",
    lat: 34.0498,
    lng: -118.2645,
    postedDate: "2025-01-22",
    fulfillmentDeadline: "2025-01-28",
    estimatedCost: "$300-500",
    tags: ["urgent", "womens-health", "hygiene", "essential"],
    aiGenerated: {
      whyThisHelps: "Menstrual products are a basic health necessity that many women experiencing homelessness cannot afford. Essential for health and dignity.",
      impact: "Will provide critical hygiene supplies for 200 women, supporting health, dignity, and ability to work or attend interviews."
    }
  },
  {
    id: "need-16",
    orgId: "org-1",
    orgName: "Hope Community Center",
    item: "Coffee (Ground)",
    quantity: 20,
    unit: "large containers",
    category: "food",
    urgency: "medium",
    description: "Ground coffee for our daily meal service. Served with breakfast, lunch, and dinner.",
    reason: "Coffee is served at every meal. Current supply running low.",
    address: "1234 Main St, Los Angeles, CA 90012",
    lat: 34.0522,
    lng: -118.2437,
    postedDate: "2025-01-21",
    estimatedCost: "$100-180",
    tags: ["food", "beverages", "daily-meals", "comfort"],
    aiGenerated: {
      whyThisHelps: "Coffee provides warmth, comfort, and a sense of normalcy. Also provides social connection during communal meals.",
      impact: "Will serve coffee with 600+ meals daily, providing comfort and community connection."
    }
  },
  {
    id: "need-17",
    orgId: "org-3",
    orgName: "Downtown Shelter Alliance",
    item: "Pillows (Standard)",
    quantity: 50,
    unit: "pillows",
    category: "shelter",
    urgency: "medium",
    description: "New or gently used standard bed pillows for shelter residents.",
    reason: "Proper sleep support is important for health. Many of our pillows are worn out.",
    address: "890 Hope St, Los Angeles, CA 90014",
    lat: 34.0456,
    lng: -118.2589,
    postedDate: "2025-01-20",
    estimatedCost: "$150-300",
    tags: ["shelter", "bedding", "sleep-health", "comfort"],
    aiGenerated: {
      whyThisHelps: "Quality sleep is essential for physical and mental health. Proper pillows reduce neck pain and improve sleep quality.",
      impact: "Will provide better sleep support for 50 shelter residents, improving rest quality and overall health."
    }
  },
  {
    id: "need-18",
    orgId: "org-5",
    orgName: "Neighborhood Medical Clinic",
    item: "Over-the-Counter Pain Relief",
    quantity: 40,
    unit: "bottles (100ct each)",
    category: "medical",
    urgency: "medium",
    description: "Acetaminophen and ibuprofen for pain management (headaches, body aches, minor pain).",
    reason: "We distribute OTC pain relief to patients daily. High demand for this basic medication.",
    address: "445 Broadway, Los Angeles, CA 90013",
    lat: 34.0512,
    lng: -118.2423,
    postedDate: "2025-01-19",
    estimatedCost: "$200-300",
    tags: ["medical", "pain-management", "otc", "daily-need"],
    aiGenerated: {
      whyThisHelps: "Pain management improves quality of life and ability to function. Basic pain relief is often unaffordable for those without insurance.",
      impact: "Will provide pain relief for 400+ patients monthly, improving comfort and daily functioning."
    }
  },
  {
    id: "need-19",
    orgId: "org-2",
    orgName: "St. Mary's Outreach",
    item: "Reusable Water Bottles",
    quantity: 75,
    unit: "bottles",
    category: "misc",
    urgency: "low",
    description: "Durable reusable water bottles to help people stay hydrated throughout the day.",
    reason: "Hydration is critical, especially for those spending time outside. Reduces plastic waste.",
    address: "567 Oak Ave, Los Angeles, CA 90013",
    lat: 34.0489,
    lng: -118.2512,
    postedDate: "2025-01-18",
    estimatedCost: "$150-250",
    tags: ["hydration", "health", "sustainability", "practical"],
    aiGenerated: {
      whyThisHelps: "Staying hydrated prevents health issues and heat-related illness. Reusable bottles support environmental sustainability and daily hydration.",
      impact: "Will provide hydration solution for 75 individuals, supporting health and reducing single-use plastic waste."
    }
  },
  {
    id: "need-20",
    orgId: "org-6",
    orgName: "Second Chance Legal Aid",
    item: "Bus Passes (Monthly)",
    quantity: 25,
    unit: "passes",
    category: "misc",
    urgency: "high",
    description: "Monthly metro bus passes for clients attending court dates, job interviews, and appointments.",
    reason: "Transportation is the #1 barrier to accessing services and employment. Clients miss critical appointments.",
    address: "778 Spring St, Los Angeles, CA 90012",
    lat: 34.0531,
    lng: -118.2478,
    postedDate: "2025-01-22",
    fulfillmentDeadline: "2025-02-01",
    estimatedCost: "$250-400",
    tags: ["urgent", "transportation", "employment", "access"],
    aiGenerated: {
      whyThisHelps: "Transportation enables access to legal services, job interviews, medical appointments, and housing applications. Critical for breaking cycle of homelessness.",
      impact: "Will enable 25 individuals to attend court dates, job interviews, and appointments, directly supporting their path to stability."
    }
  },
  {
    id: "need-21",
    orgId: "org-7",
    orgName: "Fresh Start Food Bank",
    item: "Canned Protein (Tuna, Chicken)",
    quantity: 300,
    unit: "cans",
    category: "food",
    urgency: "high",
    description: "Canned tuna and chicken for protein in our food boxes and meal prep.",
    reason: "Protein is expensive and often lacking in food-insecure diets. Canned protein is shelf-stable.",
    address: "123 Central Ave, Los Angeles, CA 90012",
    lat: 34.0545,
    lng: -118.2389,
    postedDate: "2025-01-21",
    fulfillmentDeadline: "2025-01-28",
    estimatedCost: "$250-400",
    tags: ["urgent", "protein", "nutrition", "shelf-stable"],
    aiGenerated: {
      whyThisHelps: "Protein is essential for health, energy, and healing. Canned options provide affordable, shelf-stable nutrition for food boxes.",
      impact: "Will provide protein for 600+ meals and 200 weekly food boxes, supporting nutritional health."
    }
  },
  {
    id: "need-22",
    orgId: "org-1",
    orgName: "Hope Community Center",
    item: "Hand Warmers (Disposable)",
    quantity: 200,
    unit: "pairs",
    category: "shelter",
    urgency: "medium",
    description: "Disposable hand warmer packets for people sleeping outdoors in cold weather.",
    reason: "Winter temperatures drop significantly at night. Hand warmers prevent frostbite.",
    address: "1234 Main St, Los Angeles, CA 90012",
    lat: 34.0522,
    lng: -118.2437,
    postedDate: "2025-01-20",
    estimatedCost: "$100-200",
    tags: ["winter", "safety", "outdoor", "warmth"],
    aiGenerated: {
      whyThisHelps: "Hand warmers provide critical warmth during cold nights, preventing frostbite and hypothermia for those sleeping outside.",
      impact: "Will provide warmth for 200 individuals on cold nights, preventing cold-related injuries."
    }
  },
  {
    id: "need-23",
    orgId: "org-4",
    orgName: "Clean Start Initiative",
    item: "Bath Towels",
    quantity: 100,
    unit: "towels",
    category: "hygiene",
    urgency: "medium",
    description: "Standard bath towels for our mobile shower program. New or gently used acceptable.",
    reason: "Towels wear out quickly with daily use and frequent washing. Need regular replacement.",
    address: "321 Wilshire Blvd, Los Angeles, CA 90015",
    lat: 34.0498,
    lng: -118.2645,
    postedDate: "2025-01-19",
    estimatedCost: "$200-400",
    tags: ["hygiene", "showers", "daily-use", "replacement"],
    aiGenerated: {
      whyThisHelps: "Clean towels are essential for shower programs. Proper drying prevents skin issues and maintains dignity.",
      impact: "Will support 560+ shower visits weekly, ensuring clean towels for all participants."
    }
  },
  {
    id: "need-24",
    orgId: "org-3",
    orgName: "Downtown Shelter Alliance",
    item: "AA/AAA Batteries",
    quantity: 50,
    unit: "packs (4-8ct each)",
    category: "misc",
    urgency: "low",
    description: "Batteries for flashlights, radios, and small devices used by shelter residents.",
    reason: "Many residents have battery-powered devices for safety and staying connected.",
    address: "890 Hope St, Los Angeles, CA 90014",
    lat: 34.0456,
    lng: -118.2589,
    postedDate: "2025-01-18",
    estimatedCost: "$75-150",
    tags: ["practical", "safety", "devices", "ongoing-need"],
    aiGenerated: {
      whyThisHelps: "Flashlights and radios are important for safety, especially for those spending time outside. Batteries keep these critical devices working.",
      impact: "Will power flashlights and devices for 50+ individuals, supporting safety and communication."
    }
  },
  {
    id: "need-25",
    orgId: "org-5",
    orgName: "Neighborhood Medical Clinic",
    item: "Reading Materials (Magazines, Books)",
    quantity: 100,
    unit: "items",
    category: "misc",
    urgency: "low",
    description: "Magazines, paperback books, and puzzles for our waiting room and patient comfort.",
    reason: "Wait times can be long. Reading materials provide comfort and distraction.",
    address: "445 Broadway, Los Angeles, CA 90013",
    lat: 34.0512,
    lng: -118.2423,
    postedDate: "2025-01-17",
    estimatedCost: "$0-50",
    tags: ["comfort", "waiting-room", "quality-of-life", "entertainment"],
    aiGenerated: {
      whyThisHelps: "Reading materials provide mental stimulation, reduce stress during long waits, and offer a sense of normalcy.",
      impact: "Will improve waiting room experience for 50+ daily patients, reducing stress and providing comfort."
    }
  }
];
