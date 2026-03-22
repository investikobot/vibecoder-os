import type { Lesson } from "@/types";

export const lesson: Lesson = {
  id: "l0-writing-good-prompts",
  levelId: "level-0",
  slug: "writing-good-prompts",
  order: 4,
  title: "Jak psát dobrý prompt",
  shortDescription:
    "Osvoj si techniky promptingu, které ti ušetří hodiny práce.",
  objective:
    "Naučíš se psát prompty, které dávají konzistentně kvalitní výstupy na první nebo druhý pokus.",
  whyItMatters:
    "Rozdíl mezi dobrým a špatným promptem je rozdíl mezi 5 minutami a 2 hodinami práce. Dobrý prompt ti ušetří iterace, frustraci a čas. Je to investice, která se vrátí okamžitě.",
  mentalModel:
    "Prompt je zadání zakázky. Čím přesnější zadání, tím méně revizí. Představ si, že platíš za každou iteraci — to tě motivuje napsat zadání pořádně hned napoprvé. Tři techniky: dej AI roli, rozlož úkol na kroky, ukaž příklad výstupu.",
  buildTask: {
    description: "Procvič si 3 techniky promptingu na reálných úkolech.",
    steps: [
      {
        instruction: "Technika 1 — Role Setting. Zadej AI roli na začátku:",
        codeBlock: {
          label: "Prompt s rolí",
          language: "text",
          code: "Jsi senior React developer s 10 lety zkušeností.\nPíšeš čistý, typově bezpečný kód v TypeScriptu.\nVždy používáš funkční komponenty a hooks.\n\nÚkol: Vytvoř komponentu pro zobrazení uživatelského profilu\ns avatarem, jménem a emailem.",
        },
      },
      {
        instruction: "Technika 2 — Step by Step. Rozlož složitý úkol na kroky:",
        codeBlock: {
          label: "Prompt s kroky",
          language: "text",
          code: "Potřebuju vytvořit formulář pro registraci.\n\nPostup:\n1. Navrhni datový model (jaká pole potřebuju).\n2. Vytvoř React komponentu s formulářem.\n3. Přidej validaci (email formát, heslo min. 6 znaků).\n4. Přidej error stav pro každé pole.\n5. Na konci ukaž, jak komponentu použít v page.tsx.",
        },
      },
      {
        instruction: "Technika 3 — Few-Shot. Ukaž AI příklad požadovaného výstupu:",
        codeBlock: {
          label: "Prompt s příkladem",
          language: "text",
          code: "Napiš popisky pro 5 lekcí.\n\nFormát:\n- Krátký, max 1 věta.\n- Začíná slovesem.\n- Prakticky orientovaný.\n\nPříklad:\n'Pochop filozofii vibe codingu a jak se liší od klasického programování.'\n\nLekce:\n1. Práce s ChatGPT a Claude\n2. Zadávání kontextu\n3. Rozpoznání halucinací\n4. Nastavení workflow\n5. Debugging s AI",
        },
      },
    ],
  },
  aiPrompts: {
    chatgpt:
      "Ukaž mi 5 technik pro psaní lepších promptů při tvorbě webových aplikací. U každé techniky dej příklad špatného a dobrého promptu. Piš stručně, prakticky, s konkrétními příklady.",
    claude:
      "Jsem začátečník ve vibe codingu. Nauč mě strukturovat prompty pro generování kódu. Chci šablonu, kterou můžu použít opakovaně. Ukaž mi na příkladu, jak vypadá prompt, který dostane kvalitní výstup napoprvé versus prompt, který vede k iteracím.",
    tip: "Claude je lepší pro generování strukturovaného kódu — když potřebuješ přesnou implementaci, pošli prompt sem. ChatGPT je lepší pro brainstorming variant — když nevíš, jak přistoupit k úkolu. Pro ověření best practices (jak se dnes správně píše React form) použij Perplexity.",
  },
  realityCheck: [
    {
      label: "Vyzkoušel/a jsi všechny 3 techniky (role, kroky, příklad)?",
      type: "manual",
      hint: "Vrať se k Build Task a vyzkoušej každou zvlášť. Teorie bez praxe nefunguje.",
    },
    {
      label: "Umíš zadat AI roli na začátku promptu?",
      type: "manual",
      hint: "Role = 'Jsi senior X developer' + omezení stylu kódu.",
    },
    {
      label: "Dokážeš rozložit složitý úkol na kroky v promptu?",
      type: "manual",
      hint: "Čím konkrétnější kroky, tím lepší výstup. 'Postup: 1... 2... 3...'",
    },
  ],
  commonMistakes: [
    "Psát prompt jako stream of consciousness — bez struktury a oddělení sekcí.",
    "Zadávat příliš mnoho úkolů v jednom promptu. Raději rozděl na menší celky.",
    "Nezadávat formát výstupu — AI pak volí vlastní formát, který ti nemusí vyhovovat.",
    "Zapomínat na omezení (tech stack, délka kódu, pojmenovávací konvence).",
  ],
  miniChallenge:
    "Vezmi jeden úkol (např. 'vytvoř komponentu pro seznam úkolů') a napiš ho 3 způsoby: s rolí, s kroky, s příkladem výstupu. Porovnej výsledky a vyber nejlepší přístup.",
  proUpgrade:
    "Vytvoř si knihovnu 5 prompt šablon — pro každý typ úkolu jednu: nová komponenta, debug, refactor, vysvětlení konceptu, code review. Ulož je — budeš je používat opakovaně.",
  reflectionPrompts: {
    understood: "Která ze 3 technik ti dala nejlepší výsledek a proč?",
    struggled: "Jaký typ promptu ti dělá problém napsat?",
    willUse: "Jakou prompt šablonu si vytvoříš pro svůj nejčastější typ úkolu?",
  },
  summary: [
    "Dobrý prompt má strukturu: role, kontext, úkol, omezení, formát výstupu.",
    "Role Setting říká AI, jako kdo má odpovídat.",
    "Step by Step rozkládá složitý úkol na zvládnutelné kroky.",
    "Few-Shot ukazuje příklad požadovaného výstupu — AI pak kopíruje vzor.",
    "Investice do promptu se vrátí v kvalitě a rychlosti výstupu.",
  ],
  estimatedMinutes: 30,
  difficulty: "easy",
  unlockRule: { requiresCompletedLessonIds: ["l0-giving-context"] },
};
