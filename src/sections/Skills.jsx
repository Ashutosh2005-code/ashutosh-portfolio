import { motion } from 'framer-motion';
import { Database, Layout, Sparkles, Terminal, Wrench } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { skillCategories } from '../data/portfolioData';

const iconMap = {
  Layout,
  Terminal,
  Database,
  Sparkles,
  Wrench,
};

const accentStyles = {
  violet: {
    icon: 'border-violet-400/30 bg-violet-500/15 text-violet-300',
    glow: 'hover:border-violet-400/50',
    chip: 'border-violet-400/20 bg-violet-500/[0.08] text-violet-100',
  },
  cyan: {
    icon: 'border-cyan-400/30 bg-cyan-500/15 text-cyan-300',
    glow: 'hover:border-cyan-400/50',
    chip: 'border-cyan-400/20 bg-cyan-500/[0.08] text-cyan-100',
  },
  blue: {
    icon: 'border-blue-400/30 bg-blue-500/15 text-blue-300',
    glow: 'hover:border-blue-400/50',
    chip: 'border-blue-400/20 bg-blue-500/[0.08] text-blue-100',
  },
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative border-t border-white/[0.06] py-20 sm:py-28"
    >
      <div className="ambient-orb-cyan pointer-events-none absolute top-24 right-0 h-[360px] w-[360px] rounded-full opacity-35" />

      <div className="relative mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <SectionHeading
          index="02"
          eyebrow="Technical Skills"
          title="Skills & tools I build"
          accent="and interview with."
          description="Organized to distinguish core skills listed on my resume from tooling applied specifically in this portfolio upgrade. No inflated proficiency bars."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {skillCategories.map((category, idx) => {
            const Icon = iconMap[category.icon] ?? Layout;
            const style = accentStyles[category.accent] ?? accentStyles.violet;

            return (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4 }}
                className={`glass-panel flex flex-col rounded-3xl p-6 transition-all duration-300 sm:p-7 ${style.glow}`}
              >
                <div>
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl border ${style.icon}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-xl font-bold text-white">
                      {category.title}
                    </h3>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#a8adc4]">
                    {category.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-1 flex-col gap-3">
                  <div className="flex flex-wrap gap-2.5">
                    {category.coreItems.map((skill) => (
                      <span
                        key={skill}
                        className={`rounded-xl border px-3 py-1.5 font-mono text-xs font-medium ${style.chip}`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                  {category.projectItems?.length > 0 ? (
                    <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-white/[0.06] pt-3">
                      <span className="font-mono text-xs tracking-[0.06em] text-[#9398af] uppercase">
                        Project tooling:
                      </span>
                      {category.projectItems.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-lg border border-dashed border-white/20 bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-[#c7cbdc]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  ) : null}
                </div>
              </motion.article>
            );
          })}
        </div>

        <p className="mt-6 font-mono text-xs leading-relaxed text-[#9398af]">
          Solid badges indicate core skills and fundamentals verified on my resume; dashed badges indicate tooling used specifically in building this React portfolio.
        </p>
      </div>
    </section>
  );
}
