import { motion } from "framer-motion";
import { fadeUp } from "../lib/motion";

export function SectionHeading({
  eyebrow,
  title,
  body
}: {
  eyebrow: string;
  title: string;
  body?: string;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={fadeUp}
      transition={{ duration: 0.45 }}
      className="max-w-2xl"
    >
      <p className="text-sm font-bold uppercase tracking-[0.24em] text-tide">{eyebrow}</p>
      <h3 className="mt-4 text-4xl font-extrabold tracking-[-0.03em]">{title}</h3>
      {body ? <p className="mt-5 text-base leading-7 text-ink/68">{body}</p> : null}
    </motion.div>
  );
}
