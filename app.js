// ═══════════════════════════════════════════════════════════════════════
// app.js – Infographic Prompt Builder
// buildPrompt přesně dle buildPrompt.ts specifikace
// ═══════════════════════════════════════════════════════════════════════

const state = {
  mode: "infographic",
  detail: "Standardní",
  target: "studio",
  reviseItems: [],
};

const elements = {
  // Mode tabs
  tabInfographic: document.getElementById("tab-infographic"),
  tabComic: document.getElementById("tab-comic"),
  infographicPanel: document.getElementById("infographic-panel"),
  comicPanel: document.getElementById("comic-panel"),

  // Infographic fields
  subject: document.getElementById("subject"),
  audience: document.getElementById("audience"),
  structure: document.getElementById("structure"),
  extra: document.getElementById("extra"),
  infoLanguage: document.getElementById("info-language"),
  includeFlagPhoto: document.getElementById("include-flag-photo"),
  printFriendly: document.getElementById("print-friendly"),
  fixTypography: document.getElementById("fix-typography"),
  spellcheck: document.getElementById("spellcheck"),
  ratio: document.getElementById("ratio"),
  style: document.getElementById("style"),
  preset: document.getElementById("preset"),
  palette: document.getElementById("palette"),
  detailButtons: document.querySelectorAll("[data-detail]"),
  targetButtons: document.querySelectorAll("[data-target]"),
  copyHint: document.getElementById("copy-hint"),
  styleRequired: document.getElementById("style-required"),

  // Comic fields
  comicReviseMode: document.getElementById("comic-revise-mode"),
  comicTopic: document.getElementById("comic-topic"),
  comicAudience: document.getElementById("comic-audience"),
  comicReviseScope: document.getElementById("comic-revise-scope"),
  comicRevisePage: document.getElementById("comic-revise-page"),
  comicRevisePanel: document.getElementById("comic-revise-panel"),
  comicReviseTarget: document.getElementById("comic-revise-target"),
  comicReviseInstructions: document.getElementById("comic-revise-instructions"),
  addReviseItem: document.getElementById("add-revise-item"),
  clearReviseItems: document.getElementById("clear-revise-items"),
  reviseList: document.getElementById("revise-list"),
  comicLength: document.getElementById("comic-length"),
  comicOrientation: document.getElementById("comic-orientation"),
  comicLayout: document.getElementById("comic-layout"),
  comicTone: document.getElementById("comic-tone"),
  comicCharacters: document.getElementById("comic-characters"),
  comicStoryline: document.getElementById("comic-storyline"),
  comicStyle: document.getElementById("comic-style"),
  comicLanguage: document.getElementById("comic-language"),
  comicShortBubbles: document.getElementById("comic-short-bubbles"),
  comicConsistentCharacters: document.getElementById("comic-consistent-characters"),
  comicIncludeCaptions: document.getElementById("comic-include-captions"),
  comicContinuation: document.getElementById("comic-continuation"),
  comicPrintFriendly: document.getElementById("comic-print-friendly"),
  comicSpellcheck: document.getElementById("comic-spellcheck"),
  comicCreateOnly: document.querySelectorAll(".comic-create-only"),
  comicReviseOnly: document.querySelectorAll(".comic-revise-only"),
  infoPresetChips: document.querySelectorAll("[data-info-preset]"),
  comicPresetChips: document.querySelectorAll("[data-comic-preset]"),
  fillComicSkeleton: document.getElementById("fill-comic-skeleton"),

  // Output & actions
  output: document.getElementById("prompt-output"),
  preview: document.getElementById("hero-preview"),
  copyStatus: document.getElementById("copy-status"),
  generate: document.getElementById("generate"),
  reset: document.getElementById("reset"),
  resetTop: document.getElementById("reset-top"),
  themeToggle: document.getElementById("theme-toggle"),
  copy: document.getElementById("copy"),
  scrollToBuilder: document.getElementById("scroll-to-builder"),
};

const THEME_STORAGE_KEY = "promptBuilderTheme";

const applyTheme = (theme) => {
  const next = theme === "light" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  if (elements.themeToggle) {
    elements.themeToggle.textContent = next === "light" ? "🌙" : "☀️";
    elements.themeToggle.title =
      next === "light" ? "Přepnout na tmavý režim" : "Přepnout na světlý režim";
  }
  try {
    localStorage.setItem(THEME_STORAGE_KEY, next);
  } catch (_) {}
};

const restoreTheme = () => {
  let theme = "dark";
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === "light" || saved === "dark") theme = saved;
  } catch (_) {}
  applyTheme(theme);
};

// ── Naplnění dropdown "Styl vizuálu" z STYLE_PRESETS ──

const styleGroups = [
  {
    label: "Pro",
    ids: ["notion_kanban", "dashboard_saas", "ted_talk", "corporate_clean", "swiss_grid_style", "data_report"],
  },
  {
    label: "Fun",
    ids: ["lego_style", "gamified", "comic_book", "urban_graffiti", "pop_art", "retro_arcade"],
  },
  {
    label: "Art",
    ids: ["da_vinci_sketch", "risograph", "paper_cutout", "wes_anderson", "akvarel", "bauhaus"],
  },
  {
    label: "Tech",
    ids: ["wireframe", "neon_dark", "futurist_hud", "london_metro", "blueprint", "minimal_ui"],
  },
  {
    label: "Special",
    ids: ["vintage_poster", "claymation", "collage_papier", "mind_map_marker", "natural_sketch", "avant_garde"],
  },
  {
    label: "Kulturní / National",
    ids: ["nordic", "art_deco", "cubism_cz", "british_editorial", "american_bold", "botanical", "surreal_space", "mediterranean_mosaic"],
  },
];

