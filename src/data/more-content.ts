/**
 * Sample content for the pages added to close the accessibility and ToR gaps:
 * online versions of resources, case studies, partners, opportunities and the
 * glossary. Employers named here are the invented members from content.ts; no
 * real employer appears in written data. In delivery these are CMS content types.
 */

export interface OnlineSection {
  heading: string;
  points: string[];
}

/**
 * The online (HTML) version of each resource: the same content as the download,
 * readable by any screen reader, at any zoom, on any phone, without opening a
 * file. Sample outlines.
 */
export const RESOURCE_ONLINE: Record<string, OnlineSection[]> = {
  r1: [
    { heading: "Before you advertise", points: ["List what the job needs done, not how it has always been done.", "Remove requirements that are not essential, such as a driving licence for a desk role.", "Say in the advert that adjustments are available at every stage, and how to ask."] },
    { heading: "Shortlisting", points: ["Score against the essential criteria only.", "Treat gaps in employment neutrally; ask about them only if relevant to the role."] },
    { heading: "Interviews", points: ["Ask every candidate what would help them do their best, not only disabled candidates.", "Offer formats: in person, video, phone, written answers or a work trial.", "Send questions in advance when a candidate asks."] },
    { heading: "Onboarding", points: ["Agree adjustments before the first day, in writing.", "Name one person the new starter can go to about adjustments.", "Review the adjustments after the first month."] },
  ],
  r2: [
    { heading: "What a request looks like", points: ["It can be spoken or written, formal or informal. It does not need to use the word 'adjustment'.", "The person does not need to disclose a diagnosis, only what would help."] },
    { heading: "Who decides", points: ["The line manager, with human resources support, within ten working days.", "A refusal is reviewed by someone more senior, with reasons in writing."] },
    { heading: "The eight adjustments members use most", points: ["Flexible hours", "Screen-reader or magnification software", "Kenyan Sign Language interpretation for meetings", "A quieter workspace", "Changed duties", "Accessible parking", "Written instructions alongside spoken ones", "Time off for treatment"] },
  ],
  r3: [
    { heading: "Who the law applies to", points: ["All employers in Kenya, public and private.", "Some reporting duties apply only above a staff threshold."] },
    { heading: "What employers must do", points: ["Not discriminate in recruitment, pay, promotion or training.", "Make reasonable adjustments.", "Make workplaces accessible over time."] },
    { heading: "Where to get help", points: ["The National Council for Persons with Disabilities.", "The network secretariat, for members."] },
  ],
  r4: [
    { heading: "How to use the checklist", points: ["Walk the route a visitor or employee takes, from the gate to the desk.", "Score each item: in place, partly, or not yet.", "Fix the items that block entry first."] },
    { heading: "Areas covered", points: ["Approach and parking", "Entrances and doors", "Lifts and stairs", "Washrooms", "Signage and wayfinding", "Emergency evacuation", "Digital systems and websites"] },
  ],
  r5: [
    { heading: "Headline findings", points: ["Members reported 146 placements of persons with disabilities against a target of 250.", "Most adjustments cost less than KES 10,000.", "The biggest barrier members report is inaccessible recruitment, not cost."] },
    { heading: "How the survey was done", points: ["All member employers were invited; results are published only as totals.", "No information about any individual employee was asked."] },
  ],
  r6: [
    { heading: "Wording that screens people out", points: ["'Must be physically fit' for an office role.", "'Excellent eyesight required' where software can magnify.", "'Must have a driving licence' where the job involves no driving."] },
    { heading: "Better wording", points: ["Describe the task: 'lift boxes of up to 10 kg, with equipment available'.", "Say adjustments are welcome, and name a contact."] },
  ],
  r7: [
    { heading: "Images", points: ["Write alt text that says what the image shows and why it is there.", "Never state or guess whether a person pictured is disabled."] },
    { heading: "Video", points: ["Caption every video, and check the captions by hand.", "Publish a transcript.", "Add Kenyan Sign Language for key messages."] },
    { heading: "Documents", points: ["Use real headings and lists.", "Check reading order before exporting to PDF.", "Publish an online version alongside every PDF."] },
    { heading: "Language", points: ["Say 'persons with disabilities' or follow how people describe themselves.", "Avoid 'suffers from', 'wheelchair-bound' and 'normal'."] },
  ],
  r8: [
    { heading: "Transcript (extract)", points: ["Moderator: What made you start supported employment?", "First panellist: We had roles we could not fill and candidates we were turning away. A job coach changed that.", "Second panellist: The first thing we changed was the application. We replaced a timed online test with a paid work trial.", "Third panellist: Budget for the coach from the start. It is not an extra; it is how the role works."] },
  ],
  r9: [
    { heading: "The one-page structure", points: ["What we committed to", "What we did this quarter", "Five indicators, with last year's figure beside each", "What is blocking progress", "The decision we need from the board"] },
  ],
  r10: [
    { heading: "Everyday practice", points: ["Speak to the customer, not to their companion or interpreter.", "Ask before helping, and accept the answer.", "Introduce yourself to a blind customer, and say when you are leaving.", "Face a Deaf customer when speaking, and keep paper and a pen at the counter."] },
  ],
};

