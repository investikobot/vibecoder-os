import type { Lesson } from "@/types";

export const lesson: Lesson = {
  id: "l0-giving-context",
  levelId: "level-0",
  slug: "giving-context",
  order: 3,
  title: "Jak zadávat kontext",
  shortDescription:
    "Nauč se předat AI všechno, co potřebuje, aby ti dal užitečný výstup.",
  objective:
    "Pochopíš, proč je kontext klíčový, a naučíš se strukturovat zadání tak, aby AI rozumělo tvému záměru.",
  whyItMatters:
    "AI nevidí tvůj projekt, tvůj kód, tvůj záměr. Vidí jen to, co mu napíšeš. Čím lepší kontext dáš, tím přesnější výstup dostaneš — a tím méně času strávíš opravováním. Kontext je nejlevnější investice s nejvyšším výnosem.",
  mentalModel:
    "Představ si, že zadáváš práci freelancerovi přes email. Nevidí tvůj monitor, nezná tvůj projekt, nemá ponětí o tvých preferencích. Musíš mu popsat: co děláš, jaký je cíl, jaké máš omezení, co už existuje. Čím víc toho ví, tím lepší práci odvede — a tím méně revizí bude potřeba.",
  buildTask: {
    description: "Napiš prompt bez kontextu a pak s kontextem. Porovnej výsledky.",
    steps: [
      {
        instruction:
          "Zadej AI tento vágní prompt: 'Vytvoř mi navigaci pro web.' Zapiš si, co dostaneš — pravděpodobně generic navbar bez vazby na tvůj projekt.",
      },
      {
        instruction: "Teď zadej prompt s plným kontextem:",
        codeBlock: {
          label: "Prompt s kontextem",
          language: "text",
          code: "Kontext:\n- Stavím edukativní webovou aplikaci v Next.js 15 s App Routerem.\n- Používám TypeScript a Tailwind CSS.\n- Aplikace má tyto sekce: Dashboard, Academy, Workspace, Profile.\n- Layout má sidebar vlevo a hlavní obsah vpravo.\n\nÚkol:\nVytvoř komponentu pro sidebar navigaci.\n- Každá položka má ikonu (z lucide-react) a text.\n- Aktivní položka je vizuálně odlišená.\n- Na mobilu se sidebar schová.\n\nOmezení:\n- Nepoužívej žádnou UI knihovnu kromě Tailwind.\n- Komponentu piš jako Client Component ('use client').\n- Pojmenuj soubor app-sidebar.tsx.",
        },
      },
      {
        instruction:
          "Porovnej oba výstupy. Zapiš si 3 konkrétní věci, které kontext zlepšil: relevance, tech stack, pojmenování, struktura.",
      },
    ],
  },
  aiPrompts: {
    chatgpt:
      "Dej mi šablonu pro strukturovaný prompt při zadávání úkolů AI. Šablona musí mít 4 sekce: Kontext projektu, Úkol, Omezení, Formát výstupu. Ukaž mi příklad vyplněné šablony pro tvorbu React komponenty.",
    claude:
      "Navrhni mi systém pro zadávání kontextu AI při tvorbě webových aplikací. Chci šablonu, kterou můžu opakovaně používat. Musí pokrývat: technický stack, aktuální stav projektu, konkrétní úkol, omezení a požadovaný formát výstupu. Dej mi prázdnou šablonu i vyplněný příklad.",
    tip: "Pro ověření, jestli kontext zahrnuje správné verze knihoven, použij Perplexity — cituje zdroje a dá ti odkaz na aktuální dokumentaci. Pokud chceš AI ukázat existující UI a říct 'udělej navigaci v tomhle stylu', Gemini rozumí obrázkům lépe než textové modely.",
  },
  realityCheck: [
    {
      label: "Zadal/a jsi oba prompty (bez kontextu i s kontextem)?",
      type: "manual",
      hint: "Bez přímého srovnání neuvidíš rozdíl. Vrať se k Build Task.",
    },
    {
      label: "Umíš popsat svůj projekt ve 3 větách pro AI?",
      type: "manual",
      hint: "Zkus: Co stavím, jaký stack, co je aktuální stav. Pokud to nedokážeš, AI to taky nedokáže.",
    },
    {
      label: "Máš šablonu pro strukturovaný prompt, kterou můžeš použít znovu?",
      type: "manual",
      hint: "Pokud ne, vytvoř si ji teď. Šablona: Kontext → Úkol → Omezení → Formát výstupu.",
    },
  ],
  commonMistakes: [
    "Předpokládat, že AI ví, na čem pracuješ. Neví — vidí jen aktuální prompt.",
    "Zapomínat zmínit tech stack — AI pak generuje kód v jiném frameworku.",
    "Nezadávat omezení — AI přidá závislosti a knihovny, které nechceš.",
    "Psát příliš dlouhý kontext bez struktury — AI se ztratí v textu. Používej sekce.",
  ],
  miniChallenge:
    "Vytvoř si vlastní kontextovou šablonu (max 10 řádků). Použij ji pro 3 různé úkoly a zapiš si, jak ovlivnila kvalitu výstupu.",
  proUpgrade:
    "Ulož si svůj projektový kontext jako System Prompt v Claude Project nebo Custom Instructions v ChatGPT. Tím ho nemusíš opakovat v každém promptu — AI ho bude mít vždy.",
  reflectionPrompts: {
    understood: "Proč je kontext důležitější než samotný úkol v promptu?",
    struggled: "Jaký typ kontextu ti dělá problém formulovat?",
    willUse: "Jakou kontextovou šablonu si vytvoříš pro svůj projekt?",
  },
  summary: [
    "Kontext je nejdůležitější část promptu — bez něj AI střílí naslepo.",
    "Dobrý kontext obsahuje: co stavíš, jaký stack, co existuje, co chceš.",
    "Strukturovaný prompt (Kontext → Úkol → Omezení → Formát) dává konzistentně lepší výstupy.",
    "AI nevidí tvůj projekt — musíš popsat vše, co je důležité.",
    "Šablonu pro kontext používej opakovaně — šetří čas a zvyšuje kvalitu.",
  ],
  estimatedMinutes: 25,
  difficulty: "easy",
  unlockRule: { requiresCompletedLessonIds: ["l0-working-with-ai"] },
};
