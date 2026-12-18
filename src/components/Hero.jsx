import { motion } from 'framer-motion';
import { ArrowDownRight, Github, Linkedin, Mail, MapPin, Terminal } from 'lucide-react';
import { profile } from '../data/portfolioData';

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden border-b border-hairline/70 pt-24"
    >
      {/* Subtle rim spotlight behind portrait */}
      <div className="hero-rim-glow pointer-events-none absolute inset-0" aria-hidden="true" />

      {/* Top metadata bar */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-2 px-6 pt-4">
        <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#9CA3AF]">
          <Terminal className="h-3.5 w-3.5 text-accent" />
          <span>Portfolio // 2026</span>
          <span className="hidden text-[#4B5563] sm:inline">·</span>
          <span className="hidden text-[11px] text-accent/80 sm:inline">
            Type or scroll to interact with 3D deck
          </span>
        </div>
        <div className="inline-flex items-center gap-1.5 font-mono text-xs text-[#9CA3AF]">
          <MapPin className="h-3.5 w-3.5 text-accent" />
          <span>{profile.location}</span>
        </div>
      </div>

      {/* Layered Display Name + Cutout Portrait */}
      <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-end px-6 pt-6 lg:pt-10">
        {/* Oversized Editorial Typography Layer (behind portrait) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="pointer-events-none absolute inset-x-0 top-[10%] z-0 flex select-none flex-col items-center text-center sm:top-[8%] lg:top-[6%]"
          aria-hidden="true"
        >
          <span className="font-display text-[19vw] font-extrabold leading-[0.84] tracking-tighter text-[#F3F4F6]/[0.07] sm:text-[15vw] lg:text-[11.5rem]">
            {profile.firstName}
          </span>
          <span className="text-outline-subtle font-display text-[19vw] font-extrabold leading-[0.86] tracking-tighter sm:text-[15vw] lg:text-[11.5rem]">
            {profile.lastName}
          </span>
        </motion.div>

        {/* Foreground Cutout Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: 'easeOut' }}
          className="relative z-10 mt-8 flex w-full max-w-[340px] justify-center sm:max-w-[390px] lg:max-w-[430px]"
        >
          <img
            src={profile.portraitSrc}
            alt={`${profile.fullName} — IT Systems and Full-Stack Developer`}
            className="h-auto w-full object-contain drop-shadow-[0_24px_48px_rgba(0,0,0,0.85)]"
          />
          {/* Bottom gradient blend */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0A0C10]/90 via-[#0A0C10]/50 to-transparent"
            aria-hidden="true"
          />
        </motion.div>
      </div>

      {/* Bottom Positioning Strip */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.25 }}
        className="relative z-20 border-t border-hairline/80 bg-[#0A0C10]/75 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-7 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              {profile.headline}
            </p>
            <h1 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F3F4F6] sm:text-3xl">
              {profile.fullName}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
              {profile.tagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-full bg-[#F3F4F6] px-5 py-2.5 text-sm font-semibold text-[#0A0C10] transition-transform hover:-translate-y-0.5 hover:bg-accent"
            >
              <span>Explore Work</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface px-5 py-2.5 text-sm font-medium text-[#F3F4F6] transition-colors hover:border-accent/60 hover:text-accent"
            >
              <Mail className="h-4 w-4" />
              <span>Get in Touch</span>
            </a>

            <div className="ml-1 flex items-center gap-2">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="rounded-full border border-hairline bg-surface p-2.5 text-[#9CA3AF] transition-colors hover:border-accent/60 hover:text-[#F3F4F6]"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="rounded-full border border-hairline bg-surface p-2.5 text-[#9CA3AF] transition-colors hover:border-accent/60 hover:text-[#F3F4F6]"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