const buildStyleOptions = () => {
  const emptyOpt = document.createElement("option");
  emptyOpt.value = "";
  emptyOpt.textContent = "-- Vyber styl --";
  elements.style.appendChild(emptyOpt);

  styleGroups.forEach((group) => {
    const optgroup = document.createElement("optgroup");
    optgroup.label = group.label;
    group.ids.forEach((id) => {
      const preset = STYLE_PRESETS[id];
      if (!preset) return;
      const opt = document.createElement("option");
      opt.value = preset.id;
      opt.textContent = preset.label;
      optgroup.appendChild(opt);
    });
    elements.style.appendChild(optgroup);
  });
};

// ── Sběr dat z formuláře ──

const getSelections = () => ({
  subject: elements.subject.value.trim(),
  audience: elements.audience.value,
  structure: elements.structure.value,
  extra: elements.extra.value.trim(),
  infoLanguage: elements.infoLanguage?.value || "cs",
  includeFlagPhoto: elements.includeFlagPhoto?.checked || false,
  ratio: elements.ratio.value,
  style: elements.style.value,
  preset: elements.preset?.value || "",
  palette: elements.palette.value,
  printFriendly: elements.printFriendly?.checked || false,
  fixTypography: elements.fixTypography.checked,
  spellcheck: elements.spellcheck.checked,
  detail: state.detail,
});

// ── Detail level → klíč pro byDetail ──

const getDetailKey = (detail) => {
  if (detail === "Minimalistická") return "minimalisticka";
  if (detail === "Detailní") return "detailni";
  return "standardni";
};

// ═══════════════════════════════════════════════════════════════════════
// buildPrompt – kombinace vizuálního stylu + volitelný layout preset
//
// Styl:  STYLE_PRESETS[stylVizualuId] → fallback nordic
//        (tone, visualIdentity, motifs20, flagPattern10, realPhoto5, typography)
// Layout: LAYOUT_PRESETS[layoutPresetId] → fallback výchozí text
//        (JEN layout50 a composition – pokud není vybrán, použije se výchozí)
// Paleta: applyPaletteOverride (accentColors override)
// ═══════════════════════════════════════════════════════════════════════

const buildPrompt = (data) => {
  const level = getDetailKey(data.detail);

  // ── Resolve style (fallback → nordic) ──
  const styleId = data.style?.trim();
  const styleBase = STYLE_PRESETS[styleId ?? "nordic"] ?? STYLE_PRESETS.nordic;

  // ── Resolve layout preset (JEN layout50 a composition) ──
  const layoutId = data.preset?.trim();
  const layoutPreset = (layoutId && layoutId !== "" && LAYOUT_PRESETS[layoutId]) || null;

  // Fallback layout (pokud není vybrán layout preset)
  const defaultLayout50 = "Přehledné rozvržení s jasnou hierarchií, snadná orientace v obsahu.";
  const defaultComposition = "Titulek dominuje, informace v přehledných blocích, vizuální hierarchie shora dolů.";

  const baseLayout50 = layoutPreset
    ? layoutPreset.imageStyle.layout50
    : defaultLayout50;

  const baseComposition = layoutPreset
    ? layoutPreset.imageStyle.composition
    : defaultComposition;

  const readingFlow = layoutPreset?.layoutDefinition?.readingFlow || "";
  const sectionLogic = layoutPreset?.layoutDefinition?.sectionLogic || "";

  // ── Color Mode: aplikuj režim palety (barvy + tón + kompozice + typo) ──
  const modeKey = data.palette?.trim() || "auto";
  const colorMode = applyColorModeToPromptParts({
    level: level,
    baseTone: styleBase.tone,
    baseComposition: baseComposition,
    baseTypography: `${styleBase.typography.heading} / ${styleBase.typography.body} / ${styleBase.typography.display}`,
    baseBackground: styleBase.visualIdentity.backgroundColor,
    baseTextColor: styleBase.visualIdentity.textColor,
    baseAccents: styleBase.visualIdentity.accentColors,
    modeKey: modeKey
  });

  // ── Build lines ──
  const langMap = {
    cs: "Veškerý text v obrázku musí být v českém jazyce",
    sk: "Veškerý text v obrázku musí být ve slovenském jazyce",
    en: "All text in the image must be in natural English",
    de: "Der gesamte Text im Bild muss auf Deutsch sein",
  };
  const diacriticsMap = {
    cs: "Používat fonty s plnou podporou české diakritiky (č, ř, ž, ě, ů atd.)",
    sk: "Používat fonty s plnou podporou slovenské diakritiky (č, š, ž, ľ, ť, ň, ô atd.)",
    en: "Use clean, legible typography suitable for English headings and labels",
    de: "Schriftarten mit voller Unterstützung deutscher Umlaute (ä, ö, ü, ß) verwenden",
  };
  const infoLang = data.infoLanguage || "cs";

  let resolvedConstraints = fixedConstraintsCZ()
    .replace("Veškerý text v obrázku musí být v českém jazyce", langMap[infoLang] || langMap.cs)
    .replace("Používat fonty s plnou podporou české diakritiky (č, ř, ž, ě, ů atd.)", diacriticsMap[infoLang] || diacriticsMap.cs);

  if (data.printFriendly) {
    resolvedConstraints = resolvedConstraints.replace(
      "Barvy používat se 100% sytostí, jasně a výrazně. Pastely zakázány",
      "Režim pro tisk / kopírku: světlé/bílé pozadí (úspora toneru), vysoký kontrast pro černobílý tisk"
    );
  } else if (modeKey === "pastel_soft") {
    resolvedConstraints = resolvedConstraints.replace(
      "Barvy používat se 100% sytostí, jasně a výrazně. Pastely zakázány",
      "Používat jemné pastelové tóny s dobrým kontrastem textu pro čitelnost"
    );
  }

  if (!data.includeFlagPhoto) {
    resolvedConstraints = resolvedConstraints
      .split("\n")
      .filter((line) => !line.includes("Vlajku nevkládat") && !line.includes("Reálná fotografie musí být"))
      .join("\n");
  }

  const lines = [
    `Téma infografiky: ${data.subject}`,
    `Cílové publikum: ${data.audience}`,
    `Typ struktury: ${data.structure}`,
    `Formát / Aspect ratio: ${data.ratio}`,
    data.extra ? `Další informace: ${data.extra}` : "",
    "",
    "【Designový styl】",
    `Tón: "${colorMode.tone}"`,
    "",
    "Vizuální identita:",
    `Pozadí: "${colorMode.background}"`,
    `Barva textu: "${colorMode.textColor}"`,
    `Akcentní barvy: ${colorMode.accents.map((c) => `"${c}"`).join(", ")}`,
    `Barevné omezení: "${byDetail(styleBase.visualIdentity.colorConstraints, level)}"`,
    "",
    "Styl obrazů:",
    `Rozvržení (50%): "${byDetail(baseLayout50, level, sectionLogic)}"`,
    `Motivy (20%): "${byDetail(styleBase.imageStyle.motifs20, level)}"`,
    data.includeFlagPhoto ? `Motiv vlajky (10%): "${byDetail(styleBase.imageStyle.flagPattern10, level)}"` : "",
    data.includeFlagPhoto ? `Reálná fotografie (5%): "${byDetail(styleBase.imageStyle.realPhoto5, level)}"` : "",
    `Kompozice: "${byDetail(colorMode.composition, level, readingFlow)}"`,
    "",
    "Typografie (15%):",
    `Nadpis: "${styleBase.typography.heading}"`,
    `Běžný text: "${styleBase.typography.body}"`,
    `Display: "${styleBase.typography.display}"`,
    colorMode.typography ? `Režim palety – typografie: ${colorMode.typography}` : "",
    "",
    resolvedConstraints,
    colorMode.modeRules,
  ];

  // ── UI extras (checkboxy z formuláře) ──
  if (data.fixTypography) {
    lines.push("– Oprav typografii nadpisů podle pravidel.");
  }
  if (data.spellcheck) {
    lines.push("– Zkontroluj a oprav pravopis v textu.");
  }

  return lines.filter(Boolean).join("\n");
};

