// ═══════════════════════════════════════════════════════════════════════
// styles/comicPresets.js – Presety pro komiksy v Gemini Notebook (Studio)
// Navrženo pro nativní funkci Comic (Nano Banana 3, spuštěno 12/2026)
// ═══════════════════════════════════════════════════════════════════════

const COMIC_STYLES = {
  default: {
    id: "default",
    label: "Výchozí (Default – čistý moderní komiks)",
    prompt: "Čistý moderní digitální komiks s jasnými obrysy, vyváženou barevností a výraznou mimikou postav.",
  },
  watercolor: {
    id: "watercolor",
    label: "Akvarel (Watercolor)",
    prompt: "Ručně malovaný akvarelový styl s jemnými barevnými přechody, texturou papíru a měkkými inkoustovými konturami.",
  },
  kawaii: {
    id: "kawaii",
    label: "Kawaii (roztomilý, přátelský)",
    prompt: "Kawaii ilustrační styl s velkýma výraznýma očima, oblými tvary, hravými ikonkami a přátelskou atmosférou.",
  },
  fantasy: {
    id: "fantasy",
    label: "Fantasy (dobrodružný, magický)",
    prompt: "Bohatě ilustrovaný fantasy komiks s dramatickým nasvícením, detailním prostředím a epickou atmosférou.",
  },
  us_comic_90s: {
    id: "us_comic_90s",
    label: "Americký komiks (90. léta)",
    prompt: "Dynamický styl amerického komiksu 90. let s výrazným inkoustovým šrafováním, silnými stíny, dramatickými úhly kamery a sytými barvami.",
  },
  manga: {
    id: "manga",
    label: "Manga / Anime",
    prompt: "Manga / anime styl s expresivními obličeji, rychlostními liniemi (speed lines), výrazným rámováním panelů a filmovou kompozicí.",
  },
  classic_strip: {
    id: "classic_strip",
    label: "Klasický strip / Cartoon",
    prompt: "Klasický novinový komiksový strip s jednoduchou, svižnou kresbou, přehlednými postavami a čistým pozadím.",
  },
  indie_graphic_novel: {
    id: "indie_graphic_novel",
    label: "Indie grafický román",
    prompt: "Autorský indie grafický román s osobitou linkou, omezenou stylovou paletou a klidným, atmosférickým tempem vyprávění.",
  },
  noir_bw: {
    id: "noir_bw",
    label: "Noir (černobílý, vysoký kontrast)",
    prompt: "Černobílý noir komiks s vysokým kontrastem, silnými stíny (chiaroscuro) a filmovou atmosférou.",
  },
  vintage_retro: {
    id: "vintage_retro",
    label: "Retro / Vintage komiks",
    prompt: "Retro komiks z poloviny 20. století s jemným rastrováním (halftone dots), mírně zažloutlým papírem a klasickou typografií bublin.",
  },
  sketchnote: {
    id: "sketchnote",
    label: "Školní sketchnote",
    prompt: "Ručně kreslený sketchnote komiks jako z učebnice nebo sešitu – fix, zvýrazňovače, šipky, jednoduché postavičky a jasné vysvětlující poznámky.",
  },
};

const COMIC_LENGTHS = {
  one_page: {
    id: "one_page",
    label: "Jednostránkový (One-page)",
    instruction: "Jednostránkový ucelený komiks, který shrne téma na jedné přehledné stránce.",
  },
  medium: {
    id: "medium",
    label: "Střední (Medium – 3–5 stránek)",
    instruction: "Středně dlouhý sekvenční komiks (3–5 stránek) s jasným úvodem, rozvinutím a pointou/závěrem.",
  },
  long: {
    id: "long",
    label: "Dlouhý (Long – vícedílný příběh)",
    instruction: "Delší příběhový komiks rozdělený do logických kapitol/stránek s plynulým tempem a propracovaným vysvětlením tématu.",
  },
};

const COMIC_PANEL_LAYOUTS = {
  auto: "Volné dynamické rozvržení panelů podle rytmu vyprávění.",
  grid_3x2: "Přehledná mřížka 3×2 (6 rovnoměrných panelů na stránku) se čtivým postupem zleva doprava a shora dolů.",
  grid_2x2: "Čistá mřížka 2×2 (4 větší panely na stránku) s dostatkem prostoru pro dialogy i detailní kresbu.",
  vertical_strip: "Vertikální komiksový strip (panely pod sebou) optimalizovaný pro čtení na mobilu a scrollování.",
  dynamic_action: "Dynamické komiksové panely různých velikostí (velký úvodní panel + menší akční panely + výrazný závěrečný panel).",
};

const COMIC_TONES = {
  educational: "Vzdělávací, srozumitelný a vysvětlující – převádí složité pojmy do jasných situací.",
  humorous: "Humorný, lehký a zapamatovatelný – využívá vtipné situace a nadsázku bez ztráty faktické přesnosti.",
  dramatic: "Dramatický a napínavý – buduje konflikt, zvrat a silné finále.",
  motivational: "Motivační a inspirativní – ukazuje překonání překážky a pozitivní posun.",
  narrative: "Příběhový / historický – vede čtenáře dějem s jasnou chronologií a atmosférou doby.",
  professional: "Věcný, přátelsky profesionální (B2B) – vhodný pro firemní školení, onboarding nebo prezentace.",
};

