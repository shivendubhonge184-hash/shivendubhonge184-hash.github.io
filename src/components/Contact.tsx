import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { IDENTITY } from '../data/portfolio';

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(IDENTITY.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${IDENTITY.email}`;
    }
  };

  const handleComposeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalSubject = subject.trim() || `Portfolio Inquiry from ${senderName.trim() || 'Visitor'}`;
    const finalBody = [
      senderName.trim() ? `Hi Shivendu,\n\nMy name is ${senderName.trim()}.` : 'Hi Shivendu,',
      '',
      message.trim(),
    ].join('\n');

    const mailto = `mailto:${IDENTITY.email}?subject=${encodeURIComponent(finalSubject)}&body=${encodeURIComponent(finalBody)}`;
    window.location.href = mailto;
  };

  return (
    <section
      id="contact"
      className="relative border-t border-white/[0.05] bg-[#090d11]/80 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55 }}
          className="mb-12"
        >
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-emerald-400">
            06 // Establish Connection
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#f0f6fc] sm:text-4xl">
            Let&apos;s connect &amp; collaborate.
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#8b98a5] sm:text-base">
            Open to conversations around software engineering, cybersecurity projects, learning
            collaborations, and student developer opportunities.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            className="space-y-4 lg:col-span-5"
          >
            {/* Email Card */}
            <div className="rounded-2xl border border-white/[0.08] bg-[#0c1014] p-5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-emerald-400">
                  <Mail className="h-4 w-4" />
                  Direct Email
                </span>
                <button
                  type="button"
                  onClick={() => void copyEmail()}
                  className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-[#9aa7b4] transition-colors hover:border-emerald-400/40 hover:text-emerald-300"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>
              <a
                href={`mailto:${IDENTITY.email}`}
                className="mt-3 block break-all font-mono text-sm text-[#e6edf3] transition-colors hover:text-emerald-300"
              >
                {IDENTITY.email}
              </a>
            </div>

            {/* Location Card */}
            <div className="rounded-2xl border border-white/[0.08] bg-[#0c1014] p-5">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-emerald-400">
                <MapPin className="h-4 w-4" />
                Location
              </span>
              <p className="mt-2.5 text-sm font-medium text-[#e6edf3]">{IDENTITY.location}</p>
              <p className="mt-1 text-xs text-[#7c8a97]">{IDENTITY.education.college}</p>
            </div>

            {/* Social Links */}
            <div className="grid grid-cols-2 gap-3">
              <a
                href={IDENTITY.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-[#0c1014] p-4 transition-all hover:border-emerald-400/35 hover:bg-[#0f151b]"
              >
                <Github className="h-5 w-5 text-emerald-400" />
                <div>
                  <p className="text-sm font-semibold text-[#f0f6fc]">GitHub</p>
                  <p className="font-mono text-[11px] text-[#7c8a97]">Code &amp; Repos</p>
                </div>
              </a>
              <a
                href={IDENTITY.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-[#0c1014] p-4 transition-all hover:border-emerald-400/35 hover:bg-[#0f151b]"
              >
                <Linkedin className="h-5 w-5 text-emerald-400" />
                <div>
                  <p className="text-sm font-semibold text-[#f0f6fc]">LinkedIn</p>
                  <p className="font-mono text-[11px] text-[#7c8a97]">Network</p>
                </div>
              </a>
            </div>
          </motion.div>

          {/* Interactive Mailto Message Composer */}
          <motion.form
            onSubmit={handleComposeSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="rounded-2xl border border-white/[0.08] bg-[#0c1014] p-6 sm:p-7 lg:col-span-7"
          >
            <div className="mb-5 flex items-center justify-between">
              <h3 className="font-display text-lg font-semibold text-[#f0f6fc]">
                Draft a quick message
              </h3>
              <span className="font-mono text-[11px] text-[#667584]">Opens your mail client</span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono text-xs text-[#8b98a5]"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Alex Sharma"
                  className="w-full rounded-xl border border-white/10 bg-[#080b0e] px-3.5 py-2.5 text-sm text-[#e6edf3] placeholder-[#4b5966] transition-colors focus:border-emerald-400/50 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block font-mono text-xs text-[#8b98a5]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Project collaboration / Question"
                  className="w-full rounded-xl border border-white/10 bg-[#080b0e] px-3.5 py-2.5 text-sm text-[#e6edf3] placeholder-[#4b5966] transition-colors focus:border-emerald-400/50 focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-message"
                className="mb-1.5 block font-mono text-xs text-[#8b98a5]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your note here..."
                className="w-full resize-none rounded-xl border border-white/10 bg-[#080b0e] px-3.5 py-2.5 text-sm text-[#e6edf3] placeholder-[#4b5966] transition-colors focus:border-emerald-400/50 focus:outline-none"
              />
            </div>

            <div className="mt-5 flex items-center justify-end">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-400 px-5 py-2.5 text-sm font-semibold text-[#06110c] transition-colors hover:bg-emerald-300"
              >
                <Send className="h-4 w-4" />
                Compose Email
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
