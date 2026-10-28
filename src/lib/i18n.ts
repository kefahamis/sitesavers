/**
 * Interface translations.
 *
 * The proposal commits to a multilingual-ready structure rather than a
 * translated site on day one, and this is what that means in practice: every
 * string in the site chrome and on the homepage comes from here, so adding a
 * language is a content job rather than a development one.
 *
 * The Kiswahili below is a working draft for demonstration. Published copy
 * would go to a professional translator, and article content is translated in
 * the CMS rather than here.
 */

export const LOCALES = [
  { code: "en", label: "English", htmlLang: "en" },
  { code: "sw", label: "Kiswahili", htmlLang: "sw" },
] as const;

export type Locale = (typeof LOCALES)[number]["code"];

export const DICTIONARY = {
  en: {
    skipToContent: "Skip to main content",
    demoNotice: "Demonstration build. Figures are samples; imagery is the network's own.",
    home: "Home",
    menu: "Menu",
    join: "Join KBDN",
    language: "Language",
    accessibility: "Accessibility",
    themeToLight: "Switch to light theme",
    themeToDark: "Switch to dark theme",
    light: "Light",
    dark: "Dark",
    a11y: {
      open: "Accessibility options",
      close: "Close accessibility options",
      title: "Display preferences",
      intro: "These change this site's own settings and are kept on this device.",
      textSize: "Text size",
      textDefault: "Default",
      textLarge: "Large",
      textLarger: "Largest",
      contrast: "Increase contrast",
      motion: "Reduce motion",
      underline: "Underline all links",
      theme: "Dark theme",
      reset: "Reset to defaults",
      statement: "Read the accessibility statement",
    },
    nav: {
      "/about": "About",
      "/membership": "Membership",
      "/our-work": "Our work",
      "/resources": "Resources",
      "/events": "Events",
      "/news": "News",
      "/impact": "Impact",
    },
    hero: {
      eyebrow: "An employer-led network",
      title: "Disability should not decide who gets hired.",
      lead: "We are Kenyan employers working together to make workplaces open to people with disabilities — sharing what works, holding each other to our commitments, and publishing what we find.",
      explore: "Explore resources",
      footnote: "Founded with the Federation of Kenya Employers and the ILO",
      standing: "Where the network stands",
      howMeasured: "See how these figures are measured",
    },
    indicators: {
      members: "Member organisations",
      events: "Events and trainings held",
      participants: "People reached",
      resources: "Resources published",
    },
    routes: {
      membershipTitle: "Become a member",
      membershipBody:
        "What membership commits you to, what the network does for you, and the application form.",
      membershipCta: "Read about membership",
      resourcesTitle: "Use a toolkit",
      resourcesBody:
        "Practical guides on recruitment, adjustments and accessible workplaces, free to download.",
      resourcesCta: "Browse the resource library",
      impactTitle: "See the evidence",
      impactBody:
        "The indicators members report against each quarter, and the briefs written from them.",
      impactCta: "Open the impact dashboard",
    },
    sections: {
      membersEyebrow: "Our members",
      membersRail: "Members and partners",
      membersTitle: "Employers who have signed the charter",
      joinTitle: "Add your organisation to the list",
      membersLead:
        "Member and partner organisations of the network, each publishing a commitment you can hold them to.",
      eventsEyebrow: "What is on",
      eventsTitle: "Upcoming events",
      eventsLead: "Every event lists its access arrangements before you are asked to register.",
      eventsAll: "All events",
      resourcesEyebrow: "Practical tools",
      resourcesTitle: "Featured resources",
      resourcesLead:
        "Chosen by the secretariat. Each one says what it is, who it is for and how big the file is.",
      resourcesAll: "All resources",
      newsEyebrow: "Newsroom",
      newsTitle: "Latest from the network",
      newsAll: "All news",
      accessTitle: "Access arrangements",
    },
  },
  sw: {
    skipToContent: "Rukia hadi maudhui makuu",
    demoNotice: "Toleo la maonyesho. Takwimu ni sampuli; picha ni za mtandao wenyewe.",
    home: "Mwanzo",
    menu: "Menyu",
    join: "Jiunge na KBDN",
    language: "Lugha",
    accessibility: "Ufikiaji",
    themeToLight: "Badili kwenda mandhari ya mwanga",
    themeToDark: "Badili kwenda mandhari ya giza",
    light: "Mwanga",
    dark: "Giza",
    a11y: {
      open: "Chaguo za ufikiaji",
      close: "Funga chaguo za ufikiaji",
      title: "Mapendeleo ya onyesho",
      intro: "Haya hubadilisha mipangilio ya tovuti hii na huhifadhiwa kwenye kifaa hiki.",
      textSize: "Ukubwa wa maandishi",
      textDefault: "Kawaida",
      textLarge: "Kubwa",
      textLarger: "Kubwa zaidi",
      contrast: "Ongeza utofautishaji",
      motion: "Punguza mwendo",
      underline: "Pigia mistari viungo vyote",
      theme: "Mandhari ya giza",
      reset: "Rudisha chaguo-msingi",
      statement: "Soma taarifa ya ufikiaji",
    },
    nav: {
      "/about": "Kuhusu",
      "/membership": "Uanachama",
      "/our-work": "Kazi yetu",
      "/resources": "Rasilimali",
      "/events": "Matukio",
      "/news": "Habari",
      "/impact": "Matokeo",
    },
    hero: {
      eyebrow: "Mtandao unaoongozwa na waajiri",
      title: "Ulemavu usiamue nani anaajiriwa.",
      lead: "Sisi ni waajiri wa Kenya tunaoshirikiana kufanya sehemu za kazi ziwe wazi kwa watu wenye ulemavu — tukigawana yanayofanya kazi, tukiwajibishana, na kuchapisha tunayogundua.",
      explore: "Tazama rasilimali",
      footnote: "Ulianzishwa pamoja na Shirikisho la Waajiri Kenya na ILO",
      standing: "Hali ya mtandao",
      howMeasured: "Ona jinsi takwimu hizi zinavyopimwa",
    },
    indicators: {
      members: "Mashirika wanachama",
      events: "Matukio na mafunzo yaliyofanyika",
      participants: "Watu waliofikiwa",
      resources: "Rasilimali zilizochapishwa",
    },
    routes: {
      membershipTitle: "Kuwa mwanachama",
      membershipBody:
        "Uanachama unakuahidi nini, mtandao unakufanyia nini, na fomu ya maombi.",
      membershipCta: "Soma kuhusu uanachama",
      resourcesTitle: "Tumia zana",
      resourcesBody:
        "Miongozo ya vitendo kuhusu uajiri, marekebisho na sehemu za kazi zinazofikika, bila malipo.",
      resourcesCta: "Vinjari maktaba ya rasilimali",
      impactTitle: "Ona ushahidi",
      impactBody:
        "Viashiria ambavyo wanachama huripoti kila robo mwaka, na muhtasari ulioandikwa kutokana navyo.",
      impactCta: "Fungua dashibodi ya matokeo",
    },
    sections: {
      membersEyebrow: "Wanachama wetu",
      membersRail: "Wanachama na washirika",
      membersTitle: "Waajiri waliotia saini mkataba",
      joinTitle: "Ongeza shirika lako kwenye orodha",
      membersLead:
        "Mashirika wanachama na washirika wa mtandao, kila mmoja akichapisha ahadi unayoweza kuwawajibisha nayo.",
      eventsEyebrow: "Yanayoendelea",
      eventsTitle: "Matukio yajayo",
      eventsLead: "Kila tukio huorodhesha mipango ya ufikiaji kabla hujaombwa kujiandikisha.",
      eventsAll: "Matukio yote",
      resourcesEyebrow: "Zana za vitendo",
      resourcesTitle: "Rasilimali teule",
      resourcesLead:
        "Zilizochaguliwa na sekretarieti. Kila moja inaeleza ni nini, ni ya nani na ukubwa wa faili.",
      resourcesAll: "Rasilimali zote",
      newsEyebrow: "Chumba cha habari",
      newsTitle: "Habari mpya za mtandao",
      newsAll: "Habari zote",
      accessTitle: "Mipango ya ufikiaji",
    },
  },
} as const;

export type Dictionary = (typeof DICTIONARY)["en"];
