const header = document.querySelector("[data-header]");
const menu = document.querySelector("[data-menu]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const languageButtons = [...document.querySelectorAll("[data-language]")];
const descriptionMeta = document.querySelector('meta[name="description"]');

const english = Object.freeze({
  "pageTitle": "SG Clock | A gentler morning. A more connected home.",
  "pageDescription": "Explore the SG Clock roadmap, from morning wake-up reminders to nighttime assistance, guided daytime movement and whole-home sensing.",
  "menuOpenLabel": "Open navigation menu",
  "menuCloseLabel": "Close navigation menu",
  "skipLink": "Skip to main content",
  "mainNavLabel": "Main navigation",
  "homeLabel": "SG Clock home",
  "navMorning": "Mornings",
  "navNight": "Day & night",
  "navRoadmap": "Our roadmap",
  "navHome": "Whole home",
  "languageLabel": "Choose a language",
  "menuLabel": "Navigation menu",
  "heroEyebrow": "A little care. Naturally at home.",
  "heroOne": "A gentler morning.",
  "heroTwo": "Care that stays close.",
  "heroLede": "An alarm, a quiet seated pause, and the news or opera you love. From morning companionship to nighttime care—and, in time, a connected home.",
  "heroPrimary": "Meet your morning",
  "heroSecondary": "Explore the roadmap",
  "heroImageAlt": "The ivory Gen 1 clock shows 08:00 on a bedside table, with one orange button on top",
  "heroBadge": "Gen 1 · Morning wake-up",
  "reminderLabel": "Morning ritual · Concept",
  "reminderQuote": "“Good morning. Take a moment to sit. Enjoy something you love as your day begins.”",
  "reminderFoot": "Company for a quiet pause",
  "dayMorning": "Morning · Ease into the day",
  "dayNight": "Night · Notice the rhythm",
  "dayHome": "Home · Connect the care",
  "conceptNote": "Product roadmap and illustrative scenes. Capabilities are being developed in stages.",
  "morningKicker": "GEN 1 · THE MORNING RITUAL",
  "morningTitle": "The first few minutes are yours.",
  "morningIntro": "After the wake-up alarm, a reminder to sit quietly for 5–10 minutes. News, Chinese opera, or a favorite channel keeps you company during the pause.",
  "morningImageAlt": "A woman sits quietly at the edge of her bed beside the Gen 1 clock at 08:00",
  "morningCaption": "A little time for something you love.",
  "wakeTitle": "Wake to your morning alarm",
  "wakeBody": "Begin your morning routine at the time you choose.",
  "pauseTitle": "Sit quietly for 5–10 minutes",
  "pauseBody": "A seated-pause reminder follows the alarm, leaving a little time to wake gently.",
  "listenTitle": "Enjoy a favorite channel as you sit",
  "listenBody": "News, Chinese opera, and other interest channels play during the pause.",
  "channelLabel": "INTEREST CHANNELS · CONTENT EXAMPLES",
  "channelAria": "Interest channel examples",
  "channelNews": "News",
  "channelOpera": "Chinese opera",
  "channelCulture": "Arts & culture",
  "newsExample": "A short news roundup to ease into the day.",
  "operaExample": "Familiar melodies bring a little joy to the morning.",
  "cultureExample": "A story or a little everyday inspiration as you wake.",
  "nightKicker": "GEN 2 · DAY AND NIGHT",
  "nightTitle": "Getting up at night. Stretching by day.",
  "nightIntro": "Gen 2 pairs its screen with an adjustable radar head. Alongside morning reminders, two more uses are planned.",
  "nightImageAlt": "At 02:15, a man sits on the edge of his bed beside the softly lit curved arm of the Gen 2 device",
  "nightCaption": "Getting up at night",
  "nightCaptionSub": "The bedside radar senses when someone sits up, leaves the bed and returns.",
  "movementImageAlt": "A woman raises both arms in daylight, following the figure on the Gen 2 screen",
  "movementCaption": "Guided daytime movement",
  "movementCaptionSub": "Follow the on-screen demonstration and stretch at your own pace.",
  "roadmapKicker": "A ROADMAP THAT GROWS WITH HOME",
  "roadmapTitle": "From a simple reminder to care across the home.",
  "roadmapIntro": "Each generation has a clear purpose—and makes room for the next.",
  "statusDesign": "Design concept",
  "basicImageAlt": "The charcoal Gen 0 reminder with an LCD clock, yellow top button and side volume control",
  "basicTitle": "Simple reminders",
  "basicBody": "Scheduled voice reminders for familiar daily routines.",
  "basicFeatureOne": "No network or app needed",
  "basicFeatureTwo": "Audio and schedules loaded by USB-C",
  "statusRoadmap": "Planned features",
  "genOneAlt": "Gen 1 bedside clock showing 08:00 and a wake-up prompt",
  "genOneTitle": "A gentler morning",
  "genOneBody": "After the alarm, take 5–10 minutes for yourself.",
  "genOneFeatureOne": "Wake-up alarm and seated-pause reminder",
  "genOneFeatureTwo": "News and opera during the pause",
  "genTwoAlt": "Gen 2 display with a downward-facing radar head on a curved arm",
  "genTwoTitle": "Day and night",
  "genTwoBody": "Bedside sensing at night and on-screen movement cues by day.",
  "genTwoFeatureOne": "Support for getting up at night",
  "genTwoFeatureTwo": "Guided daytime movement",
  "genThreeTitle": "The whole home",
  "genThreeBody": "Connect care across the rooms of your home.",
  "genThreeFeatureOne": "Whole-home coverage with mmWave nodes",
  "genThreeFeatureTwo": "Cross-room activity tracking and understanding",
  "roadmapNote": "Product designs and feature roadmap. Concept imagery does not imply that all features are available.",
  "homeKicker": "GEN 3 · WHOLE-HOME mmWAVE SENSING",
  "homeTitle": "Care that reaches beyond the bedside.",
  "homeIntro": "Sensing nodes in the bedroom, bathroom, living room, and kitchen connect to a home AI gateway. Non-visual sensing aims to understand movement and changes in time spent across rooms.",
  "mapTitle": "One home. Connected care.",
  "mapBadge": "Concept illustration",
  "floorplanLabel": "Whole-home mmWave concept: bedroom, bathroom, living-room, and kitchen nodes connect to a home gateway. Activity paths change with the selected scenario.",
  "roomBedroom": "Bedroom",
  "roomBathroom": "Bathroom",
  "roomLiving": "Living room",
  "roomKitchen": "Kitchen",
  "legendNode": "mmWave node",
  "legendGateway": "Home gateway",
  "legendPath": "Illustrative activity",
  "scenarioKicker": "EXPLORE EVERYDAY MOMENTS",
  "scenarioAria": "Whole-home activity examples",
  "scenarioMorning": "Morning",
  "scenarioNight": "Nighttime",
  "scenarioStill": "Time in a room",
  "morningPath": "BEDROOM · KITCHEN",
  "homeMorningTitle": "A day begins to move through the home.",
  "homeMorningBody": "As someone moves from the bedroom to the kitchen, nodes work together to build a picture of everyday activity.",
  "nightPath": "BEDROOM · BATHROOM · RETURN",
  "homeNightTitle": "Understand the context of a nighttime trip.",
  "homeNightBody": "Connect getting out of bed, visiting the bathroom, and returning, with attention to changes in activity and time spent.",
  "stillPath": "LIVING ROOM · CHANGING ROUTINES",
  "homeStillTitle": "Know the routine. Notice a change.",
  "homeStillBody": "Use everyday routines to understand changes in time spent, exploring voice check-ins followed by family notification when appropriate.",
  "scenarioNote": "Preset concept scenarios · Not live monitoring data",
  "principleOne": "Non-visual sensing",
  "principleOneBody": "Sense activity with mmWave while respecting private living spaces.",
  "principleTwo": "Connected sensing nodes",
  "principleTwoBody": "Connect rooms for a more continuous understanding of activity.",
  "principleThree": "Considerate care",
  "principleThreeBody": "Designed around informed consent and purposeful reminders.",
  "familyKicker": "FOR PARENTS, AND THOSE WHO CARE",
  "familyTitle": "A familiar home.\nA little more care.",
  "familyBody": "Care belongs in the rhythm of life: a favorite morning channel, a better understanding of the night. The value of technology lives in these everyday moments.",
  "familyChipOne": "Natural voice",
  "familyChipTwo": "Simple routines",
  "familyChipThree": "Family care",
  "familyImageAlt": "A father and daughter share tea at breakfast beside the Gen 1 clock",
  "familyCaption": "More time for being together.",
  "faqKicker": "A FEW THINGS TO KNOW",
  "faqTitle": "A clearer picture\nof the product.",
  "faqOneQuestion": "What is the difference between Gen 1 and Gen 2?",
  "faqOneAnswer": "Gen 1 helps with waking up. After the alarm, the screen prompts a 5–10 minute seated pause with news or opera. Gen 2 keeps the morning reminders and adds an adjustable radar head for nighttime trips out of bed. By day, its screen demonstrates movements such as raising your arms.",
  "faqTwoQuestion": "What does whole-home tracking mean for Gen 3?",
  "faqTwoAnswer": "mmWave nodes in the bedroom, bathroom, living room, and kitchen connect to a home AI gateway to understand movement and time spent across rooms. Paths on this page illustrate the concept. Precise positioning, multi-person identification, and alerts still require development and household validation.",
  "faqThreeQuestion": "Does Gen 0 need a network connection?",
  "faqThreeAnswer": "No. Gen 0 is designed as an offline voice reminder, with audio and schedules loaded by USB-C and no Wi-Fi, Bluetooth, or app. It has a different role from Gen 1–2 and does not provide nighttime monitoring or whole-home tracking.",
  "faqFourQuestion": "Are all of these features available now?",
  "faqFourAnswer": "This page presents product designs and a roadmap; the product images and lifestyle scenes are concepts. Current engineering centers on connected voice reminders. Morning channels, nighttime monitoring, and whole-home sensing are being developed in stages. Actual availability depends on the delivered product.",
  "faqFiveQuestion": "Is the seated-pause reminder medical advice?",
  "faqFiveAnswer": "It is a reminder within a morning routine, not a medical assessment or a promise to prevent falls. The device does not replace human care, diagnosis, or emergency services. Personal routines should reflect individual needs and professional advice.",
  "closingTitle": "A little more care in every day.",
  "closingBody": "Start with a gentler morning.",
  "closingAction": "Revisit the morning ritual",
  "footerTagline": "From morning companionship to care across the home.",
  "navFaq": "FAQ",
  "footerTop": "Back to top",
  "footerNote": "Product concepts and roadmap · Subject to actual availability",
  "minutes": "min"
});

const textNodes = [...document.querySelectorAll("[data-i18n]")];
const ariaNodes = [...document.querySelectorAll("[data-i18n-aria-label]")];
const altNodes = [...document.querySelectorAll("[data-i18n-alt]")];

const original = {
  title: document.title,
  description: descriptionMeta?.getAttribute("content") ?? "",
  text: new Map(textNodes.map((element) => [element, element.textContent])),
  aria: new Map(
    ariaNodes.map((element) => [element, element.getAttribute("aria-label") ?? ""]),
  ),
  alt: new Map(altNodes.map((element) => [element, element.getAttribute("alt") ?? ""])),
};

let currentLanguage = "zh-CN";

const message = (key) => (currentLanguage === "en" ? english[key] : undefined);

const updateYear = () => {
  document.querySelectorAll("[data-year]").forEach((element) => {
    element.textContent = String(new Date().getFullYear());
  });
};

const updateMenuLabel = () => {
  if (!menuToggle) return;
  const isOpen = header?.classList.contains("is-menu-open");
  const key = isOpen ? "menuCloseLabel" : "menuOpenLabel";
  const fallback = isOpen ? "关闭导航菜单" : "打开导航菜单";
  menuToggle.setAttribute("aria-label", message(key) ?? fallback);
};

const syncLanguageInUrl = () => {
  if (!window.history?.replaceState) return;

  const url = new URL(window.location.href);
  if (currentLanguage === "en") {
    url.searchParams.set("lang", "en");
  } else {
    url.searchParams.delete("lang");
  }

  try {
    window.history.replaceState({}, "", `${url.pathname}${url.search}${url.hash}`);
  } catch {
    // A file:// preview can deny history updates. Language switching still works.
  }
};

const applyLanguage = (language, { persist = true, updateUrl = true } = {}) => {
  currentLanguage = language === "en" ? "en" : "zh-CN";
  document.documentElement.lang = currentLanguage;
  document.title = currentLanguage === "en" ? english.pageTitle : original.title;
  descriptionMeta?.setAttribute(
    "content",
    currentLanguage === "en" ? english.pageDescription : original.description,
  );

  textNodes.forEach((element) => {
    element.textContent = message(element.dataset.i18n) ?? original.text.get(element) ?? "";
  });

  ariaNodes.forEach((element) => {
    const translated = message(element.dataset.i18nAriaLabel);
    element.setAttribute("aria-label", translated ?? original.aria.get(element) ?? "");
  });

  altNodes.forEach((element) => {
    const translated = message(element.dataset.i18nAlt);
    element.setAttribute("alt", translated ?? original.alt.get(element) ?? "");
  });

  languageButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.language === currentLanguage));
  });

  updateMenuLabel();
  updateYear();

  if (persist) {
    try {
      window.localStorage.setItem("sg-clock-language", currentLanguage);
    } catch {
      // The preference is optional; the visible switch still works.
    }
  }

  if (updateUrl) syncLanguageInUrl();
};

