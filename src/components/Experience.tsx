import { ArrowUpRight, Trophy, MapPin, Calendar, Briefcase } from 'lucide-react';
import { motion } from 'motion/react';
import { ALL_EXPERIENCES } from '../data';
import { Tilt3DCard } from './Motion3D';

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-24" aria-labelledby="experience-heading">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 border-b border-[var(--border-subtle)] pb-4">
        <h2 id="experience-heading" className="section-pill w-fit">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-pulse" />
          <span>Experience &amp; Hackathons</span>
        </h2>
        <span className="text-[11px] font-mono text-[var(--text-muted)] uppercase self-start sm:self-auto px-3 py-1 rounded-full bg-[var(--bg-subtle)] border border-[var(--border-subtle)]">
          {ALL_EXPERIENCES.length} Milestones
        </span>
      </div>

      {/* Vertical Timeline */}
      <ol className="relative pl-6 sm:pl-8 space-y-6">
        <div
          aria-hidden="true"
          className="absolute left-[7px] top-3 bottom-3 w-0.5 rounded-full opacity-40"
          style={{ background: 'linear-gradient(to bottom, var(--accent), var(--accent-2), transparent)' }}
        />

        {ALL_EXPERIENCES.map((job, idx) => {
          const isFeatured = Boolean(job.featured);

          return (
            <motion.li
              key={job.id}
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: idx * 0.1, duration: 0.45 }}
              className="relative"
            >
              {/* Animated Timeline Node */}
              <motion.span
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 + 0.15, type: 'spring', stiffness: 300 }}
                className={`absolute -left-6 sm:-left-8 top-7 rounded-full ring-4 ring-[var(--bg-page)] shadow-sm z-10 ${
                  isFeatured
                    ? 'w-5 h-5 -ml-0.5 accent-gradient-bg shadow-[0_0_14px_var(--accent-glow)]'
                    : 'w-4 h-4 accent-gradient-bg'
                }`}
                aria-hidden="true"
              />

              <Tilt3DCard maxTilt={5} scaleOnHover={1.008} glareColor="var(--spotlight-color)" className="rounded-2xl">
                <article
                  className={`surface-card group rounded-2xl p-6 sm:grid sm:grid-cols-8 sm:gap-6 preserve-3d relative overflow-hidden ${
                    isFeatured ? 'border-[var(--accent-border)]' : ''
                  }`}
                >
                  {isFeatured && (
                    <div
                      aria-hidden="true"
                      className="absolute -top-20 -right-20 w-52 h-52 rounded-full blur-3xl pointer-events-none opacity-35"
                      style={{ background: 'var(--accent-glow)' }}
                    />
                  )}

                  {/* Left Column: Date / Duration / Location / Type */}
                  <header className="mb-3 sm:mb-0 mt-0.5 sm:col-span-2 space-y-2 depth-z-10">
                    <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wide text-[var(--text-primary)]">
                      <Calendar className="w-3.5 h-3.5 text-[var(--accent-text)] shrink-0" />
                      <time>{job.period}</time>
                    </div>

                    {job.type && (
                      <div className="flex items-center gap-1.5 text-[11px] font-mono text-[var(--text-muted)]">
                        <Briefcase className="w-3 h-3 shrink-0" />
                        <span>{job.type}</span>
                      </div>
                    )}

                    {job.location && (
                      <div className="flex items-center gap-1.5 text-[11px] font-mono text-[var(--text-muted)]">
                        <MapPin className="w-3 h-3 text-rose-500 shrink-0" />
                        <span>{job.location}</span>
                      </div>
                    )}
                  </header>

                  {/* Right Column: Role, Organization, Highlights, Tags */}
                  <div className="sm:col-span-6 space-y-3 depth-z-10 relative">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display font-bold leading-snug text-[var(--text-primary)] text-base sm:text-lg">
                        {job.companyUrl ? (
                          <a
                            className="inline-flex items-baseline hover:text-[var(--accent-text)] group/link"
                            href={job.companyUrl}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`${job.role} at ${job.company}`}
                          >
                            <span>
                              {job.role} ·{' '}
                              <span className="font-sans font-medium text-[var(--text-secondary)]">{job.company}</span>
                              <ArrowUpRight className="inline-block w-4 h-4 ml-1 shrink-0 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
                            </span>
                          </a>
                        ) : (
                          <span>
                            {job.role} ·{' '}
                            <span className="font-sans font-medium text-[var(--text-secondary)]">{job.company}</span>
                          </span>
                        )}
                      </h3>

                      {job.badge && (
                        <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-full accent-gradient-bg text-white shadow-sm shrink-0">
                          <Trophy className="w-3 h-3" />
                          <span>{job.badge}</span>
                        </span>
                      )}
                    </div>

                    <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{job.description}</p>

                    {job.highlights && job.highlights.length > 0 && (
                      <ul className="space-y-1.5 pl-4 border-l-2 border-[var(--accent-border)] py-0.5 text-xs sm:text-[13px] text-[var(--text-secondary)] leading-relaxed">
                        {job.highlights.map((item, i) => (
                          <li key={i} className="relative">
                            <span
                              aria-hidden="true"
                              className="absolute -left-[21px] top-2 h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                            />
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}

                    {job.technologies.length > 0 && (
                      <ul className="pt-1 flex flex-wrap gap-1.5" aria-label="Skills and technologies">
                        {job.technologies.map((tech) => (
                          <li key={tech}>
                            <span className="tag-chip">{tech}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </article>
              </Tilt3DCard>
            </motion.li>
          );
        })}
      </ol>

      <div className="mt-8">
        <a
          className="inline-flex items-center font-bold text-sm text-[var(--text-primary)] hover:text-[var(--accent-text)] group transition-colors"
          aria-label="Explore selected projects"
          href="#projects"
        >
          <span className="border-b border-[var(--accent-border)] pb-0.5">Explore selected projects below</span>
          <ArrowUpRight className="ml-1.5 w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>
    </section>
  );
}
