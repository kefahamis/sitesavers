/**
 * Photography and member logos taken from the network's current website so the
 * redesign is judged on design rather than on stock imagery. Photographs are the
 * site's full-size masters, resized to 2400px and recompressed; next/image serves
 * smaller variants.
 *
 * Alt text describes what is visible in each frame. It never speculates about
 * whether anyone pictured is disabled — that is not ours to assert, and it is
 * not what the image is evidence of.
 */

export interface Photo {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export const PHOTOS = {
  speakers: {
    src: "/photos/A4A9203.jpg",
    alt: "Three speakers in conversation on stage at the KBDN HR breakfast, wearing lapel and headset microphones.",
    width: 2400,
    height: 1600,
  },
  stage: {
    src: "/photos/A4A9190.jpg",
    alt: "Speakers on a wide stage in front of a large screen reading KBDN HR Breakfast.",
    width: 2400,
    height: 1600,
  },
  groupSelfie: {
    src: "/photos/A4A9094.jpg",
    alt: "Delegates at the KBDN HR breakfast gather for a group photograph beside a table.",
    width: 2400,
    height: 1600,
  },
  roundtable: {
    src: "/photos/A4A9055.jpg",
    alt: "Three delegates talking around a laptop at a table during the breakfast forum.",
    width: 2400,
    height: 1600,
  },
  audience: {
    src: "/photos/A4A9092.jpg",
    alt: "Six delegates in business dress stand together smiling behind a round table at the KBDN HR breakfast.",
    width: 2400,
    height: 1600,
  },
  mingle: {
    src: "/photos/A4A9090.jpg",
    alt: "Delegates in suits and dresses pose for a phone photograph beside a round table at the breakfast venue.",
    width: 2400,
    height: 1600,
  },
  conversation: {
    src: "/photos/A4A9186.jpg",
    alt: "Two women in conversation on a wooden stage in front of a green backdrop.",
    width: 2400,
    height: 1600,
  },
  tableCheer: {
    src: "/photos/A4A9121.jpg",
    alt: "Delegates at a breakfast table in front of a Kenya Business and Disability Network backdrop, two of them reaching across to high-five.",
    width: 2400,
    height: 1600,
  },
  handshake: {
    src: "/photos/A4A9116.jpg",
    alt: "A woman in a black jacket and a man wearing a lanyard shake hands and smile beside the breakfast buffet.",
    width: 2400,
    height: 1600,
  },
  laptopTalk: {
    src: "/photos/A4A9119.jpg",
    alt: "A delegate in a beige jacket, seated at an open laptop, talks with her hands to a colleague across the table.",
    width: 2400,
    height: 1600,
  },
  stagePanel: {
    src: "/photos/A4A9195.jpg",
    alt: "Five people on the KBDN HR Breakfast stage, watched by delegates seated in the foreground.",
    width: 2400,
    height: 1600,
  },
  microphone: {
    src: "/photos/A4A9154.jpg",
    alt: "A speaker in a navy suit and sunglasses, holding a white cane, addresses the room with a handheld microphone in front of a green backdrop.",
    width: 2400,
    height: 1600,
  },
  cardExchange: {
    src: "/photos/A4A9060.jpg",
    alt: "Two men in suits exchange a business card across a registration desk with a laptop on it.",
    width: 2400,
    height: 1600,
  },
  venue: {
    src: "/photos/A4A9045.jpg",
    alt: "The breakfast venue set with round tables in front of a large screen reading KBDN HR Breakfast.",
    width: 2400,
    height: 1600,
  },
  emptyHall: {
    src: "/photos/A4A9037.jpg",
    alt: "The empty event hall laid out with rows of round tables before guests arrive.",
    width: 2400,
    height: 1600,
  },
  breakfastTable: {
    src: "/photos/A4A9175.jpg",
    alt: "Two delegates smile at the camera while seated at a breakfast table.",
    width: 2400,
    height: 1600,
  },
  podium: {
    src: "/photos/A4A9141.jpg",
    alt: "A speaker in a red jacket reads from a card into a microphone beside a lectern.",
    width: 2400,
    height: 1600,
  },
  listening: {
    src: "/photos/A4A9160.jpg",
    alt: "A delegate in a patterned jacket listens from her seat at a round table.",
    width: 2400,
    height: 1600,
  },
} satisfies Record<string, Photo>;

export interface MemberLogo {
  name: string;
  src: string;
}

/** Member and partner organisations as listed on the network's current site. */
export const MEMBER_LOGOS: MemberLogo[] = [
  { name: "Safaricom", src: "/members/safaricom-logo-768x768.png" },
  { name: "KCB", src: "/members/KCB-logo-no2-3.png" },
  { name: "EABL", src: "/members/eabl2-768x385.png" },
  { name: "Standard Chartered", src: "/members/stanchart.jpg" },
  { name: "Kenya Airways", src: "/members/kq2-768x576.png" },
  { name: "Coca-Cola", src: "/members/coke.jpg" },
  { name: "Unga Group", src: "/members/UngaGroupno2-3.png" },
  { name: "PostBank Kenya", src: "/members/PostBankKenyano1.png" },
  { name: "Sightsavers", src: "/members/sitesaversLogo-1.png" },
  { name: "inABLE", src: "/members/inable.jpeg" },
  { name: "UDPK", src: "/members/UDPK.png" },
  { name: "ePlus Technology", src: "/members/eplusno4.png" },
  { name: "Gifted Community Centre", src: "/members/GiftedCommunityCenter.png" },
  { name: "Riziki Source", src: "/members/RizikiSourceno1-1.png" },
  { name: "Next Step Foundation", src: "/members/NextStepFoundationno1.png" },
];

export const KBDN_LOGO = { src: "/brand/kbdn-logo.png", width: 213, height: 70 };

export interface Leader {
  name: string;
  /** The person's office in the network. Employer affiliations are deliberately
      left out: the demo must not put a real employer in written data. */
  role: string;
  /** The area the office covers, shown as the card's pill. */
  portfolio: string;
  photo: Photo;
}

/**
 * Network leadership as published on the current site's "Our team" page, with
 * the portraits it uses. Alt text names the person and describes the frame.
 */
export const LEADERSHIP: Leader[] = [
  {
    name: "Florence Nyokabi",
    role: "Chairperson",
    portfolio: "Board Chair",
    photo: {
      src: "/team/florence-nyokabi-portrait.jpg",
      alt: "Florence Nyokabi smiling, in a black top, with long braided hair.",
      width: 400,
      height: 400,
    },
  },
  {
    name: "Luke Muleka",
    role: "1st Vice Chair",
    portfolio: "Membership",
    photo: {
      src: "/team/luke-muleka-portrait.jpg",
      alt: "Luke Muleka smiling, in glasses, a dark suit and a blue tie.",
      width: 400,
      height: 400,
    },
  },
  {
    name: "Eric Ngondi",
    role: "2nd Vice Chair",
    portfolio: "Governance",
    photo: {
      src: "/team/eric-ngondi-portrait.jpg",
      alt: "Eric Ngondi in sunglasses and a navy suit, speaking into a handheld microphone.",
      width: 400,
      height: 400,
    },
  },
  {
    name: "Linda Okolo",
    role: "Secretary",
    portfolio: "Membership",
    photo: {
      src: "/team/linda-okolo-portrait.jpg",
      alt: "Linda Okolo smiling, wearing a beaded headpiece and a beaded collar necklace.",
      width: 400,
      height: 400,
    },
  },
];