// ── Naplnění dropdownů pro komiks ──

const buildComicOptions = () => {
  if (elements.comicLength && typeof COMIC_LENGTHS !== "undefined") {
    elements.comicLength.innerHTML = "";
    Object.values(COMIC_LENGTHS).forEach((item) => {
      const opt = document.createElement("option");
      opt.value = item.id;
      opt.textContent = item.label;
      elements.comicLength.appendChild(opt);
    });
  }

  if (elements.comicStyle && typeof COMIC_STYLES !== "undefined") {
    elements.comicStyle.innerHTML = "";
    Object.values(COMIC_STYLES).forEach((item) => {
      const opt = document.createElement("option");
      opt.value = item.id;
      opt.textContent = item.label;
      elements.comicStyle.appendChild(opt);
    });
  }
};

const getComicSelections = () => ({
  comicReviseMode: elements.comicReviseMode?.checked || false,
  comicTopic: elements.comicTopic?.value.trim() || "",
  comicAudience: elements.comicAudience?.value || "",
  comicReviseScope: elements.comicReviseScope?.value || "Konkrétní stránka a panel",
  comicRevisePage: elements.comicRevisePage?.value || "",
  comicRevisePanel: elements.comicRevisePanel?.value || "",
  comicReviseTarget: elements.comicReviseTarget?.value.trim() || "",
  comicReviseInstructions: elements.comicReviseInstructions?.value.trim() || "",
  comicReviseItems: state.reviseItems,
  comicLength: elements.comicLength?.value || "one_page",
  comicOrientation: elements.comicOrientation?.value || "Na šířku (Landscape)",
  comicLayout: elements.comicLayout?.value || "auto",
  comicTone: elements.comicTone?.value || "educational",
  comicCharacters: elements.comicCharacters?.value.trim() || "",
  comicStoryline: elements.comicStoryline?.value.trim() || "",
  comicStyle: elements.comicStyle?.value || "default",
  comicLanguage: elements.comicLanguage?.value || "cs",
  comicShortBubbles: elements.comicShortBubbles?.checked ?? true,
  comicConsistentCharacters: elements.comicConsistentCharacters?.checked ?? true,
  comicIncludeCaptions: elements.comicIncludeCaptions?.checked ?? true,
  comicContinuation: elements.comicContinuation?.checked || false,
  comicPrintFriendly: elements.comicPrintFriendly?.checked || false,
  comicSpellcheck: elements.comicSpellcheck?.checked || false,
});

const updateComicReviseVisibility = () => {
  const isRevise = elements.comicReviseMode?.checked || false;
  elements.comicCreateOnly.forEach((el) => el.classList.toggle("hidden", isRevise));
  elements.comicReviseOnly.forEach((el) => el.classList.toggle("hidden", !isRevise));
};

