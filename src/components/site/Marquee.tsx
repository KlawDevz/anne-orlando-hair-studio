export function Marquee({
  items,
  className = "",
}: {
  items: string[];
  className?: string;
}) {
  const loop = [...items, ...items];
  return (
    <div className={`overflow-hidden ${className}`}>
      <div className="flex w-max animate-[marquee_38s_linear_infinite]">
        {loop.map((it, i) => (
          <span
            key={i}
            className="flex items-center gap-10 px-10 font-display italic text-[clamp(3rem,8vw,7rem)] leading-none whitespace-nowrap"
          >
            {it}
            <span className="text-gold not-italic" aria-hidden>
              ✦
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}