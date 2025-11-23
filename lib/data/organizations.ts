export interface Organization {
  id: string;
  name: string;
  type: string;
  address: string;
  lat: number;
  lng: number;
  phone: string;
  verified: boolean;
  verifiedDate?: string;
  description: string;
  website?: string;
}

export const organizations: Organization[] = [
  {
    id: "org-1",
    name: "Hope Community Center",
    type: "Community Center",
    address: "1234 Main St, Los Angeles, CA 90012",
    lat: 34.0522,
    lng: -118.2437,
    phone: "(323) 555-0100",
    verified: true,
    verifiedDate: "2025-01-15",
    description: "Providing food, shelter referrals, and support services to our community members in need.",
    website: "https://hopecenter.org"
  },
  {
    id: "org-2",
    name: "St. Mary's Outreach",
    type: "Religious Organization",
    address: "567 Oak Ave, Los Angeles, CA 90013",
    lat: 34.0489,
    lng: -118.2512,
    phone: "(323) 555-0200",
    verified: true,
    verifiedDate: "2025-01-10",
    description: "Faith-based organization offering meals, clothing, and spiritual support.",
    website: "https://stmarysoutreach.org"
  },
  {
    id: "org-3",
    name: "Downtown Shelter Alliance",
    type: "Emergency Shelter",
    address: "890 Hope St, Los Angeles, CA 90014",
    lat: 34.0456,
    lng: -118.2589,
    phone: "(323) 555-0300",
    verified: true,
    verifiedDate: "2025-01-12",
    description: "Emergency shelter services with 200 beds, medical care, and job placement assistance."
  },
  {
    id: "org-4",
    name: "Clean Start Initiative",
    type: "Hygiene Services",
    address: "321 Wilshire Blvd, Los Angeles, CA 90015",
    lat: 34.0498,
    lng: -118.2645,
    phone: "(323) 555-0400",
    verified: true,
    verifiedDate: "2025-01-18",
    description: "Mobile showers, laundry services, and hygiene kits for those experiencing homelessness.",
    website: "https://cleanstartla.org"
  },
  {
    id: "org-5",
    name: "Neighborhood Medical Clinic",
    type: "Healthcare",
    address: "445 Broadway, Los Angeles, CA 90013",
    lat: 34.0512,
    lng: -118.2423,
    phone: "(323) 555-0500",
    verified: true,
    verifiedDate: "2025-01-08",
    description: "Free medical and dental services, mental health counseling, and prescription assistance."
  },
  {
    id: "org-6",
    name: "Second Chance Legal Aid",
    type: "Legal Services",
    address: "778 Spring St, Los Angeles, CA 90012",
    lat: 34.0531,
    lng: -118.2478,
    phone: "(323) 555-0600",
    verified: true,
    verifiedDate: "2025-01-20",
    description: "Free legal assistance for ID recovery, record expungement, and housing rights."
  },
  {
    id: "org-7",
    name: "Fresh Start Food Bank",
    type: "Food Bank",
    address: "123 Central Ave, Los Angeles, CA 90012",
    lat: 34.0545,
    lng: -118.2389,
    phone: "(323) 555-0700",
    verified: true,
    verifiedDate: "2025-01-05",
    description: "Daily hot meals and weekly food boxes. Serving 500+ community members daily.",
    website: "https://freshstartfoodbank.org"
  }
];
