import { Container, Eyebrow } from "@/components/ui/primitives";

/** Standard header for inner pages. Media (if any) runs full-width below. */
export function PageHero({
  eyebrow,
  title,
  intro,
  actions,
  media,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  actions?: React.ReactNode;
  media?: React.ReactNode;
}) {
  return (
    <header className="relative pt-[calc(var(--header-height)+4rem)] sm:pt-[calc(var(--header-height)+6rem)]">
      <Container>
        <div className="rise">
          <Eyebrow>{eyebrow}</Eyebrow>
        </div>
        <h1 className="font-display rise rise-1 mt-6 max-w-5xl text-[clamp(2.6rem,7.5vw,6.5rem)] font-extrabold uppercase leading-[0.9] text-bone">
          {title}
        </h1>
        {intro && <p className="rise rise-2 mt-8 max-w-2xl text-lg leading-relaxed text-muted">{intro}</p>}
        {actions && <div className="rise rise-3 mt-10 flex flex-wrap gap-3">{actions}</div>}
      </Container>
      {media && <Container className="mt-16 sm:mt-20">{media}</Container>}
    </header>
  );
}
