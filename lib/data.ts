// Static content that does not change between languages.
// Translated copy lives in messages/*.json and is matched to these entries by index.

export type Doctor = {
  id: string;
  name: string;
  role: string;
  specialty: Specialty;
  image: string;
};

export type Specialty =
  | "general-dentistry"
  | "orthodontics"
  | "prosthodontics"
  | "endodontics"
  | "oral-surgery"
  | "neurology"
  | "longevity";

export const DOCTORS: Doctor[] = [
  {
    id: "1",
    name: "Dr. Mudathir Bakhit",
    role: "Implantology and General Dentistry",
    specialty: "general-dentistry",
    image: "/dr-mudathir-bakhit.jpg",
  },
  {
    id: "2",
    name: "Dr. Mada Jeshi",
    role: "Specialist in Orthodontics",
    specialty: "orthodontics",
    image: "/dr-mada-jeshi.jpg",
  },
  {
    id: "3",
    name: "Dr. Housain Ayman Oraij",
    role: "Longevity-Focused Physician",
    specialty: "longevity",
    image: "/dr-housain-oraij.jpg",
  },
  {
    id: "4",
    name: "Dr. Mohammad Al-Khater",
    role: "Experienced Dentist",
    specialty: "general-dentistry",
    image: "/dr-mohammad-al-khater.jpg",
  },
  {
    id: "5",
    name: "Dr. Tawfiq Kamaleldin Ahmed Khalil",
    role: "Neurology Specialist",
    specialty: "neurology",
    image: "/dr-tawfiq-khalil.jpg",
  },
  {
    id: "6",
    name: "Dr. Rasha Haddad",
    role: "Specialist Prosthodontist",
    specialty: "prosthodontics",
    image: "/dr-rasha-haddad.jpg",
  },
  {
    id: "7",
    name: "Prof. Farzin Sarkarat",
    role: "Consultant Oral & Maxillofacial Surgeon",
    specialty: "oral-surgery",
    image: "/prof-farzin-sarkarat.jpg",
  },
  {
    id: "8",
    name: "Dr. Moawiah Fawwaz",
    role: "Specialist Endodontics",
    specialty: "endodontics",
    image: "/dr-moawiah-fawwaz.jpg",
  },
];

export type ServiceIconType = "heart" | "sparkle" | "shield";

/** Home page services, matched to `services.items` in the messages. */
export const SERVICES: { id: string; iconType: ServiceIconType }[] = [
  { id: "oral-maxillofacial", iconType: "heart" },
  { id: "neurology", iconType: "sparkle" },
  { id: "longevity", iconType: "shield" },
];

/** Services page icons, matched to `services.pageItems` in the messages. */
export const SERVICE_PAGE_ICONS = [
  "/endodontics-icon.svg",
  "/oral-maxillofacial-icon.svg",
  "/prosthodontist-icon.svg",
  "/orthodontics-icon.svg",
  "/implant-dentistry-icon.svg",
  "/experienced-dentist-icon.svg",
  "/neurology-icon.svg",
  "/longevity-icon.svg",
];

export type StatIconType = "check-circle" | "star" | "globe" | "medal";

/** Matched to `stats.items` in the messages. */
export const STATS: { id: string; iconType: StatIconType }[] = [
  { id: "1", iconType: "check-circle" },
  { id: "2", iconType: "star" },
  { id: "3", iconType: "globe" },
  { id: "4", iconType: "medal" },
];

/** Matched to `clinics.items` in the messages (only the first location is shown). */
export const CLINICS = [
  {
    id: "dubai",
    phone: "Tel: 0500 000 00",
    mapHref: "https://maps.app.goo.gl/3SpHVc53fSWtqqSG7",
  },
];

/** Matched to `testimonials.items` in the messages. */
export const TESTIMONIALS = [
  { id: "1", rating: 5 },
  { id: "2", rating: 5 },
  { id: "3", rating: 5 },
];
