import Link from "next/link";

export default function PageBanner({
  title,
  current,
  image,
}: {
  title: string;
  current: string;
  image: string;
}) {
  return (
    <section className="relative overflow-hidden bg-[#161C2D]">
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            `linear-gradient(120deg, rgba(246,74,0,0.55), rgba(14,20,34,0) 60%), url('${image}')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="relative mx-auto max-w-[1200px] px-5 py-16 text-center">
        <h1
          className="text-[clamp(1.9rem,4vw,2.9rem)] font-extrabold uppercase tracking-wide text-white"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          {title}
        </h1>
        <div className="mt-3 flex items-center justify-center gap-2 text-sm text-white/75">
          <Link href="/" className="transition hover:text-[#f64a00]">
            Home
          </Link>
          <span className="text-[#f64a00]">/</span>
          <span className="text-white">{current}</span>
        </div>
      </div>
    </section>
  );
}