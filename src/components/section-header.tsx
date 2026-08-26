import { Reveal } from "./reveal";

export function SectionHeader({
  eyebrow,
  title,
  highlight,
  align = "left",
  className = "",
}: {
  eyebrow?: string;
  title: string[];
  highlight?: string;
  align?: "left" | "center";
  className?: string;
}) {
  const alignClass =
    align === "center" ? "text-center items-center" : "text-left items-start";
  return (
    <Reveal className={`flex flex-col gap-3 ${alignClass} ${className}`}>
      {eyebrow && (
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-coffee">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight text-espresso sm:text-4xl md:text-5xl">
        {title.join(" ")}
        {highlight && <span className="text-coffee"> {highlight}</span>}
      </h2>
    </Reveal>
  );
}
