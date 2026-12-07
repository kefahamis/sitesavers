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
  /** Text and WhatsApp line, so Deaf and hard-of-hearing visitors never depend on a voice call. Sample number. */
  sms: "+254 700 000 000",
  whatsapp: "254700000000",
  address: "Secretariat, Nairobi, Kenya",
} as const;

/**
 * Pages outside the main navigation. The site map reads this list, so a page
 * added here is always reachable a second way (WCAG 2.4.5).
 */
export const MORE_PAGES = [
  { href: "/", label: "Home", description: "What the network is, with the latest figures, events and news" },
  { href: "/easy-read", label: "Easy Read", description: "The network and how to join, in short sentences with pictures" },
  { href: "/partners", label: "Partners and stakeholders", description: "Who the network works with, and what each partner does" },
  { href: "/our-work#case-studies", label: "Member case studies", description: "What three members changed, and what happened" },
  { href: "/opportunities", label: "Opportunities", description: "Internships, jobs and mentoring offered by member employers" },
  { href: "/self-assessment", label: "Employer self-assessment", description: "A disability-inclusion check you can do in about 15 minutes" },
  { href: "/search", label: "Search", description: "Find a page, resource, event, article or term by typing what you need" },
  { href: "/glossary", label: "Glossary", description: "Disability-inclusion and reporting terms, in plain language" },
  { href: "/contact", label: "Contact", description: "Write, text, WhatsApp or call the secretariat, or ask for a KSL video call" },
  { href: "/accessibility", label: "Accessibility statement", description: "How this site is built and tested, and how to report a problem" },
  { href: "/privacy", label: "Privacy and cookies", description: "What this site collects, why, and how long it is kept" },
] as const;
