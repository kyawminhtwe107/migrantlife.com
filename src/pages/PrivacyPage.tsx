import { motion } from "framer-motion";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { privacySections } from "../data/siteContent";
import { fadeUp } from "../lib/motion";

export function PrivacyPage() {
  return (
    <div className="min-h-screen bg-hero-mesh text-ink">
      <div className="mx-auto max-w-5xl px-6 pb-20 pt-8 sm:px-8 lg:px-10">
        <SiteHeader privacy />

        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="mt-14"
        >
          <div className="inline-flex rounded-full bg-white/85 px-4 py-2 text-sm font-semibold text-pine shadow-sm backdrop-blur">
            Privacy Policy
          </div>
          <h2 className="mt-6 max-w-3xl text-5xl font-extrabold leading-[1.02] tracking-[-0.04em] sm:text-6xl">
            How Migrant Life handles user information.
          </h2>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-ink/72">
            This page explains, in plain terms, the kinds of information Migrant Life may collect, why it is used,
            and the choices users may have inside the app and through device settings.
          </p>
          <p className="mt-4 text-sm text-ink/55">Last updated: July 16, 2026</p>
        </motion.div>

        <div className="mt-12 grid gap-5">
          {privacySections.map((section, index) => (
            <motion.article
              key={section.title}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              transition={{ duration: 0.4, delay: index * 0.04 }}
              className="rounded-[2rem] border border-ink/10 bg-white/85 p-7 shadow-float backdrop-blur"
            >
              <h3 className="text-2xl font-extrabold">{section.title}</h3>
              <p className="mt-4 text-base leading-8 text-ink/70">{section.body}</p>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          transition={{ duration: 0.4 }}
          className="mt-10 rounded-[2rem] border border-ink/10 bg-white/85 p-7 shadow-float backdrop-blur"
        >
          <h3 className="text-2xl font-extrabold">Contact and updates</h3>
          <p className="mt-4 text-base leading-8 text-ink/70">
            If your final legal or operational policy needs stricter wording, jurisdiction-specific clauses, or a
            dedicated support address, update this page before public launch. This page is a website privacy page for
            Migrant Life and should stay aligned with how the app and backend actually operate.
          </p>
        </motion.div>

        <SiteFooter />
      </div>
    </div>
  );
}