const updateHeader = () => {
  header?.classList.toggle("is-scrolled", window.scrollY > 24);
};

const closeMenu = ({ restoreFocus = false } = {}) => {
  if (!header || !menuToggle) return;

  const wasOpen = header.classList.contains("is-menu-open");
  header.classList.remove("is-menu-open");
  menuToggle.setAttribute("aria-expanded", "false");
  updateMenuLabel();

  if (restoreFocus && wasOpen) menuToggle.focus();
};

menuToggle?.addEventListener("click", () => {
  if (!header) return;

  const willOpen = !header.classList.contains("is-menu-open");
  header.classList.toggle("is-menu-open", willOpen);
  menuToggle.setAttribute("aria-expanded", String(willOpen));
  updateMenuLabel();

  if (willOpen) {
    window.requestAnimationFrame(() => menu?.querySelector("a")?.focus());
  }
});

menu?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => closeMenu());
});

languageButtons.forEach((button) => {
  button.addEventListener("click", () => applyLanguage(button.dataset.language));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu({ restoreFocus: true });
});

window.addEventListener("scroll", updateHeader, { passive: true });
window.addEventListener("resize", () => {
  if (window.innerWidth >= 768) closeMenu();
});

let storedLanguage;
try {
  storedLanguage = window.localStorage.getItem("sg-clock-language");
} catch {
  storedLanguage = undefined;
}

