import type { Lesson } from "@/types";

export const lesson: Lesson = {
  id: "l0-spotting-hallucinations",
  levelId: "level-0",
  slug: "spotting-hallucinations",
  order: 5,
  title: "Jak rozpoznat halucinaci",
  shortDescription:
    "Nauč se identifikovat, kdy AI vymýšlí — a jak to řešit.",
  objective:
    "Budeš schopný rozpoznat, kdy AI generuje nesprávný nebo vymyšlený kód, a budeš vědět, jak to ověřit a opravit.",
  whyItMatters:
    "AI občas vymýšlí funkce, které neexistují, používá zastaralé API nebo generuje kód, který vypadá správně ale nefunguje. Pokud to nepoznáš, ztratíš hodiny debuggingem neexistujícího problému. Detekce halucinací je jedna z nejcennějších dovedností vibe codera.",
  mentalModel:
    "AI je jako velmi sebevědomý kolega, který nikdy neřekne 'nevím'. Vždy dá odpověď — ale ne vždy správnou. Tvoje role je být skeptický reviewer: důvěřuj, ale ověřuj. Jako když dostaneš fakturu — neposíláš ji slepě, zkontrolujseš čísla.",
  buildTask: {
    description: "Záměrně vyvolej halucinaci a nauč se ji rozpoznat.",
    steps: [
      {
        instruction: "Zadej AI prompt, který s vysokou pravděpodobností vyvolá halucinaci:",
        codeBlock: {
          label: "Prompt na halucinaci",
          language: "text",
          code: "Použij Next.js 15 hook useServerAction() pro volání\nserver actions z klientské komponenty.\nUkaž mi příklad s formulářem.",
        },
      },
      {
        instruction:
          "Zkontroluj výstup: existuje hook useServerAction() v Next.js? (Nápověda: neexistuje — server actions se volají přímo.) Zkus najít v oficiální dokumentaci Next.js, jak se server actions skutečně volají.",
      },
      {
        instruction:
          "Konfrontuj AI: 'Jsi si jistý, že useServerAction existuje? Ukaž mi odkaz na dokumentaci.' Sleduj reakci — většina modelů přizná chybu.",
      },
      {
        instruction:
          "Zapiš si 3 varovné signály halucinace: neexistující import, příliš sebevědomé tvrzení bez zdroje, kód který nekompiluje.",
      },
    ],
  },
  aiPrompts: {
    chatgpt:
      "Jaké jsou nejčastější typy halucinací, které děláš při generování kódu pro Next.js a React? Dej mi 5 konkrétních příkladů a u každého řekni, jak ho poznám.",
    claude:
      "Vysvětli mi, kdy a proč halucinuješ při generování kódu. Jaké vzorce bych měl sledovat? Jak poznám, že jsi si vymyslel API, které neexistuje? Dej mi checklist pro ověření tvého výstupu.",
    tip: "Tohle je přesně situace pro Perplexity. Když AI vygeneruje kód s importem, který neznáš, zadej do Perplexity: 'Does useServerAction hook exist in Next.js 15?' Perplexity cituje zdroje — hned uvidíš, jestli je to reálné nebo halucinace.",
  },
  realityCheck: [
    {
      label: "Vyzkoušel/a jsi záměrně vyvolat halucinaci?",
      type: "manual",
      hint: "Zadej prompt s neexistujícím API (viz Build Task). Cíl je vidět, jak halucinace vypadá.",
    },
    {
      label: "Umíš pojmenovat 3 varovné signály halucinace v kódu?",
      type: "manual",
      hint: "Neznámý import, neexistující funkce, API které nenajdeš v docs, příliš dokonalé řešení.",
    },
    {
      label: "Víš, jak ověřit, zda API nebo funkce skutečně existuje?",
      type: "manual",
      hint: "Oficiální dokumentace > AI výstup. Nebo Perplexity s citacemi.",
    },
  ],
  commonMistakes: [
    "Slepě věřit kódu, který vypadá profesionálně. Profesionální vzhled ≠ správnost.",
    "Nekontrolovat importy a názvy funkcí v oficiální dokumentaci.",
    "Ignorovat TypeScript errory s tím, že 'AI to tak napsal, tak to bude správně'.",
    "Nepoužívat dokumentaci jako primární zdroj pravdy — AI je sekundární.",
  ],
  miniChallenge:
    "Projdi své poslední 3 konverzace s AI. Najdi aspoň 1 případ, kde AI tvrdil něco nepřesného. Zapiš: co bylo špatně, jak jsi to poznal/a, jak jsi to opravil/a.",
  proUpgrade:
    "Vytvoř si checklist pro code review AI výstupů: 1) kontrola importů v docs, 2) TypeScript kompilace, 3) manuální test v prohlížeči, 4) kontrola deprecated API. Používej ho pokaždé.",
  reflectionPrompts: {
    understood: "Co je nejnebezpečnější typ halucinace a proč?",
    struggled: "Jak těžké bylo rozpoznat halucinaci bez nápovědy?",
    willUse: "Jaký ověřovací postup si zavedeš pro výstupy AI?",
  },
  summary: [
    "AI halucinuje — vymýšlí funkce, API a vzory, které neexistují.",
    "Nikdy slepě nekopíruj kód bez ověření v dokumentaci.",
    "Varovné signály: neznámý import, neexistující hook, příliš sebevědomé tvrzení.",
    "Dokumentace je zdroj pravdy. AI je zdroj návrhu.",
    "Konfrontace AI s chybou často vede k opravě — neboj se ptát.",
  ],
  estimatedMinutes: 25,
  difficulty: "medium",
  unlockRule: { requiresCompletedLessonIds: ["l0-writing-good-prompts"] },
};
