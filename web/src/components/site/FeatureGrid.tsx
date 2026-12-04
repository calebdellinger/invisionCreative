/** Numbered grid of short feature/deliverable cards used across service pages. */
export function FeatureGrid({
  items,
  columns = 3,
}: {
  items: { title: string; body: string; meta?: string }[];
  columns?: 2 | 3 | 4;
}) {
  const cols = { 2: "sm:grid-cols-2", 3: "sm:grid-cols-2 lg:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" }[columns];
  return (
    <ul className={`mt-14 grid gap-px border border-line bg-line ${cols}`}>
      {items.map((item, i) => (
        <li key={item.title} className="flex flex-col bg-ink p-7">
          <p className="label flex justify-between text-subtle">
            <span>{String(i + 1).padStart(2, "0")}</span>
            {item.meta && <span>{item.meta}</span>}
          </p>
          <h3 className="mt-6 text-lg font-semibold text-bone">{item.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
        </li>
      ))}
    </ul>
  );
}
