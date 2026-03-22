export const APP_NAME = "VibeCoder OS";
export const APP_DESCRIPTION =
  "Nauč se moderně tvořit weby a aplikace s pomocí AI.";

export const PROMPT_CATEGORIES = [
  { value: "scaffold", label: "Scaffold" },
  { value: "debug", label: "Debug" },
  { value: "refactor", label: "Refactor" },
  { value: "explain", label: "Explain" },
  { value: "other", label: "Ostatní" },
] as const;

// Feature flags — pokud něco dělá problémy, vypni jedním řádkem
export const FEATURES = {
  milestones: true,  // false = skryje milníky z dashboardu
} as const;
