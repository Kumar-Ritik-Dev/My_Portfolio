import { useState } from 'react';
import { Check, Copy, Github, Globe, Linkedin, Mail, Send } from 'lucide-react';
import { profile } from '../data/portfolioData';

export default function ContactFooter() {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3500);
    e.target.reset();
  };

  return (
    <footer id="contact" className="bg-[#080A0D]/75 py-20 backdrop-blur-md lg:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Callout */}
          <div className="lg:col-span-6">
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              05 // Connect
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F3F4F6] sm:text-4xl">
              Let&apos;s build something reliable.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
              Open to collaborating on full-stack web applications, Linux/cloud automation, and
              software engineering opportunities.
            </p>

            {/* Quick Copy Email */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2.5 rounded-full border border-hairline bg-surface px-4 py-2.5 text-sm text-[#F3F4F6] transition-colors hover:border-accent/60"
              >
                <Mail className="h-4 w-4 text-accent" />
                <span className="font-mono text-xs sm:text-sm">{profile.email}</span>
                {copied ? (
                  <Check className="h-4 w-4 text-emerald-400" />
                ) : (
                  <Copy className="h-4 w-4 text-[#9CA3AF]" />
                )}
              </button>
              {copied && (
                <span className="font-mono text-xs text-emerald-400">Copied to clipboard</span>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface px-4 py-2 text-xs font-medium text-[#D1D5DB] transition-colors hover:border-accent/50 hover:text-accent"
              >
                <Github className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface px-4 py-2 text-xs font-medium text-[#D1D5DB] transition-colors hover:border-accent/50 hover:text-accent"
              >
                <Linkedin className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
              </a>
              <span className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface px-4 py-2 font-mono text-xs text-[#9CA3AF]">
                <Globe className="h-3.5 w-3.5 text-accent" />
                <span>{profile.languages.join(' · ')}</span>
              </span>
            </div>
          </div>

          {/* Right Message Card */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleFormSubmit}
              className="rounded-2xl border border-hairline bg-surface/80 p-6 backdrop-blur-md sm:p-7"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[11px] uppercase tracking-wider text-[#9CA3AF]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="Your name"
                    className="mt-1.5 w-full rounded-xl border border-hairline bg-[#0A0C10] px-3.5 py-2.5 text-sm text-[#F3F4F6] placeholder-[#6B7280] focus:border-accent focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[11px] uppercase tracking-wider text-[#9CA3AF]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="you@domain.com"
                    className="mt-1.5 w-full rounded-xl border border-hairline bg-[#0A0C10] px-3.5 py-2.5 text-sm text-[#F3F4F6] placeholder-[#6B7280] focus:border-accent focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[11px] uppercase tracking-wider text-[#9CA3AF]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  placeholder="Tell me about the role, project, or collaboration..."
                  className="mt-1.5 w-full resize-none rounded-xl border border-hairline bg-[#0A0C10] px-3.5 py-2.5 text-sm text-[#F3F4F6] placeholder-[#6B7280] focus:border-accent focus:outline-none"
                />
              </div>

              <div className="mt-5 flex items-center justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[#F3F4F6] px-5 py-2.5 text-sm font-semibold text-[#0A0C10] transition-colors hover:bg-accent"
                >
                  <Send className="h-4 w-4" />
                  <span>Send Message</span>
                </button>
                {submitted && (
                  <span className="font-mono text-xs text-emerald-400">
                    Message queued (connect Formspree/EmailJS to deliver live)
                  </span>
                )}
              </div>
            </form>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-3 border-t border-hairline pt-6 text-xs text-[#6B7280] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {profile.fullName}. All rights reserved.</p>
          <p className="font-mono">
            {profile.workAffiliation} · {profile.location}
          </p>
        </div>
      </div>
    </footer>
  );
}
