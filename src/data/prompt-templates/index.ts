export type PromptTemplate = {
  id: string;
  title: string;
  description: string;
  category: "scaffold" | "debug" | "refactor" | "explain";
  variants: {
    chatgpt: string;
    claude: string;
  };
  tip: string;
};

export const promptTemplates: PromptTemplate[] = [
  // ── SCAFFOLD ──────────────────────────────────
  {
    id: "tpl-scaffold-component",
    title: "Nová React komponenta",
    description: "Vytvoření komponenty od nuly s typovým kontextem.",
    category: "scaffold",
    variants: {
      chatgpt:
        "Vytvoř React komponentu v TypeScriptu.\n\nKomponenta: [název]\nÚčel: [co dělá]\nProps: [jaké props přijímá]\nStyling: Tailwind CSS\nOmezení: funkční komponenta, žádné class components\n\nVrať jen kód s krátkými komentáři.",
      claude:
        "Potřebuju React komponentu.\n\nKontext:\n- Next.js 16, TypeScript, Tailwind CSS\n- Komponenta: [název]\n- Účel: [co dělá]\n- Props: [jaké props, jaké typy]\n- Stav: [potřebuje useState? jaký?]\n\nOmezení:\n- Funkční komponenta\n- Exportuj jako named export\n- Soubor pojmenuj kebab-case.tsx\n\nNejdřív navrhni typ props, potom implementuj.",
    },
    tip: "Claude je lepší pro přesnou implementaci s konvencemi. ChatGPT je rychlejší pro prototyp, když ještě nevíš přesnou strukturu.",
  },
  {
    id: "tpl-scaffold-page",
    title: "Nová stránka (Next.js)",
    description: "Scaffold Next.js page s data loadingem.",
    category: "scaffold",
    variants: {
      chatgpt:
        "Vytvoř Next.js App Router stránku.\n\nRoute: /[cesta]\nÚčel: [co stránka zobrazuje]\nData: [odkud se berou data — Supabase, API, statická]\nKomponenty: [jaké komponenty stránka používá]\n\nPoužij server component pokud nepotřebuju interakci.",
      claude:
        "Potřebuju Next.js 16 App Router stránku.\n\nKontext:\n- Route: /[cesta]\n- Účel: [co zobrazuje]\n- Data loading: [Supabase query / statická data / API]\n- Auth: [potřebuje přihlášeného uživatele?]\n\nPravidla:\n- Server component (async) pokud jen čte data\n- Client component jen pokud potřebuje useState/onClick\n- Params jsou Promise v Next.js 16: `const { slug } = await params`\n\nNejdřív navrhni strukturu, potom kód.",
    },
    tip: "Pro stránku s Supabase daty použij Claude — lépe drží kontext server/client boundary. Pro rychlé mockování layoutu je ChatGPT rychlejší.",
  },
  {
    id: "tpl-scaffold-form",
    title: "Formulář s validací",
    description: "React formulář s error handling a server action.",
    category: "scaffold",
    variants: {
      chatgpt:
        "Vytvoř React formulář.\n\nPole: [seznam polí a jejich typy]\nValidace: [pravidla — min. délka, formát emailu, povinné]\nOdeslání: server action v Next.js\nError handling: zobraz chyby u každého pole\n\nPoužij useState pro stav formuláře.",
      claude:
        "Potřebuju formulář s validací.\n\nKontext: Next.js 16, TypeScript, Tailwind\n\nPole:\n- [pole 1]: [typ, validace]\n- [pole 2]: [typ, validace]\n\nChování:\n- Klientská validace před odesláním\n- Server action pro zpracování\n- Error state per field\n- Loading state na submit tlačítku\n- Po úspěchu: [redirect / toast / reset]\n\nKomponentu piš jako 'use client'.",
    },
    tip: "Formuláře jsou interaktivní → vždy client component. Claude lépe zvládá typovou bezpečnost validace.",
  },

  // ── DEBUG ─────────────────────────────────────
  {
    id: "tpl-debug-error",
    title: "Debug chybové hlášky",
    description: "Systematický debug neznámé chyby.",
    category: "debug",
    variants: {
      chatgpt:
        "Mám tuto chybu:\n\n```\n[vlož celou chybovou hlášku]\n```\n\nKontext:\n- Soubor: [kde se chyba objevuje]\n- Co jsem dělal: [jaká akce chybu vyvolala]\n- Stack: Next.js, TypeScript, Tailwind\n\nŘekni mi:\n1. Co chyba znamená\n2. Nejpravděpodobnější příčinu\n3. Jak ji opravit\n4. Jak jí příště předejít",
      claude:
        "Potřebuju debugovat chybu.\n\nChybová hláška:\n```\n[vlož sem]\n```\n\nKontext:\n- Soubor: [cesta k souboru]\n- Řádek: [pokud víš]\n- Co jsem udělal před chybou: [popis]\n- Stack: Next.js 16, TypeScript, Supabase\n\nRelevantní kód:\n```tsx\n[vlož relevantní část kódu]\n```\n\nProsím:\n1. Vysvětli příčinu\n2. Navrhni opravu\n3. Ukaž opravu v kontextu mého kódu",
    },
    tip: "Pro debug vždy přilož celý error message + relevantní kód. Claude lépe analyzuje v kontextu. Pokud chyba zmiňuje deprecated API, ověř v Perplexity aktuální stav.",
  },
  {
    id: "tpl-debug-not-working",
    title: "Něco nefunguje (bez chyby)",
    description: "Když se nic nerozbije, ale nefunguje to jak má.",
    category: "debug",
    variants: {
      chatgpt:
        "Můj kód nefunguje jak očekávám, ale nedostávám chybu.\n\nOčekávané chování: [co by se mělo stát]\nSkutečné chování: [co se děje místo toho]\nKód:\n```tsx\n[vlož kód]\n```\n\nCo jsem už zkusil: [co jsi zkoušel]\n\nPomoz mi najít problém.",
      claude:
        "Potřebuju najít bug — kód nehlásí chybu, ale nefunguje správně.\n\nOčekávám: [co by se mělo stát]\nDěje se: [co se děje místo toho]\n\nRelevantní kód:\n```tsx\n[vlož sem]\n```\n\nProstředí: Next.js 16, TypeScript\n\nProsím projdi kód krok po kroku a najdi, kde se logika rozchází s očekáváním. Ukaž mi opravu.",
    },
    tip: "Pro 'tiché' bugy je Claude lepší — lépe čte kód krok po kroku. Přidej console.log na klíčová místa, aby ses ujistil, že data tečou jak očekáváš.",
  },

  // ── REFACTOR ──────────────────────────────────
  {
    id: "tpl-refactor-component",
    title: "Refaktor komponenty",
    description: "Zlepšení struktury existující komponenty.",
    category: "refactor",
    variants: {
      chatgpt:
        "Potřebuju refaktorovat tuto komponentu:\n\n```tsx\n[vlož kód]\n```\n\nProblémy: [co mi na tom vadí — příliš dlouhá, špatné pojmenování, duplicita]\n\nZachovat: [co musí zůstat stejné — props, chování]\nZlepšit: [co chci — čitelnost, modularitu, typy]\n\nNavrhni lepší verzi.",
      claude:
        "Potřebuju code review a refaktor.\n\nAktuální kód:\n```tsx\n[vlož sem]\n```\n\nKontext: Next.js 16, TypeScript, Tailwind\n\nCo zachovat:\n- [veřejné API / props]\n- [stávající chování]\n\nCo zlepšit:\n- [čitelnost / modularita / typy / pojmenování]\n\nPostup:\n1. Nejdřív ukaž, co je špatně a proč\n2. Potom navrhni refaktorovanou verzi\n3. Vysvětli, co jsi změnil",
    },
    tip: "Claude je pro refaktor lepší — drží konvence a vysvětluje změny. ChatGPT je rychlejší pro jednoduché přejmenování a extrakci.",
  },

  // ── EXPLAIN ───────────────────────────────────
  {
    id: "tpl-explain-code",
    title: "Vysvětli kód",
    description: "Pochopení cizího nebo složitého kódu.",
    category: "explain",
    variants: {
      chatgpt:
        "Vysvětli mi tento kód:\n\n```tsx\n[vlož kód]\n```\n\nJsem začátečník. Vysvětli:\n1. Co kód dělá celkově\n2. Co dělá každá důležitá část\n3. Proč je to napsané takhle\n4. Co bych měl/a vědět, abych to mohl/a upravit",
      claude:
        "Potřebuju pochopit tento kód:\n\n```tsx\n[vlož sem]\n```\n\nJsem začátečník v [React / Next.js / TypeScript].\n\nVysvětli mi:\n1. Co kód dělá — jednou větou\n2. Jak funguje — krok po kroku\n3. Klíčové koncepty, které potřebuju znát\n4. Co bych rozbil/a, kdybych změnil/a [konkrétní část]\n\nPoužívej analogie a jednoduché příklady.",
    },
    tip: "Pro vysvětlení konceptů jsou oba modely dobré. ChatGPT bývá stručnější, Claude detailnější. Pokud potřebuješ ověřit, jestli vysvětlení odpovídá aktuální verzi knihovny, použij Perplexity.",
  },
  {
    id: "tpl-explain-concept",
    title: "Vysvětli koncept",
    description: "Pochopení programátorského konceptu.",
    category: "explain",
    variants: {
      chatgpt:
        "Vysvětli mi koncept [název konceptu] v kontextu webového vývoje.\n\nJsem začátečník. Použij:\n- Jednoduchou analogii ze skutečného života\n- Konkrétní příklad v kódu (React/Next.js)\n- Vysvětlení, kdy se to používá a kdy ne\n\nMax 200 slov.",
      claude:
        "Potřebuju pochopit [koncept].\n\nKontext: učím se React a Next.js.\n\nVysvětli mi:\n1. Co to je — jednou větou\n2. Analogie ze skutečného světa\n3. Minimální příklad v kódu\n4. Kdy to použít a kdy ne\n5. Nejčastější chyba začátečníků\n\nPiš stručně a konkrétně.",
    },
    tip: "Pro koncepty zkus oba a porovnej vysvětlení. ChatGPT dává kreativnější analogie, Claude je přesnější technicky. Gemini se hodí, pokud chceš vizuální diagram.",
  },
  {
    id: "tpl-explain-error",
    title: "Vysvětli chybovou hlášku",
    description: "Pochopení chybového výstupu bez okamžité opravy.",
    category: "explain",
    variants: {
      chatgpt:
        "Vysvětli mi tuto chybovou hlášku:\n\n```\n[vlož chybu]\n```\n\nNechci zatím opravu. Chci pochopit:\n1. Co přesně říká\n2. Co ji způsobuje\n3. Kde v kódu ji hledat\n4. Jak jí příště předejít",
      claude:
        "Vysvětli mi tuto chybu — zatím nechci opravu, chci pochopit.\n\n```\n[vlož sem]\n```\n\nŘekni mi:\n1. Co chyba říká lidsky\n2. Jaká je typická příčina\n3. Jak bych ji lokalizoval/a v kódu\n4. Jaký mentální model mi pomůže tomuhle typu chyb rozumět",
    },
    tip: "Pro pochopení chyb je Claude detailnější. Pro rychlou odpověď 'co to znamená' stačí ChatGPT. Pro ověření, jestli je chyba známý bug v knihovně, použij Perplexity.",
  },
  {
    id: "tpl-scaffold-api",
    title: "Supabase dotaz",
    description: "Scaffold Supabase query nebo server action.",
    category: "scaffold",
    variants: {
      chatgpt:
        "Vytvoř Supabase dotaz pro Next.js server action.\n\nTabulka: [název]\nOperace: [select / insert / update / delete]\nFiltry: [jaké podmínky]\nŘazení: [podle čeho]\n\nPoužij @supabase/ssr createServerClient.\nPřidej auth check a error handling.",
      claude:
        "Potřebuju Next.js 16 server action se Supabase.\n\nKontext:\n- Tabulka: [název] s RLS\n- Operace: [co chci udělat]\n- Vstup: [jaké parametry]\n\nPravidla:\n- 'use server' direktiva\n- createServerClient z @/lib/supabase/server\n- Auth check: getUser() → throw pokud null\n- Error handling\n- revalidatePath po mutaci\n\nVrať kompletní soubor.",
    },
    tip: "Pro Supabase dotazy je Claude přesnější — lépe drží RLS kontext a Next.js server action konvence. Pro zjištění správné Supabase syntaxe nové verze použij Perplexity.",
  },
];

export function getTemplatesByCategory(
  category?: string
): PromptTemplate[] {
  if (!category) return promptTemplates;
  return promptTemplates.filter((t) => t.category === category);
}
