import { motion } from 'framer-motion';
import { GraduationCap, MapPin } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { journeyItems } from '../data/portfolioData';

export default function Education() {
  const education = journeyItems.filter((item) => item.id === 'giet-university');

  return (
    <section
      id="education"
      className="relative border-t border-white/[0.06] py-20 sm:py-28"
    >
      <div className="ambient-orb-violet pointer-events-none absolute right-0 bottom-10 h-[360px] w-[360px] rounded-full opacity-35" />

      <div className="relative mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <SectionHeading
          index="05"
          eyebrow="Education"
          title="Academic"
          accent="background."
        />

        <div className="relative pl-7 sm:pl-10">
          <div
            className="absolute top-3 bottom-3 left-2.5 w-px bg-gradient-to-b from-violet-400 via-blue-500/50 to-transparent sm:left-3.5"
            aria-hidden="true"
          />

          {education.map((item) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, x: -16, y: 20 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="glass-panel glass-panel-hover relative rounded-3xl p-6 sm:p-8"
            >
              <span
                className="absolute top-8 -left-[25px] flex h-4 w-4 items-center justify-center rounded-full border-2 border-violet-300 bg-[#05050a] shadow-[0_0_16px_rgba(139,92,246,0.9)] sm:-left-[34px]"
                aria-hidden="true"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-violet-300" />
              </span>

              <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-violet-400/35 bg-gradient-to-br from-violet-500/20 via-blue-500/15 to-cyan-400/10 text-violet-200">
                  <GraduationCap className="h-6 w-6" aria-hidden="true" />
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="font-mono text-xs tracking-[0.16em] text-violet-300 uppercase">
                      B.Tech · {item.badge}
                    </p>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-[#c7cbdc]">
                      <MapPin className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
                      {item.location}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                    {item.organization}
                  </h3>
                  <p className="mt-1.5 text-base font-medium text-cyan-200">
                    {item.title}
                  </p>
                  <p className="mt-1 font-mono text-xs text-[#9ea3ba]">
                    {item.period}
                  </p>
                  <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#b4b8cc] sm:text-base">
                    {item.description}
                  </p>

                  <div className="mt-6 border-t border-white/[0.08] pt-5">
                    <p className="mb-3 font-mono text-xs tracking-[0.16em] text-[#9398af] uppercase">
                      Key Focus Areas
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-xl border border-violet-400/20 bg-violet-500/[0.08] px-3 py-1.5 text-xs font-medium text-violet-100"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
