import { motion } from "framer-motion";
import { fadeUp } from "../lib/motion";

export function SiteHeader({
  privacy,
  deleteAccount,
  login
}: {
  privacy?: boolean;
  deleteAccount?: boolean;
  login?: boolean;
}) {
  const secondaryLink = login
    ? { href: "/", label: "Home" }
    : deleteAccount
    ? { href: "/", label: "Home" }
    : privacy
      ? { href: "/", label: "Home" }
      : { href: "/privacy", label: "Privacy" };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={fadeUp}
      transition={{ duration: 0.5 }}
      className="flex items-center justify-between"
    >
      <a href="/" className="flex items-center gap-4">
        <img
          src="/icon.png"
          alt="Migrant Life"
          className="h-14 w-14 rounded-[1.3rem] bg-white object-cover shadow-float"
        />
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.26em] text-tide">Migrant Life</p>
          <h1 className="text-lg font-extrabold sm:text-xl">migrantlifeinthai.com</h1>
        </div>
      </a>

      <div className="flex items-center gap-3">
        <a
          href={secondaryLink.href}
          className="rounded-full border border-ink/10 bg-white/80 px-5 py-3 text-sm font-bold text-ink backdrop-blur transition hover:border-tide/30 hover:text-tide"
        >
          {secondaryLink.label}
        </a>
        {!privacy && !deleteAccount && !login ? (
          <a
            href="/login"
            className="rounded-full border border-ink/10 bg-white/80 px-5 py-3 text-sm font-bold text-ink backdrop-blur transition hover:border-tide/30 hover:text-tide"
          >
            Login
          </a>
        ) : null}
        {!privacy && !deleteAccount && !login ? (
          <a
            href="#download"
            className="rounded-full border border-ink/10 bg-white/80 px-5 py-3 text-sm font-bold text-ink backdrop-blur transition hover:border-tide/30 hover:text-tide"
          >
            Get the app
          </a>
        ) : null}
      </div>
    </motion.div>
  );
}