export interface CaseStudy {
  id: string;
  member: string;
  sector: string;
  title: string;
  challenge: string;
  change: string;
  result: string;
  learning: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "cs1",
    member: "Zuri Retail Group",
    sector: "Retail and distribution",
    title: "From a timed online test to a paid work trial",
    challenge: "Disabled applicants were dropping out at the online test, before anyone had met them.",
    change: "The group replaced the test with a paid half-day work trial and brought job coaches into store briefings.",
    result: "22 people hired into supported roles in the first year; 20 still in work.",
    learning: "Budget for the job coach from the start. It is how the role works, not an extra.",
  },
  {
    id: "cs2",
    member: "Tandaa Bank",
    sector: "Financial services",
    title: "Auditing 42 branches, then fixing the cheapest things first",
    challenge: "Customers and staff reported steps, heavy doors and counters too high to use from a wheelchair.",
    change: "Branch managers used the network's audit checklist, and fixed doors, signage and a lowered counter section before anything structural.",
    result: "31 of 42 branches now have step-free entry; every branch has a lowered counter section.",
    learning: "The audit found more quick fixes than expensive ones. Start with what is cheap and visible.",
  },
  {
    id: "cs3",
    member: "Mara Telecom",
    sector: "Telecommunications and ICT",
    title: "Kenyan Sign Language on every customer channel",
    challenge: "Deaf customers had to bring a hearing relative to sort out an account.",
    change: "The company added a video-call line with KSL interpreters and trained store staff in basic sign.",
    result: "Complaints from Deaf customers fell by more than half in a year.",
    learning: "Deaf staff designed the service. Ask the people who will use it first.",
  },
];

export interface Partner {
  name: string;
  type: "Technical partner" | "Funding partner" | "Organisation of persons with disabilities" | "Government" | "Host";
  role: string;
}

/** Partner roles as described on the network's current site and the ToR. Organisations, not employers. */
export const PARTNERS: Partner[] = [
  { name: "Federation of Kenya Employers", type: "Host", role: "Hosts the secretariat and connects the network to employers across Kenya." },
  { name: "ILO Global Business and Disability Network", type: "Technical partner", role: "Global standards, the employer charter and peer learning with networks in other countries." },
  { name: "Sightsavers", type: "Technical partner", role: "Technical support on disability inclusion, and management of the Digital Futures programme." },
  { name: "Mastercard Foundation", type: "Funding partner", role: "Funds the Digital Futures programme, which supports this website and the network's work on inclusive employment." },
  { name: "Organisations of persons with disabilities", type: "Organisation of persons with disabilities", role: "Shape the network's programmes, test its tools and refer candidates. Nothing about persons with disabilities without them." },
  { name: "National Council for Persons with Disabilities", type: "Government", role: "The statutory body for disability in Kenya; a partner on policy, registration and employer guidance." },
];

export interface Opportunity {
  id: string;
  title: string;
  employer: string;
  type: "Internship" | "Job" | "Mentoring" | "Apprenticeship";
  region: string;
  workPattern: string;
  closes: string;
  summary: string;
  adjustments: string[];
  applyBy: string[];
}

