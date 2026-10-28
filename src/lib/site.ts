/**
 * Information architecture.
 *
 * The order is the order an employer meets the network in: what it is, how to
 * join, what it does, what it gives you, where to meet it, what it is saying,
 * and what it has actually achieved. Contact closes every page rather than
 * competing for a nav slot.
 */
export const NAV = [
  { href: "/about", label: "About", description: "Who the network is and how it is run" },
  { href: "/membership", label: "Membership", description: "Why join, what it costs you, how to apply" },
  { href: "/our-work", label: "Our work", description: "Programmes, advocacy and case studies" },
  { href: "/resources", label: "Resources", description: "Toolkits, guides and policy documents" },
  { href: "/events", label: "Events", description: "Forums, trainings and clinics" },
  { href: "/news", label: "News", description: "Updates, member stories and statements" },
  { href: "/impact", label: "Impact", description: "Performance and learning dashboard" },
] as const;

export const SITE = {
  name: "Kenya Business and Disability Network",
  shortName: "KBDN",
  tagline: "Employers working together so disability is no barrier to work in Kenya.",
  email: "secretariat@example.or.ke",
  phone: "+254 20 000 0000",
  address: "Secretariat, Nairobi, Kenya",
} as const;
