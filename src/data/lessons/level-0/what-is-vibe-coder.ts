import type { Lesson } from "@/types";

export const lesson: Lesson = {
  id: "l0-what-is-vibe-coder",
  levelId: "level-0",
  slug: "what-is-vibe-coder",
  order: 1,
  title: "Co je Vibe Coder?",
  shortDescription:
    "Pochop filozofii vibe codingu a jak se liší od klasického programování.",
  objective:
    "Porozumíš, co znamená vibe coding, proč funguje a jak se liší od tradičního vývoje.",
  whyItMatters:
    "Bez správného mentálního modelu budeš AI používat jako lepší Google — hodíš mu dotaz a doufáš. S mentálním modelem vibe codera budeš AI řídit jako junior vývojáře, kterému zadáváš konkrétní práci a kontroluješ výstup.",
  mentalModel:
    "Představ si, že jsi architekt. Nenosíš cihly, neříháš beton. Kreslíš plány, komunikuješ se stavbyvedoucím a kontroluješ, jestli stavba odpovídá zadání. AI je tvůj stavbyvedoucí a dělníci v jednom. Tvoje práce je: jasně zadat co chceš, v jakém pořadí, s jakými omezeními — a ověřit, že výsledek sedí.",
  buildTask: {
    description: "Napiš svůj první prompt pro AI a porovnej výsledky.",
    steps: [
      {
        instruction:
          "Otevři ChatGPT (chat.openai.com) nebo Claude (claude.ai). Zadej tento vágní prompt: 'Vytvoř mi webovou stránku.' Podívej se, co dostaneš. Zapiš si 3 problémy výstupu.",
      },
      {
        instruction: "Teď zadej prompt s kontextem — všimni si rozdílu:",
        codeBlock: {
          label: "Prompt s kontextem",
          language: "text",
          code: "Jsem začátečník, který se učí tvořit weby s AI.\nChci jednoduchou landing page pro fiktivní kavárnu 'Café Luma'.\nPoužij HTML a Tailwind CSS.\nStránka má mít: hero sekci s názvem, krátký popis,\notevírací dobu a patičku.\nKód mi vysvětli po blocích.",
        },
      },
      {
        instruction:
          "Porovnej oba výsledky. Zapiš si konkrétně: co je v druhém výstupu lepší a proč. Tohle je základ vibe codingu — kvalita zadání = kvalita výstupu.",
      },
    ],
  },
  aiPrompts: {
    chatgpt:
      "Jsem úplný začátečník ve vibe codingu. Vysvětli mi ve 3 bodech, jak se liší vibe coder od klasického programátora. Ke každému bodu dej jeden konkrétní příklad ze skutečné práce.",
    claude:
      "Vysvětli mi koncept vibe codingu. Jsem začátečník. Ukaž mi na konkrétním příkladu, jak vibe coder přistupuje k tvorbě jednoduchého webu versus jak by to dělal klasický programátor. Formátuj jako dva sloupce: Klasický dev | Vibe coder.",
    tip: "Pro tuto lekci jsou ChatGPT i Claude stejně dobré — jde o vysvětlení konceptu, ne o generování kódu. Perplexity zatím nepotřebuješ. Gemini by se hodil, kdybys chtěl AI ukázat screenshot existující stránky a říct 'udělej něco podobného'.",
  },
  realityCheck: [
    {
      label: "Dokážeš vlastními slovy vysvětlit, co je vibe coding?",
      type: "manual",
      hint: "Zkus to říct kamarádovi jednou větou. Pokud potřebuješ víc než 2 věty, ještě tomu úplně nerozumíš.",
    },
    {
      label: "Víš, jaký je rozdíl mezi 'kóduju' a 'zadávám práci AI'?",
      type: "manual",
      hint: "Klasický dev píše kód řádek po řádku. Vibe coder popisuje CO chce a AI generuje JAK.",
    },
    {
      label: "Vyzkoušel/a jsi oba prompty (vágní i s kontextem) a vidíš rozdíl?",
      type: "manual",
      hint: "Pokud jsi to ještě nezkusil/a, vrať se k Build Task. Teorie bez praxe nefunguje.",
    },
  ],
  commonMistakes: [
    "Myslet si, že vibe coding = nekontrolovat výstup AI. Opak je pravda — kontrola je klíčová.",
    "Zadávat AI příliš vágní prompty bez kontextu. AI nevidí tvůj projekt.",
    "Očekávat, že AI udělá vše perfektně na první pokus. Iterace je normální.",
    "Podceňovat roli člověka jako kontrolora kvality. Ty jsi architekt, ne pasažér.",
  ],
  miniChallenge:
    "Napiš 3 verze promptu pro stejný úkol (jednoduchá landing page). Každá verze musí být podrobnější než předchozí. Zapiš si, jak se mění kvalita výstupu s každou verzí.",
  proUpgrade:
    "Zkus zadat úplně stejný prompt do ChatGPT i Claude. Porovnej výstupy — délku, kvalitu kódu, styl vysvětlení. Zapiš si, který model ti vyhovuje víc a proč. Tenhle návyk porovnávání ti ušetří hodiny práce.",
  reflectionPrompts: {
    understood: "Co je pro tebe hlavní myšlenka vibe codingu? Řekni to jednou větou.",
    struggled: "Co ti zatím není jasné? Co bys potřeboval/a lépe vysvětlit?",
    willUse: "Jak změníš svůj přístup k AI od teď? Co uděláš jinak?",
  },
  summary: [
    "Vibe coder je člověk, který tvoří aplikace zadáváním práce AI.",
    "Klíčová dovednost není psát kód, ale psát správné zadání.",
    "AI je tvůj stavební tým — ty jsi architekt.",
    "Kvalita výstupu přímo závisí na kvalitě promptu.",
    "Vibe coder vždy kontroluje, co AI vyrobilo.",
  ],
  estimatedMinutes: 20,
  difficulty: "easy",
};