/** Sample listings from the invented member employers. Never real vacancies. */
export const OPPORTUNITIES: Opportunity[] = [
  {
    id: "op1",
    title: "Graduate internship, customer insight",
    employer: "Tandaa Bank",
    type: "Internship",
    region: "Nairobi",
    workPattern: "Six months, full time, hybrid",
    closes: "2027-01-15",
    summary: "Work with the customer research team on making digital banking easier to use, including for customers with disabilities.",
    adjustments: ["Screen-reader and magnification software provided", "Flexible hours", "Step-free office"],
    applyBy: ["Online form", "Email", "Video in Kenyan Sign Language"],
  },
  {
    id: "op2",
    title: "Store team member, supported role",
    employer: "Zuri Retail Group",
    type: "Job",
    region: "Kisumu",
    workPattern: "Permanent, part time or full time",
    closes: "2026-12-20",
    summary: "Stock, customer service and tills, with a job coach for the first three months.",
    adjustments: ["Job coach", "Paid work trial instead of a test", "Written and pictorial instructions"],
    applyBy: ["Paper form in store", "SMS", "Phone"],
  },
  {
    id: "op3",
    title: "Mentoring for young professionals",
    employer: "Afya Health Partners",
    type: "Mentoring",
    region: "Online",
    workPattern: "One hour a month for six months",
    closes: "2027-02-01",
    summary: "Monthly sessions with a senior manager on careers in health administration.",
    adjustments: ["Sessions by video, phone or text chat", "KSL interpreter on request", "Captions on video calls"],
    applyBy: ["Online form", "WhatsApp"],
  },
  {
    id: "op4",
    title: "Electrical apprenticeship",
    employer: "Jengo Manufacturing",
    type: "Apprenticeship",
    region: "Mombasa",
    workPattern: "Two years, full time",
    closes: "2027-01-31",
    summary: "Paid apprenticeship leading to a recognised trade qualification.",
    adjustments: ["Adjusted workstation", "Extra time in assessments", "KSL interpreter for training sessions"],
    applyBy: ["Online form", "Email", "In person at the plant"],
  },
  {
    id: "op5",
    title: "Junior software tester, accessibility",
    employer: "Mara Telecom",
    type: "Job",
    region: "Nairobi",
    workPattern: "Permanent, full time, remote possible",
    closes: "2027-01-10",
    summary: "Test the company's apps with assistive technology. Lived experience of using assistive technology is an advantage.",
    adjustments: ["Remote work", "Equipment of your choice", "Interview questions sent in advance"],
    applyBy: ["Online form", "Email", "Video in Kenyan Sign Language"],
  },
];

export const INCLUSION_TERMS = [
  { term: "Persons with disabilities", text: "The term used in Kenyan law and the UN Convention. Some people prefer other words for themselves; follow how each person describes themselves." },
  { term: "Reasonable adjustment (reasonable accommodation)", text: "A change to a job, workplace or process so that a person with a disability can do the work, such as software, flexible hours or a different interview format." },
  { term: "Accessibility", text: "How easily everyone, including persons with disabilities, can use a place, service, document or website." },
  { term: "Kenyan Sign Language (KSL)", text: "The language of the Deaf community in Kenya, with its own grammar. It is not signed English or signed Kiswahili." },
  { term: "Easy Read", text: "A way of writing with short sentences, common words and pictures, made for people with intellectual disabilities and useful to many more." },
  { term: "Supported employment", text: "A route into paid work where a job coach supports the person and the employer, usually most at the start." },
  { term: "Job coach", text: "A person who helps a new employee learn the job and helps the team adapt, then steps back over time." },
  { term: "Organisation of persons with disabilities (OPD)", text: "An organisation led and run by persons with disabilities, which speaks for its members." },
  { term: "Disability-inclusion self-assessment", text: "A structured check an employer does on its own practices. In this network the result stays private; only whether it was completed is published." },
  { term: "Assistive technology", text: "Equipment or software that helps a person do something, such as a screen reader, a hearing aid or voice control." },
  { term: "Screen reader", text: "Software that reads out what is on a screen, used by many blind and partially sighted people." },
  { term: "WCAG", text: "The Web Content Accessibility Guidelines, the international standard for accessible websites. This site targets version 2.2, Level AA." },
  { term: "Charter", text: "The commitments every member organisation signs when it joins the network." },
];
