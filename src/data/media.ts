/**
 * Photography and member logos taken from the network's current website so the
 * redesign is judged on design rather than on stock imagery.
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
    src: "/photos/A4A9203-1024x683.jpg",
    alt: "Three speakers in conversation on stage at the KBDN HR breakfast, wearing lapel and headset microphones.",
    width: 1024,
    height: 683,
  },
  stage: {
    src: "/photos/A4A9190-1-1024x683.jpg",
    alt: "Four speakers on a stage in front of a large screen reading KBDN HR Breakfast.",
    width: 1024,
    height: 683,
  },
  groupSelfie: {
    src: "/photos/A4A9094-2048x1365.jpg",
    alt: "Delegates at the KBDN HR breakfast gather for a group photograph beside a table.",
    width: 2048,
    height: 1365,
  },
  roundtable: {
    src: "/photos/A4A9055-1024x683.jpg",
    alt: "Three delegates talking around a laptop at a table during the breakfast forum.",
    width: 1024,
    height: 683,
  },
  audience: {
    src: "/photos/A4A9092-2048x1365.jpg",
    alt: "Delegates seated at round tables during the KBDN HR breakfast.",
    width: 2048,
    height: 1365,
  },
  workshop: {
    src: "/photos/A4A9066-1024x683.jpg",
    alt: "Delegates listening during a session at the KBDN HR breakfast.",
    width: 1024,
    height: 683,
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
