export default function SectionTitle({
  title,
  subtitle,
  align = "center",
  light = false,
}: {
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  light?: boolean;
}) {
  const alignment = align === "center" ? "items-center text-center" : "items-start text-left";

  return (
    <div className={`flex flex-col ${alignment}`}>
      <span className="mb-3 flex items-center gap-2">
        <span className="h-[3px] w-8 rounded-full bg-[#f64a00]" />
        <span className="h-[3px] w-3 rounded-full bg-[#f64a00]/50" />
      </span>
      <h2
        className={`text-[clamp(1.7rem,3.4vw,2.5rem)] font-extrabold uppercase tracking-wide ${
          light ? "text-white" : "text-[#161C2D]"
        }`}
        style={{ fontFamily: "var(--font-heading)" }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 max-w-2xl text-[0.98rem] leading-7 ${
            light ? "text-white/70" : "text-[#666666]"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}