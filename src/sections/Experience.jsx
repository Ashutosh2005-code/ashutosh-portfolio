import { motion } from 'framer-motion';
import { Award, MapPin } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { journeyItems } from '../data/portfolioData';

export default function Experience() {
  const experience = journeyItems.filter((item) => item.id !== 'giet-university');

  return (
    <section
      id="experience"
      className="relative border-t border-white/[0.06] py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <SectionHeading
          index="04"
          eyebrow="Experience & Activities"
          title="Community & technical"
          accent="leadership."
        />

        <div className="relative pl-7 sm:pl-10">
          <div
            className="absolute top-3 bottom-3 left-2.5 w-px bg-gradient-to-b from-cyan-400 via-violet-500/60 to-transparent sm:left-3.5"
            aria-hidden="true"
          />

          {experience.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, x: -16, y: 20 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="glass-panel glass-panel-hover relative rounded-3xl p-6 sm:p-8"
            >
              <span
                className="absolute top-8 -left-[25px] flex h-4 w-4 items-center justify-center rounded-full border-2 border-cyan-300 bg-[#05050a] shadow-[0_0_16px_rgba(34,211,238,0.85)] sm:-left-[34px]"
                aria-hidden="true"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
              </span>

              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div>
                  <p className="font-mono text-xs tracking-[0.16em] text-cyan-300 uppercase">
                    {item.title}
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-bold text-white sm:text-3xl">
                    {item.organization}
                  </h3>
                  <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-[#a1a6bc]">
                    <span className="inline-flex items-center gap-1.5">
                      <Award className="h-3.5 w-3.5 text-violet-300" aria-hidden="true" />
                      {item.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
                      {item.location}
                    </span>
                  </div>
                </div>
                <span className="inline-flex w-fit items-center rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3.5 py-1.5 text-xs font-medium text-cyan-200">
                  {item.badge}
                </span>
              </div>

              <p className="mt-5 max-w-3xl text-sm leading-relaxed text-[#b4b8cc] sm:text-base">
                {item.description}
              </p>

              {item.highlights?.length > 0 ? (
                <ul className="mt-4 space-y-2">
                  {item.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#a8adc4]"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              ) : null}

              <div className="mt-6 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-[#d6daf0]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