const updateCopyHint = () => {
  if (!elements.copyHint) return;
  const isComic = state.mode === "comic";
  if (state.target === "chat") {
    elements.copyHint.textContent = isComic
      ? "Kam vložit: Přímo do chatu v Gemini Notebook a odeslat. V promptu jsou uvedeny všechny parametry (typ, jazyk, délka, styl)."
      : "Kam vložit: Přímo do chatu v Gemini Notebook a odeslat. V promptu jsou uvedeny všechny parametry (typ, jazyk, formát, styl, detail).";
  } else {
    elements.copyHint.textContent = isComic
      ? "Kam vložit: Gemini Notebook → Studio → Comic → ikona tužky (vlastní instrukce)."
      : "Kam vložit: Gemini Notebook → Studio → Infographic → ikona tužky (vlastní instrukce).";
  }
};

const wrapForChat = (promptText, isComic, comicReviseMode) => {
  if (state.target !== "chat") return promptText;
  if (isComic && comicReviseMode) {
    return `Uprav existující komiks v tomto notebooku podle následujících instrukcí:\n\n${promptText}`;
  }
  if (isComic) {
    return `Na základě přiložených zdrojů v tomto notebooku vygeneruj komiks podle následujících instrukcí:\n\n${promptText}`;
  }
  const detailLabel = state.detail || "Standardní";
  return `Na základě přiložených zdrojů v tomto notebooku vygeneruj infografiku (úroveň detailu: ${detailLabel}) podle následujících instrukcí:\n\n${promptText}`;
};

const updateTarget = (target) => {
  state.target = target === "chat" ? "chat" : "studio";
  elements.targetButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.target === state.target);
  });
  updateCopyHint();
  elements.copyStatus.textContent = "";
  const current = elements.output.textContent.trim();
  const isPlaceholder =
    !current ||
    current === "Prompt bude zobrazen zde." ||
    current.startsWith("Doplň povinná pole") ||
    current.startsWith("Vyplň povinná pole") ||
    current.startsWith("Zadej téma") ||
    current.startsWith("Zadej témata");
  if (!isPlaceholder) {
    updateOutput();
  }
};

const switchMode = (mode) => {
  state.mode = mode === "comic" ? "comic" : "infographic";
  const isComic = state.mode === "comic";

  elements.infographicPanel?.classList.toggle("hidden", isComic);
  elements.comicPanel?.classList.toggle("hidden", !isComic);

  elements.tabInfographic?.classList.toggle("active", !isComic);
  elements.tabInfographic?.setAttribute("aria-selected", String(!isComic));
  elements.tabComic?.classList.toggle("active", isComic);
  elements.tabComic?.setAttribute("aria-selected", String(isComic));

  elements.copyStatus.textContent = "";
  updateCopyHint();
  const placeholder = isComic
    ? "Zadej téma komiksu (nebo požadovanou úpravu v režimu Revise) a klikni na \"Generovat prompt\"."
    : "Zadej témata a klikni na \"Generovat prompt\".";
  elements.output.textContent = placeholder;
  if (elements.preview) elements.preview.textContent = placeholder;
};

const STORAGE_KEY = "promptBuilderState_v2";

const INFO_TEACHER_PRESETS = {
  cheat_sheet: {
    audience: "SŠ / maturita (přesné definice, souvislosti, příklady)",
    structure: "Seznam / Bullets (4-5 bodů)",
    ratio: "A4 (Tisk – ve Studiu zvol Portrait)",
    style: "mind_map_marker",
    preset: "standard_grid",
    palette: "educational_blue_yellow",
    detail: "Standardní",
    printFriendly: true,
    extra: "Stručný přehled nejdůležitějších pojmů, vzorců/pravidel a 1 rychlý příklad na zapamatování.",
  },
  timeline: {
    audience: "2. stupeň ZŠ (jasná struktura, základní odborné pojmy)",
    structure: "Časová osa / Timeline",
    ratio: "16:9 (Krajina / Prezentace)",
    style: "vintage_poster",
    preset: "timeline",
    palette: "vintage_sepia",
    detail: "Standardní",
    printFriendly: false,
    extra: "Seřaď chronologicky 5–7 klíčových milníků s letopočtem a jednou jasnou větou.",
  },
  comparison: {
    audience: "2. stupeň ZŠ (jasná struktura, základní odborné pojmy)",
    structure: "Porovnání (2-3 sloupce)",
    ratio: "16:9 (Krajina / Prezentace)",
    style: "corporate_clean",
    preset: "standard_grid",
    palette: "corporate_blue_white",
    detail: "Standardní",
    printFriendly: false,
    extra: "Porovnej výhody, nevýhody a hlavní rozdíly přehledně vedle sebe.",
  },
  procedure: {
    audience: "2. stupeň ZŠ (jasná struktura, základní odborné pojmy)",
    structure: "Proces / Kroky (5-7)",
    ratio: "9:16 (Portrét / Mobile)",
    style: "natural_sketch",
    preset: "standard_grid",
    palette: "health_clean",
    detail: "Detailní",
    printFriendly: true,
    extra: "Jasné číslované kroky, potřebné pomůcky a krátké upozornění na bezpečnost / časté chyby.",
  },
  poster_a4: {
    audience: "1. stupeň ZŠ (jednoduchá slova, krátké věty, více obrázků)",
    structure: "Hierarchie / Pyramida",
    ratio: "A4 (Tisk – ve Studiu zvol Portrait)",
    style: "paper_cutout",
    preset: "research_poster",
    palette: "educational_blue_yellow",
    detail: "Minimalistická",
    printFriendly: true,
    extra: "Velký čitelný nadpis pro vyvěšení na nástěnku ve třídě, krátká hesla a výrazné ilustrace.",
  },
};

