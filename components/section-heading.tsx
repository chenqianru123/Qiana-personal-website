type SectionHeadingProps = {
  kicker: string;
  title: string;
  description: string;
};

export function SectionHeading({
  kicker,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="max-w-3xl space-y-4">
      <p className="neo-kicker">{kicker}</p>
      <h2 className="text-4xl font-black uppercase leading-none tracking-tight md:text-6xl">
        {title}
      </h2>
      <p className="text-base font-bold leading-relaxed md:text-lg">
        {description}
      </p>
    </div>
  );
}
