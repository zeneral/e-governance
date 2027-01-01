const serviceIconShapes = {
  "national-id": [
    ["rect", { x: "4", y: "5", width: "16", height: "14", rx: "2" }],
    ["circle", { cx: "9", cy: "10", r: "2" }],
    ["path", { d: "M6.5 16c.5-2 5-2 5.5 0M14 9h4M14 12h4M14 15h3" }]
  ],
  passport: [
    ["rect", { x: "5", y: "3", width: "14", height: "18", rx: "2" }],
    ["circle", { cx: "12", cy: "12", r: "4" }],
    ["path", { d: "M8 12h8m-4-4c-2 2-2 6 0 8m0-8c2 2 2 6 0 8M9 6h6" }]
  ],
  birth: [
    ["rect", { x: "5", y: "3", width: "14", height: "18", rx: "2" }],
    ["path", { d: "M8 7h8M8 10h4M8 13h3" }],
    ["circle", { cx: "15.5", cy: "16", r: "2.5" }],
    ["path", { d: "M14.2 16h2.6m-1.3-1.3v2.6" }]
  ],
  business: [
    ["path", { d: "M4 10 6 4h12l2 6" }],
    ["path", { d: "M5 10v10h14V10M4 10h16" }],
    ["path", { d: "M8 10v2m4-2v2m4-2v2" }],
    ["rect", { x: "8", y: "15", width: "4", height: "5" }],
    ["rect", { x: "14", y: "15", width: "3", height: "3" }]
  ],
  allowance: [
    ["path", { d: "M12 3 19 6v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3Z" }],
    ["path", { d: "M12 15.5 8.8 12.4a2 2 0 0 1 2.8-2.8l.4.4.4-.4a2 2 0 0 1 2.8 2.8L12 15.5Z" }]
  ],
  land: [
    ["path", { d: "m4 7 5-3 6 3 5-3v13l-5 3-6-3-5 3V7Z" }],
    ["path", { d: "M9 4v13m6-10v13" }],
    ["path", { d: "M12 8.5a3 3 0 0 0-3 3c0 2 3 5 3 5s3-3 3-5a3 3 0 0 0-3-3Zm0 2.1a.9.9 0 1 0 0 1.8.9.9 0 0 0 0-1.8Z" }]
  ]
};

