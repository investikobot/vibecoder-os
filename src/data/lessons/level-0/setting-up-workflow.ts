import type { Lesson } from "@/types";

export const lesson: Lesson = {
  id: "l0-setting-up-workflow",
  levelId: "level-0",
  slug: "setting-up-workflow",
  order: 6,
  title: "Jak si nastavit workflow",
  shortDescription:
    "Postav si efektivní pracovní proces pro tvorbu aplikací s AI.",
  objective:
    "Budeš mít jasný workflow: od nápadu přes zadání AI až po ověření výstupu. Žádné chaotické skákání mezi nástroji.",
  whyItMatters:
    "Bez workflow ztrácíš čas přepínáním kontextu, opakováním promptů a hledáním, kde jsi skončil/a. Workflow je systém, který ti umožní tvořit efektivně a opakovatelně — ne jen jednou, ale pokaždé.",
  mentalModel:
    "Tvůj workflow je výrobní linka: vstup (úkol) → příprava (rozklad + kontext) → výroba (AI prompt) → kontrola (review) → výstup (hotový kód). Každý krok má své místo. Přeskočíš-li přípravu, kontrola bude bolet.",
  buildTask: {
    description: "Nastav si svůj první vibe coding workflow.",
    steps: [
      {
        instruction:
          "Nainstaluj VS Code (code.visualstudio.com), pokud ho ještě nemáš. Je zdarma a je to standard pro web development.",
      },
      {
        instruction:
          "Nastav si pracovní stanici: editor vlevo, AI chat vpravo. Dva monitory jsou ideální, ale stačí dvě okna vedle sebe. Tohle je tvůj základní setup pro vibe coding.",
      },
      {
        instruction: "Vytvoř si systém pro organizaci — poznámky, prompty, chyby:",
        codeBlock: {
          label: "Struktura poznámek",
          language: "text",
          code: "Můj projekt/\n├── kontext.md       (tech stack, cíl, aktuální stav)\n├── prompty.md       (fungující prompty k opakovanému použití)\n├── chyby.md         (co nefungovalo a proč)\n└── dalsi-kroky.md   (co je potřeba udělat)",
        },
      },
      {
        instruction: "Zapiš si svůj projektový kontext — 5–10 řádků. Tohle budeš vkládat na začátek promptů:",
        codeBlock: {
          label: "Šablona projektového kontextu",
          language: "text",
          code: "PROJEKT: [název]\nSTACK: [Next.js, TypeScript, Tailwind, Supabase]\nCÍL: [co aplikace dělá, pro koho]\nAKTUÁLNÍ STAV: [co už existuje, na čem pracuji]\nKONVENCE: [pojmenování, struktura složek, styl kódu]",
        },
      },
    ],
  },
  aiPrompts: {
    chatgpt:
      "Navrhni mi efektivní workflow pro vibe coding. Jsem začátečník, používám VS Code, ChatGPT a Claude. Chci jednoduchý 5-krokový proces: od úkolu přes prompt až po ověřený kód. Formátuj jako checklist.",
    claude:
      "Pomoz mi nastavit produktivní workflow pro tvorbu aplikací s AI. Používám VS Code a dva monitory. Chci systém, který minimalizuje přepínání kontextu a maximalizuje kvalitu výstupu. Navrhni konkrétní kroky, ne obecné rady.",
    tip: "Pro workflow je klíčové znát, kdy který nástroj použít. Jednoduchá pomůcka: Rozklad problému → ChatGPT. Implementace → Claude. Ověření API → Perplexity. Vizuální kontrola → Gemini. Tohle je tvůj AI routing — nauč se ho a ušetříš hodiny.",
  },
  realityCheck: [
    {
      label: "Máš nainstalovaný editor (VS Code nebo jiný)?",
      type: "manual",
      hint: "VS Code je standard. Stáhni na code.visualstudio.com.",
    },
    {
      label: "Máš pracovní setup: editor + AI vedle sebe?",
      type: "visual",
      hint: "Dva monitory nebo dvě okna vedle sebe. Přepínání Alt+Tab zpomaluje.",
    },
    {
      label: "Máš zapsaný projektový kontext, který vložíš do promptu?",
      type: "manual",
      hint: "Pokud ne, vyplň šablonu z Build Task teď. Stačí 5 řádků.",
    },
    {
      label: "Máš systém pro ukládání fungujících promptů?",
      type: "manual",
      hint: "Soubor, Notion, poznámky — cokoliv. Hlavně to ukládej. Dobrý prompt se hodí znovu.",
    },
  ],
  commonMistakes: [
    "Nemít žádný systém — chaoticky přepínat mezi 5 nástroji bez plánu.",
    "Neukládat si fungující prompty — psát je pokaždé znovu od nuly.",
    "Nezapisovat si chyby a jejich řešení — opakovat stejné problémy.",
    "Příliš složitý workflow — začni jednoduše a přidávej, až když víš co potřebuješ.",
  ],
  miniChallenge:
    "Projdi celý svůj workflow od začátku do konce na jednoduchém úkolu: 'Vytvoř tlačítko s hover efektem v Tailwindu.' Zapiš si čas a kroky. Kde jsi ztratil/a nejvíc času?",
  proUpgrade:
    "Nastav si Claude Project s kontextem svého projektu. Nebo vytvoř Custom GPT s vlastními instrukcemi. Tím máš kontext vždy připravený — nemusíš ho opakovat v každém promptu.",
  reflectionPrompts: {
    understood: "Jaké kroky má tvůj workflow? Dokážeš je vyjmenovat?",
    struggled: "Kde v procesu cítíš největší tření nebo ztrátu času?",
    willUse: "Co konkrétně změníš ve svém pracovním procesu od zítřka?",
  },
  summary: [
    "Workflow = rozklad → kontext → AI prompt → review → výstup.",
    "Editor + AI chat vedle sebe je základní setup.",
    "Ukládej si fungující prompty a projektový kontext — šetří to čas.",
    "Jednoduchý systém > žádný systém > složitý systém.",
    "S dobrým workflow jsi efektivnější od prvního dne.",
  ],
  estimatedMinutes: 20,
  difficulty: "easy",
  unlockRule: { requiresCompletedLessonIds: ["l0-spotting-hallucinations"] },
};
