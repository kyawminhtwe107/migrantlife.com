import { motion } from "framer-motion";

export function StoreButton({
  href,
  eyebrow,
  title,
  light
}: {
  href: string;
  eyebrow: string;
  title: string;
  light?: boolean;
}) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noreferrer"
      whileHover={{ y: -2, scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      className={[
        "group inline-flex min-w-[220px] items-center justify-between rounded-[1.75rem] border px-5 py-4 shadow-float transition",
        light
          ? "border-white/35 bg-white/12 text-white backdrop-blur"
          : "border-ink/10 bg-white text-ink hover:border-tide/25"
      ].join(" ")}
    >
      <div>
        <div
          className={[
            "text-xs font-semibold uppercase tracking-[0.22em]",
            light ? "text-white/70" : "text-ink/50"
          ].join(" ")}
        >
          {eyebrow}
        </div>
        <div className="mt-1 text-lg font-extrabold">{title}</div>
      </div>
      <div
        className={[
          "rounded-full px-3 py-2 text-xs font-bold",
          light ? "bg-white/18 text-white" : "bg-mist text-tide"
        ].join(" ")}
      >
        Download
      </div>
    </motion.a>
  );
}
