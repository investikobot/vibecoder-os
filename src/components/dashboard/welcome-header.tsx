type Props = {
  displayName: string | null;
};

export function WelcomeHeader({ displayName }: Props) {
  const name = displayName ?? "uživateli";

  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight">
        Ahoj, {name}
      </h1>
      <p className="mt-1 text-muted-foreground">
        Tady vidíš, kde jsi a co dělat dál.
      </p>
    </div>
  );
}