const services = {
  "national-id": {
    title: ["National ID card", "राष्ट्रिय परिचयपत्र"],
    category: ["IDENTITY", "पहिचान"],
    categoryKey: "identity",
    iconClass: "icon-blue",
    keywords: "national identity card citizenship identity national id",
    summary: ["Apply, update details, or check status.", "आवेदन दिनुहोस्, विवरण सच्याउनुहोस् वा अवस्था हेर्नुहोस्।"],
    description: ["National ID application basics.", "राष्ट्रिय परिचयपत्रको आधारभूत जानकारी।"],
    steps: [
      ["Check the process with your local office.", "स्थानीय कार्यालयमा प्रक्रिया बुझ्नुहोस्।"],
      ["Bring ID documents and appointment details.", "पहिचान कागजात र भेटघाट विवरण ल्याउनुहोस्।"],
      ["Save your reference number.", "सन्दर्भ नम्बर सुरक्षित राख्नुहोस्।"]
    ]
  },
  passport: {
    title: ["Passport services", "राहदानी सेवा"],
    category: ["IDENTITY", "पहिचान"],
    categoryKey: "identity",
    iconClass: "icon-violet",
    keywords: "passport travel document identity",
    summary: ["Steps, documents, and appointments.", "चरण, कागजात र भेटघाट।"],
    description: ["Passport application basics.", "राहदानी आवेदनको आधारभूत जानकारी।"],
    steps: [
      ["Check current instructions.", "हालको निर्देशन हेर्नुहोस्।"],
      ["Bring ID documents and required photos.", "पहिचान कागजात र आवश्यक फोटो ल्याउनुहोस्।"],
      ["Confirm your appointment.", "भेटघाट पुष्टि गर्नुहोस्।"]
    ]
  },
  birth: {
    title: ["Birth registration", "जन्म दर्ता"],
    category: ["COMMUNITY", "समुदाय"],
    categoryKey: "community",
    iconClass: "icon-green",
    keywords: "birth registration civil event vital records",
    summary: ["Registration steps and documents.", "दर्ताका चरण र कागजात।"],
    description: ["Birth registration basics.", "जन्म दर्ताको आधारभूत जानकारी।"],
    steps: [
      ["Ask your ward office about the process.", "वडा कार्यालयमा प्रक्रिया बुझ्नुहोस्।"],
      ["Bring parent or guardian documents.", "अभिभावकका कागजात ल्याउनुहोस्।"],
      ["Keep the receipt.", "रसिद सुरक्षित राख्नुहोस्।"]
    ]
  },
  business: {
    title: ["Register a business", "व्यवसाय दर्ता"],
    category: ["BUSINESS", "व्यवसाय"],
    categoryKey: "business",
    iconClass: "icon-gold",
    keywords: "business registration company enterprise industry",
    summary: ["Registration steps and documents.", "दर्ताका चरण र कागजात।"],
    description: ["Business registration basics.", "व्यवसाय दर्ताको आधारभूत जानकारी।"],
    steps: [
      ["Find the correct registration office.", "उपयुक्त दर्ता कार्यालय खोज्नुहोस्।"],
      ["Check forms, fees, and documents.", "फाराम, शुल्क र कागजात बुझ्नुहोस्।"],
      ["Keep receipts and records.", "रसिद र अभिलेख सुरक्षित राख्नुहोस्।"]
    ]
  },
  allowance: {
    title: ["Social security allowance", "सामाजिक सुरक्षा भत्ता"],
    category: ["COMMUNITY", "समुदाय"],
    categoryKey: "community",
    iconClass: "icon-rose",
    keywords: "social security allowance senior citizen disability",
    summary: ["Check eligibility at your local office.", "स्थानीय कार्यालयमा योग्यता बुझ्नुहोस्।"],
    description: ["Social security allowance basics.", "सामाजिक सुरक्षा भत्ताको आधारभूत जानकारी।"],
    steps: [
      ["Ask about current eligibility.", "हालको योग्यता बुझ्नुहोस्।"],
      ["Check which documents are needed.", "आवश्यक कागजात बुझ्नुहोस्।"],
      ["Use official channels for updates.", "अद्यावधिकका लागि आधिकारिक माध्यम प्रयोग गर्नुहोस्।"]
    ]
  },
  land: {
    title: ["Land records", "जग्गा अभिलेख"],
    category: ["COMMUNITY", "समुदाय"],
    categoryKey: "community",
    iconClass: "icon-teal",
    keywords: "land records ownership property cadastral",
    summary: ["Land records and local support.", "जग्गा अभिलेख र स्थानीय सहयोग।"],
    description: ["Land record basics.", "जग्गा अभिलेखको आधारभूत जानकारी।"],
    steps: [
      ["Find your land revenue or survey office.", "मालपोत वा नापी कार्यालय खोज्नुहोस्।"],
      ["Bring parcel and ownership details.", "कित्ता र स्वामित्व विवरण ल्याउनुहोस्।"],
      ["Check the process and fees.", "प्रक्रिया र शुल्क बुझ्नुहोस्।"]
    ]
  }
};

const translations = {
  trackingLabel: ["SAMPLE STATUS", "नमुना अवस्था"],
  viewService: ["View service", "सेवा हेर्नुहोस्"]
};

let language = localStorage.getItem("nagarik-language") === "ne" ? "ne" : "en";
let activeFilter = "all";

function translated(value) {
  return value[language === "en" ? 0 : 1];
}

function createServiceIcon(id) {
  const svgNamespace = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNamespace, "svg");
  svg.setAttribute("class", "service-icon-art");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");
  serviceIconShapes[id].forEach(([tagName, attributes]) => {
    const shape = document.createElementNS(svgNamespace, tagName);
    Object.entries(attributes).forEach(([name, value]) => shape.setAttribute(name, value));
    svg.append(shape);
  });
  return svg;
}

function renderServiceCards() {
  const grid = document.querySelector("#service-grid");
  if (!grid || grid.childElementCount > 0) return;

  Object.entries(services).forEach(([id, service]) => {
    const card = document.createElement("article");
    card.className = "service-card";
    card.dataset.category = service.categoryKey;
    card.dataset.search = service.keywords;

    const top = document.createElement("div");
    top.className = "card-top";
    const icon = document.createElement("span");
    icon.className = `service-icon ${service.iconClass}`;
    icon.setAttribute("aria-hidden", "true");
    icon.append(createServiceIcon(id));
    const category = document.createElement("span");
    category.className = "card-tag";
    category.dataset.en = service.category[0];
    category.dataset.ne = service.category[1];
    category.textContent = translated(service.category);
    top.append(icon, category);

    const title = document.createElement("h3");
    title.dataset.en = service.title[0];
    title.dataset.ne = service.title[1];
    title.textContent = translated(service.title);
    const description = document.createElement("p");
    description.dataset.en = service.summary[0];
    description.dataset.ne = service.summary[1];
    description.textContent = translated(service.summary);
    const link = document.createElement("a");
    link.className = "text-link";
    link.href = `service.html?id=${encodeURIComponent(id)}`;
    const linkText = document.createElement("span");
    linkText.dataset.en = translations.viewService[0];
    linkText.dataset.ne = translations.viewService[1];
    linkText.textContent = translated(translations.viewService);
    const arrow = document.createElement("span");
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "→";
    link.append(linkText, arrow);
    card.append(top, title, description, link);
    grid.append(card);
  });
}

