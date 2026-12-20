import { motion } from 'framer-motion';
import { CalendarClock, Code2, GraduationCap, Layers } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { highlights, profile } from '../data/portfolioData';

const iconMap = {
  GraduationCap,
  CalendarClock,
  Layers,
  Code2,
};

export default function About() {
  return (
    <section
      id="about"
      className="relative border-t border-white/[0.06] py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <SectionHeading
          index="01"
          eyebrow="About Me"
          title="Focused on clean UI,"
          accent="practical frontend engineering."
        />

        <div className="grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          {/* Editorial Bio + Code Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6"
          >
            <div className="space-y-5 text-base leading-[1.8] text-[#b4b8cc] sm:text-[17px]">
              {profile.aboutParagraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 28)}>{paragraph}</p>
              ))}
            </div>

            {/* Signature developer config snippet */}
            <div className="glass-panel overflow-hidden rounded-2xl border border-white/10">
              <div className="flex items-center justify-between border-b border-white/[0.08] bg-white/[0.02] px-4 py-2.5">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <span className="font-mono text-xs text-[#9ea3ba]">ashutosh.config.js</span>
                <span className="font-mono text-xs text-violet-300">ES6</span>
              </div>
              <pre className="overflow-x-auto p-5 font-mono text-xs leading-[1.9] text-[#cdd2e6] sm:text-[13px]">
                <code>
                  <span className="text-violet-300">const</span>{' '}
                  <span className="text-cyan-300">developer</span> = {'{\n'}
                  {'  '}name: <span className="text-emerald-300">&apos;{profile.name}&apos;</span>,{'\n'}
                  {'  '}role: <span className="text-emerald-300">&apos;React &amp; Frontend Developer&apos;</span>,{'\n'}
                  {'  '}university: <span className="text-emerald-300">&apos;{profile.university}&apos;</span>,{'\n'}
                  {'  '}degree: <span className="text-emerald-300">&apos;B.Tech CSE (AI &amp; ML)&apos;</span>,{'\n'}
                  {'  '}timeline: <span className="text-amber-300">&apos;{profile.studyPeriod}&apos;</span>,{'\n'}
                  {'  '}focus: [
                  {profile.configFocus.map((item, i) => (
                    <span key={item}>
                      <span className="text-emerald-300">&apos;{item}&apos;</span>
                      {i < profile.configFocus.length - 1 ? ', ' : ''}
                    </span>
                  ))}
                  ],{'\n'}
                  {'  '}openToInternships: <span className="text-violet-300">true</span>{'\n'}
                  {'};'}
                </code>
              </pre>
            </div>
          </motion.div>

          {/* Bento Highlight Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {highlights.map((item, idx) => {
              const Icon = iconMap[item.icon] ?? Code2;
              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.07,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -4 }}
                  className="glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-6"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-violet-400/25 bg-gradient-to-br from-violet-500/20 to-cyan-400/10 text-cyan-300">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="mt-6">
                    <p className="font-mono text-xs tracking-[0.12em] text-[#9398af] uppercase">
                      {item.label}
                    </p>
                    <p className="mt-1.5 font-display text-lg font-bold text-white">
                      {item.value}
                    </p>
                    <p className="mt-1 text-xs text-[#9ea3ba]">{item.detail}</p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
