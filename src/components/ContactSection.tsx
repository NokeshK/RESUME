import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, FileDown, Github, Linkedin, Mail, MapPin, Send } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';
import { usePortfolio } from '../context/PortfolioContext';
import { assetUrl } from '../utils/assetUrl';

export const ContactSection: React.FC = () => {
  const { announce } = usePortfolio();
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    role: 'Full Stack / Software Engineer',
    message: '',
  });
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      announce('Email address copied to clipboard');
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      announce('Please copy kothagundlanokesh@gmail.com manually');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { name?: string; email?: string; message?: string } = {};
    if (!formState.name.trim()) nextErrors.name = 'Please enter your name or organization.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email.trim())) {
      nextErrors.email = 'Please enter a valid work or personal email address.';
    }
    if (formState.message.trim().length < 10) {
      nextErrors.message = 'Please include a brief note (at least 10 characters).';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const subject = encodeURIComponent(`[Portfolio Inquiry - ${formState.role}] from ${formState.name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${formState.name.trim()}\nEmail: ${formState.email.trim()}\nOpportunity Type: ${formState.role}\n\n${formState.message.trim()}`
    );
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    announce('Prepared email draft in your default mail client');
  };

  return (
    <section id="contact" className="scroll-mt-20 border-t py-20" style={{ borderColor: 'var(--border-subtle)' }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left Column: Direct Details */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-5"
          >
            <p className="font-mono text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--accent-sky)' }}>
              Let&apos;s Connect
            </p>
            <h2 className="mt-2 text-2xl font-bold sm:text-3xl" style={{ color: 'var(--text-primary)' }}>
              Have an Opportunity? Let&apos;s Build Something Great.
            </h2>
            <p className="mt-3 text-sm leading-relaxed sm:text-base" style={{ color: 'var(--text-secondary)' }}>
              Open to Software Engineering, Full Stack, Backend, AI/ML, Generative AI, and Data Engineering internships and entry-level roles. Reach out directly via email, LinkedIn, or the quick inquiry form.
            </p>

            <div className="mt-6 space-y-3">
              <div className="surface-card flex items-center justify-between gap-3 rounded-xl p-4">
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="h-5 w-5 shrink-0" style={{ color: 'var(--accent-sky)' }} aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                      Email
                    </p>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="block truncate text-sm font-semibold hover:underline"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium cursor-pointer"
                  style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-canvas)', color: 'var(--text-secondary)' }}
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="surface-card flex items-center gap-2.5 rounded-xl p-4 text-sm font-semibold transition-colors hover:border-sky-400/50"
                  style={{ color: 'var(--text-primary)' }}
                >
                  <Linkedin className="h-5 w-5" style={{ color: 'var(--accent-sky)' }} aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="surface-card flex items-center gap-2.5 rounded-xl p-4 text-sm font-semibold transition-colors hover:border-sky-400/50"
                  style={{ color: 'var(--text-primary)' }}
                >
                  <Github className="h-5 w-5" style={{ color: 'var(--accent-indigo)' }} aria-hidden="true" />
                  <span>GitHub</span>
                </a>
              </div>

              <div className="surface-card flex items-center justify-between gap-3 rounded-xl p-4">
                <div className="flex items-center gap-2.5 text-xs" style={{ color: 'var(--text-muted)' }}>
                  <MapPin className="h-4 w-4" style={{ color: 'var(--accent-emerald)' }} aria-hidden="true" />
                  <span>{PERSONAL_INFO.location}</span>
                </div>
                <a
                  href={assetUrl('/resumes/Nokesh_Kothagundla_General_Resume.pdf')}
                  download="Nokesh_Kothagundla_General_Resume.pdf"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold hover:underline"
                  style={{ color: 'var(--accent-sky)' }}
                >
                  <FileDown className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Accessible Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <form onSubmit={handleSubmit} noValidate className="surface-card rounded-2xl p-6 sm:p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={formState.name}
                    onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    placeholder="Alex Morgan · Tech Recruiter"
                    className="mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm focus:border-sky-400 focus:outline-none"
                    style={{
                      borderColor: errors.name ? '#f43f5e' : 'var(--border-strong)',
                      backgroundColor: 'var(--bg-canvas)',
                      color: 'var(--text-primary)',
                    }}
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1 text-xs text-rose-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={formState.email}
                    onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    placeholder="recruiter@company.com"
                    className="mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm focus:border-sky-400 focus:outline-none"
                    style={{
                      borderColor: errors.email ? '#f43f5e' : 'var(--border-strong)',
                      backgroundColor: 'var(--bg-canvas)',
                      color: 'var(--text-primary)',
                    }}
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1 text-xs text-rose-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="contact-role" className="block text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                  Opportunity / Role Focus
                </label>
                <select
                  id="contact-role"
                  name="role"
                  value={formState.role}
                  onChange={(e) => setFormState((s) => ({ ...s, role: e.target.value }))}
                  className="mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm focus:border-sky-400 focus:outline-none"
                  style={{
                    borderColor: 'var(--border-strong)',
                    backgroundColor: 'var(--bg-canvas)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <option>Full Stack / Software Engineer</option>
                  <option>Backend / Java Developer</option>
                  <option>AI / ML &amp; Generative AI Engineer</option>
                  <option>Data Scientist / Data Analyst</option>
                  <option>Data Engineer</option>
                  <option>Internship / Campus Hiring</option>
                </select>
              </div>

              <div className="mt-5">
                <label htmlFor="contact-message" className="block text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={formState.message}
                  onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  placeholder="Share details about the role, team, or interview timeline..."
                  className="mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm focus:border-sky-400 focus:outline-none"
                  style={{
                    borderColor: errors.message ? '#f43f5e' : 'var(--border-strong)',
                    backgroundColor: 'var(--bg-canvas)',
                    color: 'var(--text-primary)',
                  }}
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1 text-xs text-rose-400">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button type="submit" className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm btn-primary cursor-pointer">
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Send Message via Email</span>
                </button>

                {submitted && (
                  <p className="text-xs font-medium" style={{ color: 'var(--accent-emerald)' }}>
                    Email draft opened! You can also email {PERSONAL_INFO.email} directly.
                  </p>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
