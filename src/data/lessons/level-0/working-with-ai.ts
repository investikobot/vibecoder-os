import type { Lesson } from "@/types";

export const lesson: Lesson = {
  id: "l0-working-with-ai",
  levelId: "level-0",
  slug: "working-with-ai",
  order: 2,
  title: "Jak fungovat s ChatGPT a Claude",
  shortDescription:
    "Poznej dva hlavní AI nástroje a nauč se, kdy použít který.",
  objective:
    "Budeš vědět, jak funguje ChatGPT a Claude, v čem se liší a kdy který použít.",
  whyItMatters:
    "Každý AI model má jiné silné stránky. ChatGPT je rychlý a kreativní, Claude je přesný a pečlivý. Pokud znáš rozdíly, vybíráš správný nástroj pro správný úkol — a ušetříš čas i frustrace.",
  mentalModel:
    "Představ si dva kolegy. Jeden (ChatGPT) je rychlý, kreativní, někdy si trochu přibarvuje. Druhý (Claude) je pečlivý, strukturovaný, drží se zadání. Oba jsou skvělí — záleží na tom, co zrovna potřebuješ. Pro brainstorm zavoláš toho prvního, pro implementaci toho druhého.",
  buildTask: {
    description: "Zadej stejný úkol oběma nástrojům a porovnej výstupy.",
    steps: [
      {
        instruction:
          "Otevři ChatGPT (chat.openai.com) a Claude (claude.ai). Pokud ještě nemáš účty, vytvoř si je — oba mají free tier.",
      },
      {
        instruction: "Do obou nástrojů zadej přesně tento prompt:",
        codeBlock: {
          label: "Testovací prompt",
          language: "text",
          code: "Vytvoř mi jednoduchou React komponentu pro kartu produktu.\nKarta má zobrazit: obrázek, název, cenu a tlačítko\n'Přidat do košíku'.\nPoužij Tailwind CSS pro styling.\nKomponentu napiš jako funkční komponentu s TypeScript.",
        },
      },
      {
        instruction:
          "Porovnej výstupy: kvalitu kódu, strukturu, délku vysvětlení, styl pojmenování. Zapiš si 3 konkrétní rozdíly.",
      },
      {
        instruction:
          "Teď v jednom z nástrojů navázej: 'Přidej do komponenty loading stav a error handling.' Sleduj, jak drží kontext předchozí odpovědi.",
      },
    ],
  },
  aiPrompts: {
    chatgpt:
      "Vysvětli mi jednoduše, jak tě mám používat pro tvorbu webových aplikací. Co děláš dobře? Kde mám být opatrný? Dej mi 3 konkrétní tipy pro začátečníka.",
    claude:
      "Vysvětli mi, jak tě efektivně používat pro vibe coding. V čem jsi silný? Kde bych měl být opatrný? Jak se lišíš od ChatGPT při tvorbě kódu? Buď konkrétní.",
    tip: "Oba nástroje jsou pro tuto lekci stejně dobré. Klíč je porovnat je na stejném úkolu. Pro ověření, jestli vygenerovaný kód používá aktuální API, by se hodil Perplexity — cituje zdroje a můžeš si ověřit verze.",
  },
  realityCheck: [
    {
      label: "Máš funkční účet na ChatGPT i Claude?",
      type: "manual",
      hint: "Oba mají free tier. Registrace trvá 2 minuty.",
    },
    {
      label: "Zadal/a jsi stejný prompt do obou nástrojů?",
      type: "manual",
      hint: "Bez přímého porovnání nemůžeš poznat rozdíly.",
    },
    {
      label: "Umíš pojmenovat 3 rozdíly mezi výstupy ChatGPT a Claude?",
      type: "manual",
      hint: "Typické rozdíly: délka odpovědi, styl komentářů, pojmenování proměnných, míra vysvětlení.",
    },
    {
      label: "Vyzkoušel/a jsi navázat na předchozí odpověď?",
      type: "manual",
      hint: "Konverzační kontext je silná stránka obou nástrojů — nepiš každý prompt od nuly.",
    },
  ],
  commonMistakes: [
    "Používat jen jeden nástroj a ignorovat druhý. Každý má jiné silné stránky.",
    "Neporovnávat výstupy — slepě věřit prvnímu výsledku, který dostaneš.",
    "Nenavazovat na konverzaci — každý prompt psát od nuly místo iterace.",
    "Ignorovat, že AI může dát zastaralý nebo špatný kód. Vždy ověřuj.",
  ],
  miniChallenge:
    "Vytvoř si tabulku s 5 typy úkolů: nová UI komponenta, debug chyby, vysvětlení kódu, architektonické rozhodnutí, copywriting. U každého zapiš, který nástroj dal lepší výstup a proč.",
  proUpgrade:
    "Zkus Claude Projects — nahraj do projektu kontext svého kódu a sleduj, jak se změní kvalita odpovědí oproti běžnému chatu. Totéž zkus s ChatGPT Projects.",
  reflectionPrompts: {
    understood: "Jaký je hlavní rozdíl mezi ChatGPT a Claude, který jsi dnes objevil/a?",
    struggled: "Bylo něco, co tě překvapilo nebo zmátlo?",
    willUse: "Který nástroj budeš preferovat pro jaký typ úkolu?",
  },
  summary: [
    "ChatGPT a Claude jsou dva hlavní nástroje pro vibe coding.",
    "ChatGPT je rychlý a kreativní, Claude je pečlivý a strukturovaný.",
    "Porovnávej výstupy na stejném úkolu — tím poznáš silné stránky.",
    "Navazuj na konverzaci místo psaní od nuly.",
    "Správný nástroj pro správný úkol šetří čas a frustrace.",
  ],
  estimatedMinutes: 25,
  difficulty: "easy",
  unlockRule: { requiresCompletedLessonIds: ["l0-what-is-vibe-coder"] },
};
