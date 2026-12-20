import { motion } from 'framer-motion';

export default function SectionHeading({ index, eyebrow, title, accent, description, align = 'left' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-12 max-w-3xl sm:mb-14 ${align === 'center' ? 'mx-auto text-center' : ''}`}
    >
      <div
        className={`mb-4 inline-flex items-center gap-3 font-mono text-xs tracking-[0.18em] text-cyan-300/90 uppercase ${
          align === 'center' ? 'justify-center' : ''
        }`}
      >
        <span className="inline-block h-px w-8 bg-gradient-to-r from-violet-400 to-cyan-400" aria-hidden="true" />
        <span>
          {index} / {eyebrow}
        </span>
      </div>
      <h2 className="font-display text-3xl leading-[1.12] font-bold tracking-[-0.035em] text-[#f4f4f9] sm:text-4xl lg:text-5xl">
        {title}{' '}
        {accent ? <span className="gradient-text">{accent}</span> : null}
      </h2>
      {description ? (
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#b4b8cc] sm:text-[17px]">
          {description}
        </p>
      ) : null}
    </motion.div>
  );
}