const COMIC_TEACHER_PRESETS = {
  explain: {
    revise: false,
    audience: "SŠ / maturita (přesné definice a souvislosti)",
    length: "medium",
    orientation: "Na šířku (Landscape)",
    layout: "grid_3x2",
    tone: "educational",
    style: "default",
    language: "cs",
    printFriendly: false,
    characters: "Učitel (klidný průvodce s brýlemi) a zvídavý student / studentka",
    storyline: "1. Problém nebo otázka z praxe\n2. Jednoduché vysvětlení principu\n3. Konkrétní příklad\n4. Krátké shrnutí / pointa k zapamatování",
  },
  funny: {
    revise: false,
    audience: "2. stupeň ZŠ (jasná struktura, základní pojmy)",
    length: "one_page",
    orientation: "Na šířku (Landscape)",
    layout: "grid_2x2",
    tone: "humorous",
    style: "kawaii",
    language: "cs",
    printFriendly: false,
    characters: "Dvě veselé postavy (jedna dělá častou chybu, druhá ji vtipně opraví)",
    storyline: "1. Vtipný omyl / častá chyba\n2. Překvapivá reakce\n3. Správné vysvětlení jednou větou\n4. Zapamatovatelná hláška / mnemotechnika",
  },
  history: {
    revise: false,
    audience: "2. stupeň ZŠ (jasná struktura, základní pojmy)",
    length: "medium",
    orientation: "Na šířku (Landscape)",
    layout: "dynamic_action",
    tone: "narrative",
    style: "watercolor",
    language: "cs",
    printFriendly: false,
    characters: "Historická osobnost + mladý pozorovatel / kronikář",
    storyline: "1. Atmosféra doby a místo děje\n2. Klíčová událost / rozhodnutí\n3. Důsledek pro další vývoj\n4. Závěrečná myšlenka",
  },
  safety: {
    revise: false,
    audience: "1. stupeň ZŠ (jednoduchá slova, krátké bubliny)",
    length: "one_page",
    orientation: "Na výšku (Portrait)",
    layout: "vertical_strip",
    tone: "educational",
    style: "classic_strip",
    language: "cs",
    printFriendly: true,
    characters: "Dva žáci ve třídě / laboratoři",
    storyline: "1. Riziková situace (co nedělat)\n2. Okamžité varování\n3. Správný a bezpečný postup\n4. Palec nahoru – pravidlo na závěr",
  },
  revise: {
    revise: true,
    language: "cs",
    reviseScope: "Text v dialogové bublině (speech bubble)",
    revisePage: "Stránka 1",
    revisePanel: "Panel 3",
    reviseTarget: "",
    reviseInstructions: "Zkrať text v bublině na max. 10 slov, zvětši kontrast textu a oprav případné překlepy.",
  },
};

const saveStateToStorage = () => {
  try {
    const payload = {
      mode: state.mode,
      detail: state.detail,
      target: state.target,
      infographic: getSelections(),
      comic: getComicSelections(),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch (_) {
    // localStorage může být nedostupné v anonymním režimu
  }
};

const restoreStateFromStorage = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (saved.detail) updateDetail(saved.detail);
    if (saved.target) {
      state.target = saved.target === "chat" ? "chat" : "studio";
      elements.targetButtons.forEach((b) => {
        b.classList.toggle("active", b.dataset.target === state.target);
      });
    }
    const info = saved.infographic;
    if (info) {
      if (elements.subject && info.subject) elements.subject.value = info.subject;
      if (elements.audience && info.audience) elements.audience.value = info.audience;
      if (elements.structure && info.structure) elements.structure.value = info.structure;
      if (elements.extra && info.extra) elements.extra.value = info.extra;
      if (elements.ratio && info.ratio) elements.ratio.value = info.ratio;
      if (elements.style && info.style) elements.style.value = info.style;
      if (elements.preset && info.preset) elements.preset.value = info.preset;
      if (elements.palette && info.palette) elements.palette.value = info.palette;
      if (elements.infoLanguage && info.infoLanguage) elements.infoLanguage.value = info.infoLanguage;
      if (elements.includeFlagPhoto) elements.includeFlagPhoto.checked = Boolean(info.includeFlagPhoto);
      if (elements.printFriendly) elements.printFriendly.checked = Boolean(info.printFriendly);
      if (elements.fixTypography) elements.fixTypography.checked = Boolean(info.fixTypography);
      if (elements.spellcheck) elements.spellcheck.checked = Boolean(info.spellcheck);
    }
    const comic = saved.comic;
    if (comic) {
      state.reviseItems = Array.isArray(comic.comicReviseItems) ? comic.comicReviseItems : [];
      renderReviseList();
      if (elements.comicReviseMode) elements.comicReviseMode.checked = Boolean(comic.comicReviseMode);
      if (elements.comicTopic && comic.comicTopic) elements.comicTopic.value = comic.comicTopic;
      if (elements.comicAudience && comic.comicAudience) elements.comicAudience.value = comic.comicAudience;
      if (elements.comicReviseScope && comic.comicReviseScope) elements.comicReviseScope.value = comic.comicReviseScope;
      if (elements.comicRevisePage && typeof comic.comicRevisePage === "string") elements.comicRevisePage.value = comic.comicRevisePage;
      if (elements.comicRevisePanel && typeof comic.comicRevisePanel === "string") elements.comicRevisePanel.value = comic.comicRevisePanel;
      if (elements.comicReviseTarget && comic.comicReviseTarget) elements.comicReviseTarget.value = comic.comicReviseTarget;
      if (elements.comicReviseInstructions && comic.comicReviseInstructions) elements.comicReviseInstructions.value = comic.comicReviseInstructions;
      if (elements.comicLength && comic.comicLength) elements.comicLength.value = comic.comicLength;
      if (elements.comicOrientation && comic.comicOrientation) elements.comicOrientation.value = comic.comicOrientation;
      if (elements.comicLayout && comic.comicLayout) elements.comicLayout.value = comic.comicLayout;
      if (elements.comicTone && comic.comicTone) elements.comicTone.value = comic.comicTone;
      if (elements.comicCharacters && comic.comicCharacters) elements.comicCharacters.value = comic.comicCharacters;
      if (elements.comicStoryline && comic.comicStoryline) elements.comicStoryline.value = comic.comicStoryline;
      if (elements.comicStyle && comic.comicStyle) elements.comicStyle.value = comic.comicStyle;
      if (elements.comicLanguage && comic.comicLanguage) elements.comicLanguage.value = comic.comicLanguage;
      if (elements.comicShortBubbles && typeof comic.comicShortBubbles === "boolean") elements.comicShortBubbles.checked = comic.comicShortBubbles;
      if (elements.comicConsistentCharacters && typeof comic.comicConsistentCharacters === "boolean") elements.comicConsistentCharacters.checked = comic.comicConsistentCharacters;
      if (elements.comicIncludeCaptions && typeof comic.comicIncludeCaptions === "boolean") elements.comicIncludeCaptions.checked = comic.comicIncludeCaptions;
      if (elements.comicContinuation) elements.comicContinuation.checked = Boolean(comic.comicContinuation);
      if (elements.comicPrintFriendly) elements.comicPrintFriendly.checked = Boolean(comic.comicPrintFriendly);
      if (elements.comicSpellcheck) elements.comicSpellcheck.checked = Boolean(comic.comicSpellcheck);
    }
    updateComicReviseVisibility();
    updateStyleRequired();
    if (saved.mode === "comic" || saved.mode === "infographic") {
      switchMode(saved.mode);
    }
  } catch (_) {
    // Poškozená data v localStorage ignorujeme
  }
};

