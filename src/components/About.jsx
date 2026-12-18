import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { profile } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="border-b border-hairline py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              01 // Profile & Philosophy
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F3F4F6] sm:text-4xl">
              Where reliable IT systems meet modern web craft.
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#9CA3AF]">
              {profile.aboutParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {profile.strengths.map((item) => (
                <div
                  key={item}
                  className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface/75 px-3.5 py-1.5 text-xs font-medium text-[#D1D5DB] backdrop-blur-md"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-accent" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right 4-Tile Snapshot Bento */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5"
          >
            {profile.snapshotStats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-hairline bg-surface/75 p-5 backdrop-blur-md transition-colors hover:border-accent/40 hover:bg-surfaceHover/85"
              >
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#9CA3AF]">
                  {stat.label}
                </p>
                <p className="mt-2 font-display text-xl font-bold text-[#F3F4F6]">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-[#9CA3AF]">{stat.sub}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
