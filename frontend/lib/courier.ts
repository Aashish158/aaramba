/** Single source of truth for Aarambha Courier's homepage content. */

export const contact = {
  address: "Kapanthole, Lalitpur, Nepal",
  hours: "Mon - Sat: 9:00 AM - 6:00 PM",
  phones: ["9801234567", "9801236780"] as const,
  email: "info@aarambhacourier.com",
  website: "www.aarambhacourier.com",
  whatsapp: "https://wa.me/9779801234567",
};

export interface NavLink { href: string; label: string }

/** Header + footer navigation. Anchors point at sections on the homepage;
 *  "/updates" is the existing blog route. */
export const NAV_LINKS: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/#services", label: "Services" },
  { href: "/#track", label: "Track Shipment" },
  { href: "/#coverage", label: "Branches" },
  { href: "/updates", label: "Blog / News" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact Us" },
];

export const SOCIALS = [
  { name: "Facebook", href: "https://facebook.com", icon: "facebook" },
  { name: "Instagram", href: "https://instagram.com", icon: "instagram" },
  { name: "LinkedIn", href: "https://linkedin.com", icon: "linkedin" },
  { name: "WhatsApp", href: contact.whatsapp, icon: "whatsapp" },
] as const;

export interface Service { id: string; title: string; desc: string; icon: "cube" | "pickup" | "cod" | "document" | "globe" }

export const SERVICES: Service[] = [
  { id: "domestic", title: "Domestic Courier", desc: "Fast and reliable delivery to all cities, towns & rural areas across Nepal.", icon: "cube" },
  { id: "pickup", title: "Pickup Service", desc: "We pick up from your location and deliver safely to the destination.", icon: "pickup" },
  { id: "cod", title: "Cash on Delivery", desc: "Collect payments from your customers with our secure COD service.", icon: "cod" },
  { id: "document", title: "Document Delivery", desc: "Secure and timely delivery of important documents and official papers.", icon: "document" },
  { id: "international", title: "International Courier", desc: "Worldwide delivery and customs clearance with global tracking support.", icon: "globe" },
];

export const STATS = [
  { value: 10000, suffix: "+", label: ["Parcels Delivered", "Every Day"], icon: "cube" },
  { value: 50000, suffix: "+", label: ["Happy", "Customers"], icon: "people" },
  { value: 77, suffix: "+", label: ["Districts", "Covered"], icon: "pin" },
  { value: 20, suffix: "+", label: ["Branches", "Across Nepal"], icon: "building" },
  { value: 1000, suffix: "+", label: ["Business", "Clients"], icon: "handshake" },
] as const;

export const COVERAGE_FEATURES = [
  "Doorstep Pickup Available",
  "Nationwide Delivery Network",
  "Real-Time Tracking & Updates",
  "Secure COD Management",
  "Business Logistics Support",
];

export interface NewsItem { slug: string; category: string; title: string; date: string; minutes: number; art: "warehouse" | "boxes" | "meeting" | "truck" }

export const NEWS: NewsItem[] = [
  { slug: "ecommerce-growth", category: "Industry News", title: "E-commerce Growth in Nepal: Opportunities for 2024", date: "2024-05-10", minutes: 5, art: "warehouse" },
  { slug: "pack-parcels", category: "Courier Tips", title: "How to Pack Your Parcels Safely for Delivery", date: "2024-05-08", minutes: 6, art: "boxes" },
  { slug: "reliable-logistics", category: "Business Insights", title: "Why Reliable Logistics is Important for Your Business", date: "2024-05-05", minutes: 6, art: "meeting" },
  { slug: "transport-regulations", category: "Transport Updates", title: "New Transport Regulations in Nepal – What You Need to Know", date: "2024-05-03", minutes: 4, art: "truck" },
];

export const FAQS = [
  { q: "How does COD settlement work?", a: "Once your customer pays on delivery, the collected amount is recorded in your vendor dashboard and settled to your bank account on the agreed settlement cycle, with a full statement for every payout." },
  { q: "How can I track my parcel?", a: "Enter your tracking number in the Track Your Shipment box at the top of this page. Vendors can also follow every parcel live from the vendor dashboard." },
  { q: "How long does delivery take?", a: "Within the Kathmandu Valley most parcels arrive the same or next day. Delivery to other cities and districts typically takes 2–5 working days depending on the route." },
  { q: "How do I register as a vendor?", a: "Choose Register as Vendor, fill in your business details and our team will verify your account. Once approved you can book pickups, manage COD and download reports." },
  { q: "Do you offer pickup service?", a: "Yes. Book a pickup and a rider collects the parcel from your doorstep or business location during working hours." },
  { q: "Do you deliver outside Nepal?", a: "Yes. Our international courier service delivers worldwide, including customs clearance support and global tracking." },
];

export const FOOTER_SERVICES = ["Domestic Courier", "Pickup Service", "Cash on Delivery", "Document Delivery", "International Courier", "Ecommerce Logistics"];
