import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Info, X } from 'lucide-react';

export default function Toast({ toast, onDismiss }) {
  return (
    <div
      className="pointer-events-none fixed right-5 bottom-20 z-[90] flex max-w-[calc(100vw-2.5rem)] justify-end"
      role="status"
      aria-live="polite"
    >
      <AnimatePresence>
        {toast ? (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto flex max-w-md items-center gap-3 rounded-2xl border border-violet-400/40 bg-[#101225]/95 px-4 py-3 text-sm text-[#f4f4f9] shadow-[0_20px_50px_-15px_rgba(0,0,0,0.9)] backdrop-blur-xl"
          >
            {toast.tone === 'info' ? (
              <Info className="h-4 w-4 shrink-0 text-cyan-300" aria-hidden="true" />
            ) : (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
            )}
            <span className="leading-snug">{toast.message}</span>
            <button
              type="button"
              onClick={onDismiss}
              aria-label="Dismiss notification"
              className="ml-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#a6abc2] transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
