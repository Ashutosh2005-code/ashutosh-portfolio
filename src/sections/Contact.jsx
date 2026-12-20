import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  Send,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/SocialIcons';
import { useRef, useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import { profile } from '../data/portfolioData';

export default function Contact({ onNotify }) {
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef(null);

  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(profile.email);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = profile.email;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        const ok = document.execCommand('copy');
        textarea.remove();
        if (!ok) throw new Error('Copy blocked');
      }

      window.clearTimeout(copyTimerRef.current);
      setCopied(true);
      onNotify?.('Email address copied to clipboard.', 'success');
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 2400);
    } catch {
      onNotify?.(`Copy unavailable — please copy ${profile.email} manually.`, 'info');
    }
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please write a short message (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const subjectText = form.subject.trim() || `Portfolio inquiry from ${form.name.trim()}`;
    const bodyLines = [
      form.message.trim(),
      '',
      '—',
      `From: ${form.name.trim()}`,
      `Reply-to: ${form.email.trim()}`,
    ];
    const mailtoUrl = `mailto:${profile.email}?subject=${encodeURIComponent(
      subjectText
    )}&body=${encodeURIComponent(bodyLines.join('\n'))}`;

    window.location.href = mailtoUrl;
    onNotify?.('Opening your email app with this pre-filled message.', 'info');
  };

  const handleChange = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <section
      id="contact"
      className="relative border-t border-white/[0.06] py-20 sm:py-28"
    >
      <div className="ambient-orb-violet pointer-events-none absolute bottom-10 -left-24 h-[400px] w-[400px] rounded-full opacity-40" />

      <div className="relative mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <SectionHeading
          index="07"
          eyebrow="Contact"
          title={profile.contactHeadingStart}
          accent={profile.contactHeadingAccent}
          description={profile.contactIntro}
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[0.92fr_1.08fr]">
          {/* Left Direct Channels */}
          <div className="flex flex-col gap-5">
            <motion.article
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
              className="glass-panel flex flex-col justify-between rounded-3xl p-6 sm:p-7"
            >
              <div>
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-violet-400/35 bg-violet-500/15 text-violet-200">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="mt-5 font-mono text-xs tracking-[0.16em] text-[#9398af] uppercase">
                  Direct Email
                </p>
                <a
                  href={`mailto:${profile.email}`}
                  className="mt-1.5 block font-display text-xl font-bold break-all text-white transition-colors hover:text-cyan-300 sm:text-2xl"
                >
                  {profile.email}
                </a>
                <p className="mt-3 text-sm leading-relaxed text-[#b4b8cc]">
                  {profile.contactCardNote}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                >
                  <span>Send Email</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/14 bg-white/[0.04] px-4 text-sm font-semibold text-white transition-colors hover:border-cyan-400/45 hover:bg-cyan-400/10"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>
            </motion.article>

            <motion.a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              whileHover={{ y: -3 }}
              className="glass-panel glass-panel-hover flex items-center gap-4 rounded-2xl p-5"
            >
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-white">
                <GithubIcon className="h-5 w-5" />
              </span>
              <span className="min-w-0 flex-1">
                <strong className="block font-display text-base font-bold text-white">
                  GitHub
                </strong>
                <small className="block truncate font-mono text-xs text-[#9ea3ba]">
                  {profile.githubLabel}
                </small>
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-cyan-300" aria-hidden="true" />
            </motion.a>

            <motion.a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.14 }}
              whileHover={{ y: -3 }}
              className="glass-panel glass-panel-hover flex items-center gap-4 rounded-2xl p-5"
            >
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-500/10 text-cyan-200">
                <LinkedinIcon className="h-5 w-5" />
              </span>
              <span className="min-w-0 flex-1">
                <strong className="block font-display text-base font-bold text-white">
                  LinkedIn
                </strong>
                <small className="block truncate font-mono text-xs text-[#9ea3ba]">
                  {profile.linkedinLabel}
                </small>
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-cyan-300" aria-hidden="true" />
            </motion.a>
          </div>

          {/* Right Validated Contact Composer */}
          <motion.form
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="glass-panel flex flex-col justify-between rounded-3xl p-6 sm:p-8"
          >
            <div>
              <h3 className="font-display text-2xl font-bold text-white">
                Send a message
              </h3>
              <p className="mt-2 text-sm text-[#a1a6bc]">
                No third-party form backend is configured yet — submitting validates your note and opens your default email app pre-filled to{' '}
                <span className="font-mono text-xs text-cyan-200">{profile.email}</span>.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-xs font-medium tracking-wide text-[#c7cbdc]">
                    Your Name *
                  </span>
                  <input
                    type="text"
                    value={form.name}
                    onChange={handleChange('name')}
                    placeholder="Alex Sharma"
                    aria-invalid={Boolean(errors.name)}
                    className={`min-h-[46px] w-full rounded-xl border bg-white/[0.04] px-4 text-base text-white placeholder-[#7f859c] transition-colors sm:text-sm ${
                      errors.name ? 'border-rose-400/70' : 'border-white/12 focus:border-cyan-400/60'
                    }`}
                  />
                  {errors.name ? (
                    <span className="mt-1.5 block text-xs text-rose-300">{errors.name}</span>
                  ) : null}
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-xs font-medium tracking-wide text-[#c7cbdc]">
                    Your Email *
                  </span>
                  <input
                    type="email"
                    value={form.email}
                    onChange={handleChange('email')}
                    placeholder="alex@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className={`min-h-[46px] w-full rounded-xl border bg-white/[0.04] px-4 text-base text-white placeholder-[#7f859c] transition-colors sm:text-sm ${
                      errors.email ? 'border-rose-400/70' : 'border-white/12 focus:border-cyan-400/60'
                    }`}
                  />
                  {errors.email ? (
                    <span className="mt-1.5 block text-xs text-rose-300">{errors.email}</span>
                  ) : null}
                </label>
              </div>

              <label className="mt-4 block">
                <span className="mb-1.5 block text-xs font-medium tracking-wide text-[#c7cbdc]">
                  Subject
                </span>
                <input
                  type="text"
                  value={form.subject}
                  onChange={handleChange('subject')}
                  placeholder="Internship opportunity / Project collaboration"
                  className="min-h-[46px] w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 text-base text-white placeholder-[#7f859c] transition-colors focus:border-cyan-400/60 sm:text-sm"
                />
              </label>

              <label className="mt-4 block">
                <span className="mb-1.5 block text-xs font-medium tracking-wide text-[#c7cbdc]">
                  Message *
                </span>
                <textarea
                  rows={5}
                  value={form.message}
                  onChange={handleChange('message')}
                  placeholder="Tell me about the role, project, or idea you'd like to discuss..."
                  aria-invalid={Boolean(errors.message)}
                  className={`w-full resize-none rounded-xl border bg-white/[0.04] p-4 text-base text-white placeholder-[#7f859c] transition-colors sm:text-sm ${
                    errors.message
                      ? 'border-rose-400/70'
                      : 'border-white/12 focus:border-cyan-400/60'
                  }`}
                />
                {errors.message ? (
                  <span className="mt-1.5 block text-xs text-rose-300">{errors.message}</span>
                ) : null}
              </label>
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.015, y: -1 }}
              whileTap={{ scale: 0.99 }}
              className="mt-6 inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-500 px-6 text-sm font-semibold text-white shadow-[0_14px_34px_-12px_rgba(99,102,241,0.75)] transition-opacity hover:opacity-95"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Compose in Email App</span>
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
