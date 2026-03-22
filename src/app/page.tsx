import Link from "next/link";
import {
  GraduationCap,
  Bot,
  CheckCircle2,
  ArrowRight,
  Layers,
  Zap,
  Shield,
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Nav */}
      <header className="flex items-center justify-between border-b px-6 py-4">
        <span className="text-lg font-bold tracking-tight">VibeCoder OS</span>
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            Přihlásit se
          </Link>
          <Link
            href="/register"
            className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            Začít zdarma
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="flex flex-1 flex-col items-center justify-center px-6 py-20 text-center">
        <div className="mx-auto max-w-2xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border bg-muted/50 px-4 py-1.5 text-sm text-muted-foreground">
            <Zap className="h-3.5 w-3.5" />
            Operační systém pro tvorbu s AI
          </div>

          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Nauč se tvořit aplikace
            <span className="block text-primary">s pomocí AI</span>
          </h1>

          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            VibeCoder OS tě krok za krokem naučí přemýšlet, stavět
            a opakovatelně doručovat hotové projekty. Nejde o kurz
            programování — jde o systém práce.
          </p>

          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/register"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-8 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90"
            >
              Začít zdarma
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center gap-2 rounded-lg border px-8 py-3 text-sm font-medium hover:bg-muted"
            >
              Už mám účet
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-t bg-muted/20 px-6 py-20">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-center text-2xl font-bold">
            Tři vrstvy, které z tebe udělají tvůrce
          </h2>
          <p className="mt-2 text-center text-muted-foreground">
            Ne jen čtení návodů. Skutečná transformace.
          </p>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            <FeatureCard
              icon={<GraduationCap className="h-6 w-6" />}
              title="Naučit přemýšlet"
              description="Mentální modely, rozklad problému, správný kontext pro AI. Pochopíš proč, ne jen jak."
            />
            <FeatureCard
              icon={<Bot className="h-6 w-6" />}
              title="Naučit stavět"
              description="Reálné mini-projekty s AI. Build → ověření → oprava → nasazení. Opakovaně."
            />
            <FeatureCard
              icon={<Layers className="h-6 w-6" />}
              title="Naučit doručovat"
              description="Vlastní workflow, šablony, checklisty. Příště nejdeš od nuly — máš systém."
            />
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center text-2xl font-bold">Jak to funguje</h2>

          <div className="mt-10 space-y-6">
            <StepRow
              number={1}
              title="Projdi lekci"
              description="Každá lekce má mentální model, praktický úkol a AI prompty pro ChatGPT i Claude."
            />
            <StepRow
              number={2}
              title="Ověř si výsledek"
              description="Reality check tě naučí validovat — nespoléhej slepě na AI."
            />
            <StepRow
              number={3}
              title="Zapiš si reflexi"
              description="Co jsi pochopil/a? Co ti nešlo? Co použiješ? Tím přenášíš znalosti."
            />
            <StepRow
              number={4}
              title="Postup dál"
              description="Dashboard ti vždy ukáže další krok. Žádné bloudění."
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t bg-muted/20 px-6 py-16">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="text-2xl font-bold">Připraven/a začít?</h2>
          <p className="mt-2 text-muted-foreground">
            Registrace je zdarma. Začni Level 0 a zjisti, jak funguje vibe coding.
          </p>
          <Link
            href="/register"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-primary px-8 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            Vytvořit účet
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t px-6 py-6 text-center text-sm text-muted-foreground">
        VibeCoder OS — operační systém pro tvorbu s AI
      </footer>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-lg border bg-card p-6">
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
        {icon}
      </div>
      <h3 className="mt-4 font-semibold">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        {description}
      </p>
    </div>
  );
}

function StepRow({
  number,
  title,
  description,
}: {
  number: number;
  title: string;
  description: string;
}) {
  return (
    <div className="flex gap-4">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
        {number}
      </div>
      <div>
        <p className="font-semibold">{title}</p>
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      </div>
    </div>
  );
}
