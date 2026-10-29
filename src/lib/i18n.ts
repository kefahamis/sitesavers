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
    backToTop: "Back to top",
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
    homepage: {
      membersLink: "Meet the members",
      about: {
        eyebrow: "About the network",
        title: "Kenyan employers, working on inclusion together",
        body: "KBDN brings together employers who have committed to opening their workplaces to people with disabilities. Members share what works, audit each other's premises and report their progress every quarter.",
        pointOneTitle: "Employer-led",
        pointOneBody: "Run by members, with organisations of persons with disabilities at the table.",
        pointTwoTitle: "Evidence published",
        pointTwoBody: "Every commitment is tracked, and what we learn is written up for everyone.",
        quote: "A job advert should never be the reason a qualified person does not apply.",
        cta: "Read about the network",
        call: "Call the secretariat",
      },
      programmes: {
        eyebrow: "What we do",
        title: "Four programmes, each with something to show for it",
        items: [
          {
            title: "Disability-confident recruitment",
            body: "Reviewing member job adverts and hiring processes, and rewriting the parts that screen people out.",
            cta: "Read about recruitment",
          },
          {
            title: "Accessible workplaces",
            body: "A shared audit standard for premises and digital systems, with members auditing each other.",
            cta: "Read about workplace audits",
          },
          {
            title: "Supported employment pathways",
            body: "Structured routes into work for people who need a job coach, built with organisations of persons with disabilities.",
            cta: "Read about supported employment",
          },
          {
            title: "Policy and advocacy",
            body: "Collective employer submissions on regulation, with practical input on what smaller employers can manage.",
            cta: "Read about our advocacy",
          },
        ],
      },
      pledge: {
        eyebrow: "From pledge to practice",
        title: "A commitment counts when someone reports back on it",
        body: "Members make public commitments when they join. Each quarter they report what has changed, and the dashboard publishes the gap between the two.",
        cardTitle: "Commitments with an outcome reported",
        cardBody: "Member commitments made in 2026 that already have an inclusion outcome reported back.",
        reported: "outcomes reported",
        of: "of",
        made: "commitments",
      },
      process: {
        eyebrow: "How membership works",
        title: "From signing the charter to reporting on it",
        steps: [
          { title: "Sign the charter", body: "Your organisation commits publicly to the network's inclusion charter." },
          { title: "Name an owner", body: "One accountable person inside your organisation leads the work." },
          { title: "Use the network", body: "Join forums, borrow toolkits and have your workplace peer-audited." },
          { title: "Report each quarter", body: "Share what changed. The network publishes what it learns." },
        ],
      },
      voice: {
        eyebrow: "Member voice",
        title: "What it changed for one employer",
        quote:
          "We thought our hiring process was inclusive. The advert review found three requirements that had nothing to do with the job. Rewriting them took an afternoon.",
        name: "Achieng Otieno",
        role: "Head of People, Tandaa Bank",
        sample: "Sample quote, invented for this demonstration",
      },
      resources: {
        open: "Find it in the library",
        forLabel: "For",
        fileLabel: "File",
      },
      why: {
        eyebrow: "Why employers join",
        title: "What membership gives your organisation",
        items: [
          {
            tab: "Peer learning",
            title: "Learn from employers who have done it",
            body: "Breakfast forums and clinics where members walk through real cases, including what went wrong.",
            points: ["Quarterly HR leaders' breakfast", "Clinics on live job adverts", "Member case studies"],
            cta: "See upcoming events",
          },
          {
            tab: "Practical tools",
            title: "Toolkits you can use the same week",
            body: "Guides, templates and checklists written by members and tested in their own workplaces.",
            points: ["Recruitment toolkit", "Workplace audit checklist", "Board reporting template"],
            cta: "Browse the resource library",
          },
          {
            tab: "Credible evidence",
            title: "Figures your board will trust",
            body: "Indicators reported each quarter, with the method published alongside every number.",
            points: ["Quarterly indicators", "Learning briefs", "Downloadable data"],
            cta: "Open the impact dashboard",
          },
          {
            tab: "A collective voice",
            title: "Be heard on regulation",
            body: "The network responds to consultations as employers, with practical evidence from members.",
            points: ["Joint policy submissions", "Input on draft regulations", "Briefings for members"],
            cta: "Read about our advocacy",
          },
        ],
      },
      eventDetails: "Event details",
      readStory: "Read the story",
      minutes: "min read",
      slides: [
        {
          eyebrow: "An employer-led network",
          title: "Disability should not decide who gets hired.",
          lead: "We are Kenyan employers working together to make workplaces open to people with disabilities — sharing what works, holding each other to our commitments, and publishing what we find.",
        },
        {
          eyebrow: "Membership",
          title: "Make your workplace one people can join.",
          lead: "Sign the charter, name an owner and use the network's tools, forums and peer audits to turn a commitment into practice.",
        },
        {
          eyebrow: "Evidence",
          title: "See what members have actually changed.",
          lead: "Every quarter members report against shared indicators. The dashboard publishes the figures, and the method behind each one.",
        },
      ],
      slideActions: {
        membersCta: "Meet the members",
        evidenceCta: "Read the learning briefs",
      },
      heroCarousel: "Key messages",
      slide: "Slide",
      programmesCarousel: "Programmes",
      group: "Group",
      goal: "Goal",
      voices: {
        eyebrow: "Member voice",
        title: "What members say",
        choose: "Show the quote from",
        items: [
          {
            name: "Achieng Otieno",
            role: "Head of People, Tandaa Bank",
            quote: "We thought our hiring process was inclusive. The advert review found three requirements that had nothing to do with the job. Rewriting them took an afternoon.",
          },
          {
            name: "Brian Mwangi",
            role: "Facilities Lead, Mara Telecom",
            quote: "The peer audit gave us a list we could act on the same month. Another member had already solved half of it and showed us how.",
          },
          {
            name: "Wanjiku Kariuki",
            role: "HR Manager, Rift Valley Agro",
            quote: "Reporting every quarter felt like paperwork at first. Now it is the one meeting where our board asks about inclusion by name.",
          },
        ],
      },
      team: {
        eyebrow: "Network leadership",
        title: "The people who lead the network",
        others: "See the full leadership and governance",
      },
      resourcesCarousel: "Featured resources",
      hostName: "KBDN secretariat",
      hostRole: "Host",
      by: "By KBDN",
    },
  },
  sw: {
    skipToContent: "Rukia hadi maudhui makuu",
    backToTop: "Rudi juu",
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
    homepage: {
      membersLink: "Wafahamu wanachama",
      about: {
        eyebrow: "Kuhusu mtandao",
        title: "Waajiri wa Kenya, wakishirikiana katika ujumuishaji",
        body: "KBDN inawaleta pamoja waajiri walioahidi kufungua sehemu zao za kazi kwa watu wenye ulemavu. Wanachama hugawana yanayofanya kazi, hukagua majengo ya wenzao na huripoti maendeleo yao kila robo mwaka.",
        pointOneTitle: "Unaoongozwa na waajiri",
        pointOneBody: "Unaendeshwa na wanachama, pamoja na mashirika ya watu wenye ulemavu.",
        pointTwoTitle: "Ushahidi huchapishwa",
        pointTwoBody: "Kila ahadi hufuatiliwa, na tunayojifunza huandikwa kwa ajili ya wote.",
        quote: "Tangazo la kazi lisiwe kamwe sababu ya mtu mwenye sifa kutoomba.",
        cta: "Soma kuhusu mtandao",
        call: "Piga simu kwa sekretarieti",
      },
      programmes: {
        eyebrow: "Tunachofanya",
        title: "Programu nne, kila moja na matokeo ya kuonyesha",
        items: [
          {
            title: "Uajiri usiobagua ulemavu",
            body: "Kukagua matangazo ya kazi na michakato ya uajiri ya wanachama, na kuandika upya sehemu zinazowazuia watu.",
            cta: "Soma kuhusu uajiri",
          },
          {
            title: "Sehemu za kazi zinazofikika",
            body: "Kiwango kimoja cha ukaguzi wa majengo na mifumo ya kidijitali, wanachama wakikaguana.",
            cta: "Soma kuhusu ukaguzi wa sehemu za kazi",
          },
          {
            title: "Njia za ajira inayosaidiwa",
            body: "Njia rasmi za kuingia kazini kwa wanaohitaji mkufunzi wa kazi, zilizojengwa pamoja na mashirika ya watu wenye ulemavu.",
            cta: "Soma kuhusu ajira inayosaidiwa",
          },
          {
            title: "Sera na utetezi",
            body: "Mawasilisho ya pamoja ya waajiri kuhusu kanuni, pamoja na maoni ya vitendo kwa waajiri wadogo.",
            cta: "Soma kuhusu utetezi wetu",
          },
        ],
      },
      pledge: {
        eyebrow: "Kutoka ahadi hadi vitendo",
        title: "Ahadi ina maana pale mtu anaporipoti kuihusu",
        body: "Wanachama hutoa ahadi za wazi wanapojiunga. Kila robo mwaka huripoti kilichobadilika, na dashibodi huchapisha pengo kati ya hayo mawili.",
        cardTitle: "Ahadi zenye matokeo yaliyoripotiwa",
        cardBody: "Ahadi za wanachama za 2026 ambazo tayari zina matokeo ya ujumuishaji yaliyoripotiwa.",
        reported: "matokeo yaliyoripotiwa",
        of: "kati ya",
        made: "ahadi",
      },
      process: {
        eyebrow: "Jinsi uanachama unavyofanya kazi",
        title: "Kutoka kutia saini mkataba hadi kuripoti",
        steps: [
          { title: "Tia saini mkataba", body: "Shirika lako linaahidi hadharani kufuata mkataba wa ujumuishaji wa mtandao." },
          { title: "Teua msimamizi", body: "Mtu mmoja anayewajibika ndani ya shirika lako anaongoza kazi hii." },
          { title: "Tumia mtandao", body: "Jiunge na mabaraza, tumia zana na ukaguliwe na wenzako." },
          { title: "Ripoti kila robo mwaka", body: "Eleza kilichobadilika. Mtandao huchapisha unayojifunza." },
        ],
      },
      voice: {
        eyebrow: "Sauti ya mwanachama",
        title: "Kilichobadilika kwa mwajiri mmoja",
        quote:
          "Tulidhani mchakato wetu wa uajiri ulikuwa jumuishi. Ukaguzi wa matangazo ulipata masharti matatu yasiyohusiana na kazi. Kuyaandika upya kulichukua mchana mmoja.",
        name: "Achieng Otieno",
        role: "Mkuu wa Watu, Tandaa Bank",
        sample: "Nukuu ya sampuli, iliyobuniwa kwa maonyesho haya",
      },
      resources: {
        open: "Ipate kwenye maktaba",
        forLabel: "Kwa",
        fileLabel: "Faili",
      },
      why: {
        eyebrow: "Kwa nini waajiri hujiunga",
        title: "Uanachama unalipa shirika lako nini",
        items: [
          {
            tab: "Kujifunza kwa wenzako",
            title: "Jifunze kutoka kwa waajiri waliofanikiwa",
            body: "Mabaraza ya kiamsha kinywa na kliniki ambapo wanachama hupitia mifano halisi, pamoja na yaliyoenda vibaya.",
            points: ["Kiamsha kinywa cha viongozi wa HR kila robo", "Kliniki za matangazo ya kazi", "Mifano ya wanachama"],
            cta: "Tazama matukio yajayo",
          },
          {
            tab: "Zana za vitendo",
            title: "Zana unazoweza kutumia wiki hiyo hiyo",
            body: "Miongozo, violezo na orodha za ukaguzi zilizoandikwa na wanachama na kujaribiwa kazini kwao.",
            points: ["Zana ya uajiri", "Orodha ya ukaguzi wa sehemu ya kazi", "Kiolezo cha ripoti kwa bodi"],
            cta: "Vinjari maktaba ya rasilimali",
          },
          {
            tab: "Ushahidi wa kuaminika",
            title: "Takwimu ambazo bodi yako itaziamini",
            body: "Viashiria vinavyoripotiwa kila robo mwaka, na mbinu ikichapishwa pamoja na kila takwimu.",
            points: ["Viashiria vya kila robo", "Muhtasari wa mafunzo", "Data inayopakuliwa"],
            cta: "Fungua dashibodi ya matokeo",
          },
          {
            tab: "Sauti ya pamoja",
            title: "Sikika kuhusu kanuni",
            body: "Mtandao hujibu mashauriano kama waajiri, kwa ushahidi wa vitendo kutoka kwa wanachama.",
            points: ["Mawasilisho ya pamoja ya sera", "Maoni kuhusu rasimu za kanuni", "Taarifa kwa wanachama"],
            cta: "Soma kuhusu utetezi wetu",
          },
        ],
      },
      eventDetails: "Maelezo ya tukio",
      readStory: "Soma habari",
      minutes: "dakika za kusoma",
      slides: [
        {
          eyebrow: "Mtandao unaoongozwa na waajiri",
          title: "Ulemavu usiamue nani anaajiriwa.",
          lead: "Sisi ni waajiri wa Kenya tunaoshirikiana kufanya sehemu za kazi ziwe wazi kwa watu wenye ulemavu — tukigawana yanayofanya kazi, tukiwajibishana, na kuchapisha tunayogundua.",
        },
        {
          eyebrow: "Uanachama",
          title: "Fanya sehemu yako ya kazi iwe wazi kwa wote.",
          lead: "Tia saini mkataba, teua msimamizi na tumia zana, mabaraza na ukaguzi wa wenzako kugeuza ahadi kuwa vitendo.",
        },
        {
          eyebrow: "Ushahidi",
          title: "Ona kile wanachama wamebadilisha kweli.",
          lead: "Kila robo mwaka wanachama huripoti kwa viashiria vya pamoja. Dashibodi huchapisha takwimu, na mbinu ya kila moja.",
        },
      ],
      slideActions: {
        membersCta: "Wafahamu wanachama",
        evidenceCta: "Soma muhtasari wa mafunzo",
      },
      heroCarousel: "Ujumbe mkuu",
      slide: "Slaidi",
      programmesCarousel: "Programu",
      group: "Kundi",
      goal: "Lengo",
      voices: {
        eyebrow: "Sauti ya mwanachama",
        title: "Wanachama wanasema nini",
        choose: "Onyesha nukuu ya",
        items: [
          {
            name: "Achieng Otieno",
            role: "Mkuu wa Watu, Tandaa Bank",
            quote: "Tulidhani mchakato wetu wa uajiri ulikuwa jumuishi. Ukaguzi wa matangazo ulipata masharti matatu yasiyohusiana na kazi. Kuyaandika upya kulichukua mchana mmoja.",
          },
          {
            name: "Brian Mwangi",
            role: "Kiongozi wa Majengo, Mara Telecom",
            quote: "Ukaguzi wa wenzetu ulitupa orodha tuliyoweza kuifanyia kazi mwezi huo huo. Mwanachama mwingine alikuwa ametatua nusu yake na akatuonyesha jinsi.",
          },
          {
            name: "Wanjiku Kariuki",
            role: "Meneja wa HR, Rift Valley Agro",
            quote: "Kuripoti kila robo mwaka kulionekana kama makaratasi mwanzoni. Sasa ndio mkutano mmoja ambapo bodi yetu huuliza kuhusu ujumuishaji kwa jina.",
          },
        ],
      },
      team: {
        eyebrow: "Uongozi wa mtandao",
        title: "Watu wanaoongoza mtandao",
        others: "Ona uongozi na utawala wote",
      },
      resourcesCarousel: "Rasilimali teule",
      hostName: "Sekretarieti ya KBDN",
      hostRole: "Mwenyeji",
      by: "Na KBDN",
    },
  },
} as const;

export type Dictionary = (typeof DICTIONARY)["en"];