const applyInfoTeacherPreset = (key) => {
  const p = INFO_TEACHER_PRESETS[key];
  if (!p) return;
  if (elements.audience) elements.audience.value = p.audience;
  if (elements.structure) elements.structure.value = p.structure;
  if (elements.ratio) elements.ratio.value = p.ratio;
  if (elements.style) elements.style.value = p.style;
  if (elements.preset) elements.preset.value = p.preset;
  if (elements.palette) elements.palette.value = p.palette;
  if (elements.printFriendly) elements.printFriendly.checked = Boolean(p.printFriendly);
  if (elements.extra && !elements.extra.value.trim()) elements.extra.value = p.extra;
  updateDetail(p.detail || "Standardní");
  updateStyleRequired();
  saveStateToStorage();
  elements.copyStatus.textContent = "⚡ Šablona načtena – stačí doplnit téma.";
  elements.subject?.focus();
};

const applyComicTeacherPreset = (key) => {
  const p = COMIC_TEACHER_PRESETS[key];
  if (!p) return;
  if (elements.comicReviseMode) elements.comicReviseMode.checked = Boolean(p.revise);
  updateComicReviseVisibility();
  if (elements.comicLanguage && p.language) elements.comicLanguage.value = p.language;
  if (p.revise) {
    if (elements.comicReviseScope && p.reviseScope) {
      elements.comicReviseScope.value = p.reviseScope;
    }
    if (elements.comicRevisePage && p.revisePage !== undefined) {
      elements.comicRevisePage.value = p.revisePage;
    }
    if (elements.comicRevisePanel && p.revisePanel !== undefined) {
      elements.comicRevisePanel.value = p.revisePanel;
    }
    if (elements.comicReviseTarget && p.reviseTarget !== undefined && !elements.comicReviseTarget.value.trim()) {
      elements.comicReviseTarget.value = p.reviseTarget;
    }
    if (elements.comicReviseInstructions) {
      elements.comicReviseInstructions.value = p.reviseInstructions || "";
    }
    elements.comicReviseInstructions?.focus();
  } else {
    if (elements.comicAudience) elements.comicAudience.value = p.audience;
    if (elements.comicLength) elements.comicLength.value = p.length;
    if (elements.comicOrientation) elements.comicOrientation.value = p.orientation;
    if (elements.comicLayout) elements.comicLayout.value = p.layout;
    if (elements.comicTone) elements.comicTone.value = p.tone;
    if (elements.comicStyle) elements.comicStyle.value = p.style;
    if (elements.comicPrintFriendly) elements.comicPrintFriendly.checked = Boolean(p.printFriendly);
    if (elements.comicCharacters && !elements.comicCharacters.value.trim()) {
      elements.comicCharacters.value = p.characters || "";
    }
    if (elements.comicStoryline && !elements.comicStoryline.value.trim()) {
      elements.comicStoryline.value = p.storyline || "";
    }
    elements.comicTopic?.focus();
  }
  saveStateToStorage();
  elements.copyStatus.textContent = "⚡ Šablona komiksu načtena – stačí doplnit téma.";
};

// ── Dynamická hvězdička u "Styl vizuálu" ──

const updateStyleRequired = () => {
  const preset = elements.preset?.value?.trim();
  if (elements.styleRequired) {
    elements.styleRequired.textContent = preset ? " (volitelné)" : "*";
  }
};

// ── Output ──

const renderReviseList = () => {
  if (!elements.reviseList) return;
  elements.reviseList.innerHTML = "";
  elements.clearReviseItems?.classList.toggle("hidden", state.reviseItems.length === 0);

  state.reviseItems.forEach((item, index) => {
    const row = document.createElement("div");
    row.className = "revise-item";

    const content = document.createElement("div");
    const meta = document.createElement("div");
    meta.className = "revise-item-meta";
    const loc = [item.page, item.panel, item.target].filter(Boolean).join(" – ");
    meta.textContent = `${index + 1}. ${loc || "Celý komiks"} (${item.scope})`;

    const text = document.createElement("div");
    text.className = "revise-item-text";
    text.textContent = item.instructions;

    content.appendChild(meta);
    content.appendChild(text);

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "revise-item-remove";
    removeBtn.title = "Odstranit úpravu";
    removeBtn.textContent = "×";
    removeBtn.addEventListener("click", () => {
      state.reviseItems.splice(index, 1);
      renderReviseList();
      saveStateToStorage();
    });

    row.appendChild(content);
    row.appendChild(removeBtn);
    elements.reviseList.appendChild(row);
  });
};

