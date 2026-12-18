import { useState } from 'react';
import { motion } from 'framer-motion';
import { skillCategories, skills } from '../data/portfolioData';

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredSkills =
    activeCategory === 'all'
      ? skills
      : skills.filter((skill) => skill.category === activeCategory);

  return (
    <section id="stack" className="border-b border-hairline py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              03 // Technical Arsenal
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F3F4F6] sm:text-4xl">
              Systems, cloud & full-stack toolkit.
            </h2>
          </div>

          {/* Filter Tabs */}
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter skills by category"
          >
            {skillCategories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`rounded-full px-4 py-1.5 font-mono text-xs transition-all ${
                    isActive
                      ? 'bg-accent font-semibold text-[#0A0C10]'
                      : 'border border-hairline bg-surface text-[#9CA3AF] hover:border-accent/40 hover:text-[#F3F4F6]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {filteredSkills.map((skill) => (
            <motion.div
              layout
              key={skill.name}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              className="flex items-center justify-between rounded-xl border border-hairline bg-surface/75 px-4 py-3.5 backdrop-blur-md transition-colors hover:border-accent/50 hover:bg-surfaceHover/85"
            >
              <span className="text-sm font-medium text-[#F3F4F6]">{skill.name}</span>
              <span className="rounded bg-[#0A0C10] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-accent">
                {skill.level}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
