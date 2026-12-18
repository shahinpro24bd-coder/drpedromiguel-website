/** Browser-only storage for the admin panel (no server needed). */

export type ContactInfo = {
  doctor: string;
  title: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  hours: string;
  instagram: string;
  facebook: string;
};
export type Service = { id: string; name: string; description: string };
export type Faq = { id: string; question: string; answer: string };
export type AppointmentRequest = {
  id: string;
  name: string;
  phone: string;
  date: string;
  message: string;
  page: string;
  createdAt: number;
  read: boolean;
};
export type Account = { username: string; password: string };

export const KEYS = {
  contact: "site_admin_contact_v1",
  services: "site_admin_services_v1",
  faqs: "site_admin_faqs_v1",
  requests: "site_admin_requests_v1",
  account: "site_admin_account_v1",
} as const;

export const DEFAULT_CONTACT: ContactInfo = {
  doctor: "Dr. Pedro Miguel",
  title: "General Dentist, DMD",
  phone: "+1 954-372-3940",
  whatsapp: "+1 954-372-3940",
  email: "",
  address: "",
  hours: "",
  instagram: "https://www.instagram.com/dr.pedromigueldmd/",
  facebook: "",
};

const SERVICE_NAMES = [
  "Dental Implants",
  "All-on-X Full-Arch Restoration",
  "Bone Grafting",
  "Smile Design & Veneers",
  "Crowns &amp; Bridges",
  "Hybrid Prosthesis Repair",
  "Fixed & Removable Prostheses",
  "Wisdom Tooth Extraction",
  "Root Canal Therapy",
  "Gum Health & Periodontal Care",
];
export const DEFAULT_SERVICES: Service[] = SERVICE_NAMES.map((name, i) => ({
  id: `s${i + 1}`,
  name,
  description: "",
}));

export const DEFAULT_FAQS: Faq[] = [
  {
    id: "f1",
    question: "How do I book a consultation with Dr. Pedro Miguel?",
    answer: "Fill in the appointment form or message us on WhatsApp and we will confirm a time.",
  },
  {
    id: "f2",
    question: "What happens during the first consultation?",
    answer: "Dr. Pedro listens to your goals, examines your teeth and gums, reviews your X-rays and explains your options honestly — no pressure.",
  },
  {
    id: "f3",
    question: "I was told I cannot get implants because of bone loss. Is that true?",
    answer: "In many cases implants are still possible with a bone graft. Dr. Pedro evaluates your case and explains what is truly possible.",
  },
];

export const DEFAULT_ACCOUNT: Account = { username: "admin", password: "admin123" };

export function load<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function save<T>(key: string, value: T) {
  window.localStorage.setItem(key, JSON.stringify(value));
}

export function newId() {
  return Math.random().toString(36).slice(2, 10);
}
