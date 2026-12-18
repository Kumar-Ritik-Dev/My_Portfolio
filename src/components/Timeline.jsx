import { motion } from 'framer-motion';
import { timeline } from '../data/portfolioData';

export default function Timeline() {
  return (
    <section id="journey" className="border-b border-hairline py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            04 // Experience & Education
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F3F4F6] sm:text-4xl">
            Academic foundation & industry journey.
          </h2>
        </div>

        <div className="relative mt-12 border-l border-hairline pl-6 sm:pl-8">
          <div className="space-y-8">
            {timeline.map((item, idx) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className={`relative rounded-2xl border border-hairline bg-surface/75 backdrop-blur-md transition-colors hover:border-accent/40 ${
                  item.compact ? 'p-5' : 'p-6 sm:p-7'
                }`}
              >
                {/* Timeline node dot */}
                <span
                  className={`absolute -left-[31px] top-7 h-3 w-3 rounded-full border-2 border-[#0A0C10] sm:-left-[39px] ${
                    idx === 0 ? 'bg-accent shadow-[0_0_10px_rgba(56,189,248,0.85)]' : 'bg-[#4B5563]'
                  }`}
                  aria-hidden="true"
                />

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs uppercase tracking-wider text-accent">
                    {item.period}
                  </span>
                  <span className="rounded-full border border-hairline bg-[#0A0C10] px-3 py-0.5 font-mono text-[11px] text-[#D1D5DB]">
                    {item.badge}
                  </span>
                </div>

                <h3 className="mt-2 font-display text-xl font-bold text-[#F3F4F6]">
                  {item.title}
                </h3>
                <p className="mt-0.5 text-sm font-medium text-[#D1D5DB]">{item.organization}</p>
                <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF]">{item.description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