const requestedLanguage = new URLSearchParams(window.location.search).get("lang");
const initialLanguage =
  requestedLanguage === "en"
    ? "en"
    : requestedLanguage === "zh" || requestedLanguage === "zh-CN"
      ? "zh-CN"
      : storedLanguage === "en"
        ? "en"
        : "zh-CN";

updateHeader();
applyLanguage(initialLanguage, {
  persist: false,
  updateUrl: requestedLanguage === "en",
});

// Both concept explorers use the same accessible, manual tab interaction.
document.querySelectorAll("[data-tabs]").forEach((group) => {
  const tabs = [...group.querySelectorAll('[role="tab"]')];
  const select = (tab, moveFocus = false) => {
    tabs.forEach((item) => {
      const selected = item === tab;
      item.setAttribute("aria-selected", String(selected));
      item.tabIndex = selected ? 0 : -1;
      const panel = document.getElementById(item.getAttribute("aria-controls"));
      if (panel) panel.hidden = !selected;
    });
    if (group.dataset.tabs === "home") group.dataset.scene = tab.dataset.tab;
    if (moveFocus) tab.focus();
  };
  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => select(tab));
    tab.addEventListener("keydown", (event) => {
      let next;
      if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
      if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
      if (event.key === "Home") next = 0;
      if (event.key === "End") next = tabs.length - 1;
      if (next !== undefined) {
        event.preventDefault();
        select(tabs[next], true);
      }
    });
  });
});