const addCurrentReviseItem = () => {
  const instructions = elements.comicReviseInstructions?.value.trim() || "";
  if (!instructions) {
    elements.copyStatus.textContent = "Nejdříve napiš požadovanou změnu pro tuto stránku.";
    elements.comicReviseInstructions?.focus();
    return;
  }
  state.reviseItems.push({
    scope: elements.comicReviseScope?.value || "Konkrétní stránka a panel",
    page: elements.comicRevisePage?.value || "",
    panel: elements.comicRevisePanel?.value || "",
    target: elements.comicReviseTarget?.value.trim() || "",
    instructions,
  });
  if (elements.comicReviseTarget) elements.comicReviseTarget.value = "";
  if (elements.comicReviseInstructions) elements.comicReviseInstructions.value = "";
  renderReviseList();
  saveStateToStorage();
  elements.copyStatus.textContent = `✓ Úprava uložena do seznamu (${state.reviseItems.length}). Můžeš vybrat další stránku nebo kliknout na Generovat prompt.`;
};

const updateOutput = () => {
  if (state.mode === "comic") {
    const comicData = getComicSelections();
    const missing = [];
    if (comicData.comicReviseMode) {
      if (!comicData.comicReviseInstructions && state.reviseItems.length === 0) {
        missing.push("Požadovaná změna (nebo přidej úpravu do seznamu)");
      }
    } else {
      if (!comicData.comicTopic) missing.push("Téma komiksu");
      if (!comicData.comicAudience) missing.push("Cílové publikum");
    }
    if (missing.length) {
      const msg = `Doplň povinná pole: ${missing.join(", ")}.`;
      elements.output.textContent = msg;
      if (elements.preview) elements.preview.textContent = msg;
      return;
    }
    const prompt = wrapForChat(
      buildComicPrompt(comicData),
      true,
      comicData.comicReviseMode
    );
    elements.output.textContent = prompt;
    if (elements.preview) elements.preview.textContent = prompt;
    return;
  }

  const data = getSelections();
  const hasVisualStyle = data.style || data.preset;
  const missing = [];
  if (!data.subject) missing.push("Téma / Hlavní předmět");
  if (!data.audience) missing.push("Cílové publikum");
  if (!data.structure) missing.push("Typ struktury");
  if (!data.ratio) missing.push("Formát / Aspect ratio");
  if (!hasVisualStyle) missing.push("Styl vizuálu nebo Layout preset");
  if (missing.length) {
    const msg = `Doplň povinná pole: ${missing.join(", ")}.`;
    elements.output.textContent = msg;
    if (elements.preview) elements.preview.textContent = msg;
    return;
  }
  const prompt = wrapForChat(buildPrompt(data), false, false);
  elements.output.textContent = prompt;
  if (elements.preview) elements.preview.textContent = prompt;
};

// ── Reset ──

const resetAll = (clearStorage = true) => {
  // Infographic reset
  elements.subject.value = "";
  elements.audience.value = "";
  elements.structure.value = "";
  elements.extra.value = "";
  if (elements.infoLanguage) elements.infoLanguage.value = "cs";
  if (elements.includeFlagPhoto) elements.includeFlagPhoto.checked = false;
  if (elements.printFriendly) elements.printFriendly.checked = false;
  elements.fixTypography.checked = false;
  elements.spellcheck.checked = false;
  elements.ratio.value = "";
  elements.style.value = "";
  if (elements.preset) elements.preset.value = "";
  elements.palette.value = "auto";
  state.detail = "Standardní";
  elements.detailButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.detail === state.detail);
  });

  // Comic reset
  if (elements.comicReviseMode) elements.comicReviseMode.checked = false;
  if (elements.comicTopic) elements.comicTopic.value = "";
  if (elements.comicAudience) elements.comicAudience.value = "";
  if (elements.comicReviseScope) elements.comicReviseScope.value = "Konkrétní stránka a panel";
  if (elements.comicRevisePage) elements.comicRevisePage.value = "";
  if (elements.comicRevisePanel) elements.comicRevisePanel.value = "";
  if (elements.comicReviseTarget) elements.comicReviseTarget.value = "";
  if (elements.comicReviseInstructions) elements.comicReviseInstructions.value = "";
  state.reviseItems = [];
  renderReviseList();
  if (elements.comicLength) elements.comicLength.value = "one_page";
  if (elements.comicOrientation) elements.comicOrientation.value = "Na šířku (Landscape)";
  if (elements.comicLayout) elements.comicLayout.value = "auto";
  if (elements.comicTone) elements.comicTone.value = "educational";
  if (elements.comicCharacters) elements.comicCharacters.value = "";
  if (elements.comicStoryline) elements.comicStoryline.value = "";
  if (elements.comicStyle) elements.comicStyle.value = "default";
  if (elements.comicLanguage) elements.comicLanguage.value = "cs";
  if (elements.comicShortBubbles) elements.comicShortBubbles.checked = true;
  if (elements.comicConsistentCharacters) elements.comicConsistentCharacters.checked = true;
  if (elements.comicIncludeCaptions) elements.comicIncludeCaptions.checked = true;
  if (elements.comicContinuation) elements.comicContinuation.checked = false;
  if (elements.comicPrintFriendly) elements.comicPrintFriendly.checked = false;
  if (elements.comicSpellcheck) elements.comicSpellcheck.checked = false;
  updateComicReviseVisibility();

  if (clearStorage) {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (_) {}
  }

  elements.output.textContent = "Prompt bude zobrazen zde.";
  if (elements.preview) elements.preview.textContent = "Zadej témata a klikni na \"Generovat prompt\".";
  elements.copyStatus.textContent = "";
  updateStyleRequired();
};

