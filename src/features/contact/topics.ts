/**
 * Enquiry topics. Kept out of the client form module so server pages can read
 * the list itself rather than a client reference to it.
 */
export const CONTACT_TOPICS = [
  { value: "general", label: "A general question" },
  { value: "membership", label: "Membership" },
  { value: "event-access", label: "An adjustment for an event" },
  { value: "format", label: "A document in another format" },
  { value: "accessibility", label: "A problem using this website" },
  { value: "press", label: "Press and media" },
] as const;

export type ContactTopic = (typeof CONTACT_TOPICS)[number]["value"];
