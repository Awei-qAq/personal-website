export const site = {
  name: "Wei Chen",
  role: "Photographer",
  email: "hello@weichen.studio",
  tagline: "Portraits, places, and the quiet in between.",
  intro:
    "I photograph people and the environments that hold them — natural light, unhurried sessions, images meant to be lived with.",
  about: [
    "Based between city streets and open landscapes, I work with individuals, couples, and small brands who want photographs that feel honest rather than staged.",
    "Sessions are collaborative and calm. We take time, follow the light, and leave room for what unfolds.",
  ],
} as const

export type WorkItem = {
  src: string
  alt: string
  title: string
  category: string
  span?: "tall" | "wide" | "default"
}

export const works: WorkItem[] = [
  {
    src: "/images/portrait-1.jpg",
    alt: "Placeholder portrait in soft window light",
    title: "Window light",
    category: "Portrait",
    span: "tall",
  },
  {
    src: "/images/landscape-1.jpg",
    alt: "Placeholder mountain landscape at dusk",
    title: "High ridge",
    category: "Landscape",
    span: "wide",
  },
  {
    src: "/images/street-1.jpg",
    alt: "Placeholder city street at dusk",
    title: "Blue hour",
    category: "Street",
  },
  {
    src: "/images/portrait-2.jpg",
    alt: "Placeholder close portrait",
    title: "Still",
    category: "Portrait",
  },
  {
    src: "/images/detail-1.jpg",
    alt: "Placeholder photographic detail study",
    title: "Hands & film",
    category: "Detail",
    span: "tall",
  },
  {
    src: "/images/landscape-2.jpg",
    alt: "Placeholder forest landscape",
    title: "After rain",
    category: "Landscape",
    span: "wide",
  },
]

export type PricingTier = {
  name: string
  price: string
  description: string
  includes: string[]
  featured?: boolean
}

export const pricing: PricingTier[] = [
  {
    name: "Portrait",
    price: "¥1,800",
    description: "A focused session for individuals or couples.",
    includes: [
      "90-minute session",
      "One location",
      "25 edited images",
      "Online gallery within 10 days",
    ],
  },
  {
    name: "Story",
    price: "¥3,200",
    description: "More time and coverage for a fuller narrative.",
    includes: [
      "3-hour session",
      "Up to two locations",
      "50 edited images",
      "Print-ready files",
    ],
    featured: true,
  },
  {
    name: "Day",
    price: "¥5,800",
    description: "A full day for brands, travel, or extended stories.",
    includes: [
      "Up to 8 hours",
      "Multiple locations",
      "100 edited images",
      "Usage license for web & social",
    ],
  },
]