function filterServices() {
  const searchInput = document.querySelector("#service-search");
  const emptyState = document.querySelector("#empty-state");
  if (!searchInput) return;
  const query = searchInput.value.trim().toLocaleLowerCase();
  let visibleCount = 0;
  document.querySelectorAll(".service-card").forEach((card) => {
    const matchesCategory = activeFilter === "all" || card.dataset.category === activeFilter;
    const matchesSearch = !query || `${card.dataset.search} ${card.textContent}`.toLocaleLowerCase().includes(query);
    card.hidden = !(matchesCategory && matchesSearch);
    if (!card.hidden) visibleCount += 1;
  });
  if (emptyState) emptyState.hidden = visibleCount > 0;
}

function applyLanguage(nextLanguage) {
  language = nextLanguage;
  localStorage.setItem("nagarik-language", language);
  document.documentElement.lang = language;
  document.querySelectorAll("[data-en][data-ne]").forEach((element) => {
    element.textContent = element.dataset[language];
  });
  document.querySelectorAll("[data-placeholder-en][data-placeholder-ne]").forEach((element) => {
    element.placeholder = element.dataset[`placeholder${language === "en" ? "En" : "Ne"}`];
  });

  const languageToggle = document.querySelector("#language-toggle");
  if (languageToggle) {
    languageToggle.textContent = language === "en" ? "नेपाली" : "English";
    languageToggle.setAttribute("aria-label", language === "en" ? "Switch language to Nepali" : "Switch language to English");
  }
  document.querySelectorAll('[data-page]').forEach((link) => {
    if (link.dataset.page === document.body.dataset.currentPage) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });

  renderServiceCards();
  filterServices();
  renderServiceDetail();
}

function renderServiceDetail() {
  const detail = document.querySelector("#service-detail");
  if (!detail) return;
  const id = new URLSearchParams(window.location.search).get("id");
  const service = services[id];
  const notFound = document.querySelector("#service-not-found");
  if (!service) {
    detail.hidden = true;
    notFound.hidden = false;
    return;
  }
  notFound.hidden = true;
  detail.hidden = false;
  document.title = `${translated(service.title)} — Nagarik Sewa Demo`;
  document.querySelector("#service-title").textContent = translated(service.title);
  document.querySelector("#service-intro").textContent = translated(service.summary);
  document.querySelector("#service-category").textContent = translated(service.category);
  document.querySelector("#service-description").textContent = translated(service.description);
  const steps = document.querySelector("#service-steps");
  steps.replaceChildren(...service.steps.map((step) => {
    const item = document.createElement("li");
    item.textContent = translated(step);
    return item;
  }));
}

document.querySelectorAll("[data-service-icon]").forEach((container) => {
  container.append(createServiceIcon(container.dataset.serviceIcon));
});

document.querySelector("#language-toggle")?.addEventListener("click", () => {
  applyLanguage(language === "en" ? "ne" : "en");
});

document.querySelectorAll(".filter-button").forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    document.querySelectorAll(".filter-button").forEach((item) => item.classList.toggle("active", item === button));
    filterServices();
  });
});

document.querySelector("#service-search")?.addEventListener("input", filterServices);
document.addEventListener("keydown", (event) => {
  const searchInput = document.querySelector("#service-search");
  if (event.key === "/" && searchInput && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    searchInput.focus();
  }
});

document.querySelector("#track-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const reference = document.querySelector("#reference-number").value.trim();
  if (!reference) return;
  const result = document.querySelector("#tracking-result");
  const statusText = language === "en"
    ? `${reference}: Received (sample only).`
    : `${reference}: प्राप्त भयो (नमुना मात्र)।`;
  result.replaceChildren();
  const label = document.createElement("strong");
  label.textContent = `${translated(translations.trackingLabel)} · `;
  result.append(label, document.createTextNode(statusText));
  result.hidden = false;
});

renderServiceCards();
applyLanguage(language);