const COMIC_LANGUAGES = {
  cs: {
    label: "Čeština",
    constraint: "Veškerý text v bublinách, popiscích a nadpisech musí být v českém jazyce s plnou podporou české diakritiky (č, ř, ž, ě, ů, á, í, ý atd.).",
  },
  sk: {
    label: "Slovenština",
    constraint: "Veškerý text v bublinách, popiscích a nadpisech musí být ve slovenském jazyce s plnou podporou slovenské diakritiky.",
  },
  en: {
    label: "Angličtina",
    constraint: "All text inside speech bubbles, captions, and titles must be written in natural English.",
  },
  de: {
    label: "Němčina",
    constraint: "Der gesamte Text in Sprechblasen, Erzählkästen und Überschriften muss auf Deutsch verfasst sein.",
  },
};

function buildComicPrompt(data) {
  const style = COMIC_STYLES[data.comicStyle] || COMIC_STYLES.default;
  const length = COMIC_LENGTHS[data.comicLength] || COMIC_LENGTHS.one_page;
  const layoutText = COMIC_PANEL_LAYOUTS[data.comicLayout] || COMIC_PANEL_LAYOUTS.auto;
  const toneText = COMIC_TONES[data.comicTone] || COMIC_TONES.educational;
  const lang = COMIC_LANGUAGES[data.comicLanguage] || COMIC_LANGUAGES.cs;

  // Revise režim – úprava jedné nebo více stránek/panelů v jednom uceleném promptu
  if (data.comicReviseMode) {
    const items = [];
    if (Array.isArray(data.comicReviseItems)) {
      data.comicReviseItems.forEach((it) => {
        if (it && it.instructions && it.instructions.trim()) {
          items.push(it);
        }
      });
    }
    if (data.comicReviseInstructions && data.comicReviseInstructions.trim()) {
      items.push({
        scope: data.comicReviseScope,
        page: data.comicRevisePage,
        panel: data.comicRevisePanel,
        target: data.comicReviseTarget,
        instructions: data.comicReviseInstructions.trim(),
      });
    }

    const lines = [
      "【Úprava komiksu (Gemini Notebook – Revise)】",
      items.length > 1
        ? `Počet naplánovaných úprav: ${items.length} (proveď všechny níže uvedené změny):`
        : "",
    ];

    items.forEach((it, idx) => {
      const locationParts = [it.page, it.panel, it.target].filter(Boolean);
      const header = items.length > 1 ? `\n${idx + 1}. úprava:` : "";
      if (header) lines.push(header);
      if (it.scope) lines.push(`Typ úpravy: ${it.scope}`);
      if (locationParts.length) lines.push(`Cílová stránka / panel: ${locationParts.join(" – ")}`);
      lines.push(`Požadovaná změna: ${it.instructions}`);
    });

    lines.push(
      "",
      data.comicCharacters
        ? `Zachovat vzhled postav: ${data.comicCharacters}`
        : "Zachovat přesně stejný vzhled postav, barevnou paletu a styl kresby z předchozí verze.",
      "",
      "【Důležitá omezení】",
      `– ${lang.constraint}`,
      items.length > 1
        ? "– Upravit pouze vypsané panely/stránky, ostatní části komiksu ponechat beze změny."
        : "– Upravit pouze požadovaný panel/stránku, zbytek komiksu ponechat beze změny.",
      data.comicShortBubbles
        ? "– Text v upravených bublinách udržet krátký, přirozený a dobře čitelný."
        : "",
      data.comicPrintFriendly
        ? "– Režim pro tisk / kopírku: použij světlé/bílé pozadí, silný kontrast pro černobílý tisk a dobře čitelné písmo i po zmenšení na A5."
        : "",
      data.comicSpellcheck
        ? "– Zkontroluj a oprav pravopis i interpunkci v upraveném textu."
        : ""
    );
    return lines.filter(Boolean).join("\n");
  }

  const lines = [
    `Téma komiksu: ${data.comicTopic}`,
    `Cílové publikum: ${data.comicAudience}`,
    `Délka a formát: ${length.label} | ${data.comicOrientation}`,
    `Tón vyprávění: ${toneText}`,
    data.comicCharacters ? `Hlavní postavy: ${data.comicCharacters}` : "",
    data.comicStoryline ? `Děj / klíčové scény a fakta: ${data.comicStoryline}` : "",
    "",
    "【Struktura a rozvržení】",
    length.instruction,
    `Panely: ${layoutText}`,
    data.comicContinuation
      ? "Pokračování série: Použij přesně stejný vizuální styl a stejný design postav jako v předchozím díle."
      : "",
    "",
    "【Vizuální styl komiksu】",
    `Styl kresby: ${style.label}`,
    style.prompt,
    data.comicIncludeCaptions
      ? "Vypravěčské boxy (captions): Zahrnout krátké popisné boxy nahoře/dole v panelech pro jasnou návaznost děje."
      : "Vypravěčské boxy: Používat minimálně, děj táhnout hlavně přes dialogy v bublinách a akci v obraze.",
    "",
    "【Důležitá omezení】",
    `– ${lang.constraint}`,
    "– Vycházej výhradně z přiložených zdrojů v notebooku; nevymýšlej nepodložená fakta.",
    data.comicShortBubbles
      ? "– Dialogy v bublinách musí být krátké (max. 1–2 stručné věty na bublinu) a dobře čitelné."
      : "",
    data.comicConsistentCharacters
      ? "– Udržuj přísnou vizuální konzistenci postav (účes, oblečení, barvy, proporce) napříč všemi panely."
      : "",
    "– Instrukce promptu a technické specifikace se nesmí zobrazit v obraze.",
    data.comicPrintFriendly
      ? "– Režim pro tisk / kopírku: použij světlé/bílé pozadí (úspora toneru), vysoký kontrast vhodný pro černobílý tisk a dostatečně velké písmo v bublinách i po zmenšení na A5."
      : "",
    data.comicSpellcheck
      ? "– Zkontroluj a oprav pravopis v textu všech bublin a popisků."
      : "",
  ];

  return lines.filter(Boolean).join("\n");
}
