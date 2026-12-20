import { motion } from 'framer-motion';
import { Download, Eye, FileText } from 'lucide-react';
import { useState } from 'react';
import ResumeModal from '../components/ResumeModal';
import SectionHeading from '../components/SectionHeading';
import { profile } from '../data/portfolioData';

export default function Resume() {
  const [previewOpen, setPreviewOpen] = useState(false);

  return (
    <section
      id="resume"
      className="relative border-t border-white/[0.06] py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <SectionHeading
          index="06"
          eyebrow="Resume"
          title="Curriculum"
          accent="Vitae."
          description={profile.resumeIntro}
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="glass-panel relative overflow-hidden rounded-3xl p-6 sm:p-10"
        >
          <div className="ambient-orb-cyan pointer-events-none absolute -top-20 right-0 h-56 w-56 opacity-45" />

          <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="flex items-start gap-4 sm:gap-5">
              <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/35 bg-gradient-to-br from-violet-500/20 to-cyan-400/15 text-cyan-200 shadow-[0_0_30px_rgba(34,211,238,0.18)]">
                <FileText className="h-6 w-6" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                  {profile.resumeFileName}
                </h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#b4b8cc] sm:text-base">
                  Updated PDF detailing my React and frontend development skills, deployed projects, and B.Tech CSE (AI &amp; ML) education at {profile.university}.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <motion.button
                type="button"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setPreviewOpen(true)}
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-2xl border border-white/14 bg-white/[0.04] px-5 text-sm font-semibold text-white transition-colors hover:border-cyan-400/45 hover:bg-cyan-400/10 sm:flex-none"
              >
                <Eye className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                <span>Preview PDF</span>
              </motion.button>
              <motion.a
                href={profile.resumeUrl}
                download={profile.resumeFileName}
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 px-6 text-sm font-semibold text-white shadow-[0_12px_32px_-10px_rgba(124,58,237,0.75)] sm:flex-none"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>

      <ResumeModal open={previewOpen} onClose={() => setPreviewOpen(false)} />
    </section>
  );
}
