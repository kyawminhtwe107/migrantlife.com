import { motion } from "framer-motion";
import { SectionHeading } from "../components/SectionHeading";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { StoreButton } from "../components/StoreButton";
import {
  APP_STORE_URL,
  faqs,
  features,
  GOOGLE_PLAY_URL,
  screenshots,
  steps
} from "../data/siteContent";
import { fadeUp } from "../lib/motion";

export function HomePage() {
  return (
    <div className="text-ink">
      <section className="relative overflow-hidden bg-hero-mesh">
        <div className="mx-auto max-w-7xl px-6 pb-20 pt-8 sm:px-8 lg:px-10">
          <SiteHeader />

          <div className="mt-14 grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              transition={{ duration: 0.55, delay: 0.05 }}
            >
              <div className="inline-flex rounded-full bg-white/80 px-4 py-2 text-sm font-semibold text-pine shadow-sm backdrop-blur">
                Built for migrants living in Thailand
              </div>
              <h2 className="mt-6 max-w-3xl text-5xl font-extrabold leading-[1.02] tracking-[-0.04em] sm:text-6xl">
                One app for reminders, services, places, and practical support in Thailand.
              </h2>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-ink/72">
                Migrant Life helps people in Thailand stay organized with visa tracking, service ordering, support
                chat, emergency access, and useful maps without jumping between scattered tools.
              </p>

              <div className="mt-8 flex flex-wrap gap-3 text-sm font-semibold text-ink/60">
                <div className="rounded-full border border-ink/10 bg-white/70 px-4 py-2">Visa reminders</div>
                <div className="rounded-full border border-ink/10 bg-white/70 px-4 py-2">Support chat</div>
                <div className="rounded-full border border-ink/10 bg-white/70 px-4 py-2">Maps and places</div>
                <div className="rounded-full border border-ink/10 bg-white/70 px-4 py-2">Emergency tools</div>
              </div>

              <div id="download" className="mt-10 flex flex-wrap gap-4">
                <StoreButton href={GOOGLE_PLAY_URL} eyebrow="Android" title="Google Play" />
                <StoreButton href={APP_STORE_URL} eyebrow="iPhone" title="App Store" />
              </div>

              <p className="mt-4 text-sm text-ink/55">
                Replace the store URLs in <code>src/data/siteContent.ts</code> with your final production links when they are ready.
              </p>
            </motion.div>

            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              transition={{ duration: 0.6, delay: 0.12 }}
              className="relative"
            >
              <div className="absolute -left-6 top-10 h-28 w-28 rounded-full bg-sun/60 blur-3xl" />
              <div className="absolute bottom-4 right-0 h-36 w-36 rounded-full bg-tide/20 blur-3xl" />

              <div className="relative overflow-hidden rounded-[2rem] border border-white/45 bg-white/80 p-4 shadow-float backdrop-blur">
                <div className="absolute inset-x-8 top-6 z-10 flex items-center justify-between">
                  <div className="rounded-full bg-white/80 px-3 py-2 text-xs font-bold uppercase tracking-[0.2em] text-tide backdrop-blur">
                    Migrant Life
                  </div>
                  <div className="rounded-full bg-[#16233e]/80 px-3 py-2 text-xs font-bold text-white backdrop-blur">
                    Live support
                  </div>
                </div>
                <img
                  src="/login-banner.png"
                  alt="Migrant Life app preview"
                  className="h-[520px] w-full rounded-[1.7rem] object-cover object-center"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="What it helps with"
          title="Practical support for everyday life in Thailand."
          body="The app is focused on the things migrants repeatedly need to check, remember, find, or ask about."
        />

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="overflow-hidden rounded-[2rem] border border-ink/10 bg-white shadow-float"
            >
              <div className={`h-2 bg-gradient-to-r ${feature.accent}`} />
              <div className="p-7">
                <h4 className="text-2xl font-extrabold">{feature.title}</h4>
                <p className="mt-4 text-base leading-7 text-ink/68">{feature.body}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="bg-[#f4f8ff]">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="App preview"
            title="Screens that match real migrant needs."
            body="These are branded visuals from the app experience, covering home, visa reminders, emergency access, and support services."
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {screenshots.map((shot, index) => (
              <motion.article
                key={shot.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="overflow-hidden rounded-[2rem] border border-ink/10 bg-white shadow-float"
              >
                <img src={shot.image} alt={shot.title} className="h-[280px] w-full object-cover" />
                <div className="p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.22em] text-tide">{shot.eyebrow}</p>
                  <h4 className="mt-3 text-2xl font-extrabold">{shot.title}</h4>
                  <p className="mt-3 text-base leading-7 text-ink/68">{shot.body}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink text-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:px-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            transition={{ duration: 0.45 }}
          >
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-sun">How it starts</p>
            <h3 className="mt-4 text-4xl font-extrabold tracking-[-0.03em]">Get started in a few minutes.</h3>
            <p className="mt-5 max-w-xl text-base leading-7 text-white/70">
              Migrant Life is designed to reduce friction. Open the app, choose your language, and start organizing
              the things that matter most.
            </p>
          </motion.div>

          <div className="grid gap-4">
            {steps.map((step, index) => (
              <motion.div
                key={step}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="flex gap-4 rounded-[1.8rem] border border-white/10 bg-white/5 p-5"
              >
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white text-lg font-extrabold text-ink">
                  {index + 1}
                </div>
                <p className="pt-1 text-base leading-7 text-white/80">{step}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading
            eyebrow="About"
            title="Designed around real, repeat problems."
            body="Migrant Life focuses on the admin load of living in Thailand: remembering dates, finding trusted contacts, ordering support services, and keeping critical information easy to reach."
          />

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            transition={{ duration: 0.45 }}
            className="grid gap-4 sm:grid-cols-2"
          >
            <div className="rounded-[1.8rem] border border-ink/10 bg-white p-6 shadow-float">
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-pine">Focus</p>
              <h4 className="mt-3 text-xl font-extrabold">Useful before beautiful</h4>
              <p className="mt-3 text-base leading-7 text-ink/68">
                Every screen is meant to solve a recurring need, not add noise.
              </p>
            </div>
            <div className="rounded-[1.8rem] border border-ink/10 bg-white p-6 shadow-float">
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-ember">Support</p>
              <h4 className="mt-3 text-xl font-extrabold">Human follow-up matters</h4>
              <p className="mt-3 text-base leading-7 text-ink/68">
                The app connects digital tools with admin support when a process needs human help.
              </p>
            </div>
            <div className="rounded-[1.8rem] border border-ink/10 bg-white p-6 shadow-float">
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-tide">Clarity</p>
              <h4 className="mt-3 text-xl font-extrabold">Important dates stay visible</h4>
              <p className="mt-3 text-base leading-7 text-ink/68">
                Visa, stay, and reporting deadlines are surfaced before they become urgent.
              </p>
            </div>
            <div className="rounded-[1.8rem] border border-ink/10 bg-white p-6 shadow-float">
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#9a5cff]">Access</p>
              <h4 className="mt-3 text-xl font-extrabold">Places and contacts in one flow</h4>
              <p className="mt-3 text-base leading-7 text-ink/68">
                The app combines service actions, map places, and support touchpoints instead of splitting them apart.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="bg-[#fff8ef]">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="FAQ"
            title="Questions people will ask before downloading."
            body="Use this section as a starting point. It can be expanded later with policy, privacy, and support answers."
          />

          <div className="mt-10 grid gap-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={faq.question}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="rounded-[1.8rem] border border-ink/10 bg-white p-6 shadow-float"
              >
                <h4 className="text-xl font-extrabold">{faq.question}</h4>
                <p className="mt-3 text-base leading-7 text-ink/68">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          transition={{ duration: 0.45 }}
          className="rounded-[2.2rem] bg-gradient-to-r from-tide to-[#2542b6] px-8 py-10 text-white shadow-float sm:px-10"
        >
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-bold uppercase tracking-[0.24em] text-white/70">Download</p>
              <h3 className="mt-3 text-4xl font-extrabold tracking-[-0.03em]">Take Migrant Life with you every day.</h3>
              <p className="mt-4 text-base leading-7 text-white/80">
                Get reminders, support, maps, and essential day-to-day tools in one place.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <StoreButton href={GOOGLE_PLAY_URL} eyebrow="Android" title="Google Play" light />
              <StoreButton href={APP_STORE_URL} eyebrow="iPhone" title="App Store" light />
            </div>
          </div>
        </motion.div>

        <SiteFooter />
      </section>
    </div>
  );
}