// ── Detail level ──

const updateDetail = (detail) => {
  state.detail = detail;
  elements.detailButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.detail === detail);
  });
};

// ── Kopírování ──

const copyPrompt = async () => {
  const text = elements.output.textContent.trim();
  const isPlaceholder =
    !text ||
    text === "Prompt bude zobrazen zde." ||
    text.startsWith("Doplň povinná pole") ||
    text.startsWith("Vyplň povinná pole") ||
    text.startsWith("Zadej téma") ||
    text.startsWith("Zadej témata");
  if (isPlaceholder) {
    elements.copyStatus.textContent = "Nejprve vygeneruj prompt.";
    return;
  }
  try {
    await navigator.clipboard.writeText(text);
    elements.copyStatus.textContent = "✓ Zkopírováno do schránky.";
  } catch (error) {
    // Fallback pro file:// nebo prohlížeče bez Clipboard API
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    try {
      const ok = document.execCommand("copy");
      elements.copyStatus.textContent = ok
        ? "✓ Zkopírováno do schránky."
        : "Nelze kopírovat automaticky, označ text ručně.";
    } catch (_) {
      elements.copyStatus.textContent =
        "Nelze kopírovat automaticky, označ text ručně.";
    }
    document.body.removeChild(textarea);
  }
};

// ── Init ──

const init = () => {
  restoreTheme();
  buildStyleOptions();
  buildComicOptions();
  resetAll(false);
  restoreStateFromStorage();
  updateStyleRequired();
  updateCopyHint();

  elements.themeToggle?.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") || "dark";
    applyTheme(current === "light" ? "dark" : "light");
  });

  elements.tabInfographic?.addEventListener("click", () => {
    switchMode("infographic");
    saveStateToStorage();
  });
  elements.tabComic?.addEventListener("click", () => {
    switchMode("comic");
    saveStateToStorage();
  });
  elements.targetButtons.forEach((button) => {
    button.addEventListener("click", () => {
      updateTarget(button.dataset.target);
      saveStateToStorage();
    });
  });
  elements.infoPresetChips.forEach((btn) => {
    btn.addEventListener("click", () => applyInfoTeacherPreset(btn.dataset.infoPreset));
  });
  elements.comicPresetChips.forEach((btn) => {
    btn.addEventListener("click", () => applyComicTeacherPreset(btn.dataset.comicPreset));
  });
  elements.fillComicSkeleton?.addEventListener("click", () => {
    if (!elements.comicStoryline) return;
    elements.comicStoryline.value =
      "1. Problém nebo otázka z praxe\n2. Jednoduché vysvětlení principu\n3. Konkrétní příklad\n4. Shrnutí / pointa k zapamatování";
    saveStateToStorage();
    elements.copyStatus.textContent = "✨ Kostra děje vložena.";
  });
  elements.comicReviseMode?.addEventListener("change", () => {
    updateComicReviseVisibility();
    elements.copyStatus.textContent = "";
    saveStateToStorage();
  });
  elements.addReviseItem?.addEventListener("click", addCurrentReviseItem);
  elements.clearReviseItems?.addEventListener("click", () => {
    state.reviseItems = [];
    renderReviseList();
    saveStateToStorage();
  });

  elements.preset?.addEventListener("change", () => {
    updateStyleRequired();
    elements.copyStatus.textContent = "";
    saveStateToStorage();
  });

  elements.detailButtons.forEach((button) => {
    button.addEventListener("click", () => {
      updateDetail(button.dataset.detail);
      saveStateToStorage();
    });
  });

  elements.generate.addEventListener("click", () => {
    updateOutput();
    saveStateToStorage();
  });
  elements.reset.addEventListener("click", () => resetAll(true));
  elements.resetTop.addEventListener("click", () => resetAll(true));
  elements.copy.addEventListener("click", copyPrompt);

  elements.scrollToBuilder?.addEventListener("click", () => {
    document.getElementById("builder").scrollIntoView({ behavior: "smooth" });
  });

  [
    elements.subject,
    elements.audience,
    elements.structure,
    elements.extra,
    elements.ratio,
    elements.style,
    elements.preset,
    elements.palette,
    elements.infoLanguage,
    elements.includeFlagPhoto,
    elements.printFriendly,
    elements.fixTypography,
    elements.spellcheck,
    elements.comicTopic,
    elements.comicAudience,
    elements.comicReviseScope,
    elements.comicRevisePage,
    elements.comicRevisePanel,
    elements.comicReviseTarget,
    elements.comicReviseInstructions,
    elements.comicLength,
    elements.comicOrientation,
    elements.comicLayout,
    elements.comicTone,
    elements.comicCharacters,
    elements.comicStoryline,
    elements.comicStyle,
    elements.comicLanguage,
    elements.comicShortBubbles,
    elements.comicConsistentCharacters,
    elements.comicIncludeCaptions,
    elements.comicContinuation,
    elements.comicPrintFriendly,
    elements.comicSpellcheck,
  ].filter(Boolean).forEach((field) => {
    field.addEventListener("change", () => {
      elements.copyStatus.textContent = "";
      saveStateToStorage();
    });
  });
};

init();
