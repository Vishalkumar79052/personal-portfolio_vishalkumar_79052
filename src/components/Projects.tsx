import { useState } from 'react';
import {
  Database,
  Box,
  Map,
  MessageSquare,
  Globe,
  ShoppingBag,
  CheckSquare,
  Layout,
  Sparkles,
  ExternalLink,
  Github,
  CheckCircle2,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ALL_PROJECTS } from '../data';
import { Tilt3DCard } from './Motion3D';

function ProjectConceptPreview({
  type,
  title,
  isHovered,
}: {
  type: string;
  title: string;
  isHovered: boolean;
}) {
  const Icon =
    type === 'database'
      ? Database
      : type === 'box'
      ? Box
      : type === 'map'
      ? Map
      : type === 'message-square'
      ? MessageSquare
      : type === 'shopping-bag'
      ? ShoppingBag
      : type === 'check-square'
      ? CheckSquare
      : type === 'layout'
      ? Layout
      : Globe;

  return (
    <div
      className="relative flex flex-col w-full h-36 rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-subtle)] depth-z-10"
      aria-label={`${title} concept placeholder visual`}
    >
      {/* Window Chrome */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-rose-400/80" />
          <span className="w-2 h-2 rounded-full bg-amber-400/80" />
          <span className="w-2 h-2 rounded-full bg-emerald-400/80" />
        </div>
        <span className="text-[9px] font-mono uppercase tracking-wider text-[var(--text-muted)] px-2 py-0.5 rounded bg-[var(--bg-subtle)] border border-[var(--border-subtle)]">
          Preview Graphic
        </span>
      </div>

      {/* Stylized Placeholder Body (not a screenshot) */}
      <div className="relative flex-1 flex items-center justify-center overflow-hidden px-4">
        <div
          className={`absolute inset-0 transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-50'}`}
          style={{
            background: 'radial-gradient(circle at 50% 50%, var(--accent-soft), transparent 72%)',
          }}
        />
        <div className="relative flex items-center gap-4 w-full max-w-[230px]">
          <motion.div
            animate={isHovered ? { scale: 1.1, rotateY: 16 } : { scale: 1, rotateY: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 18 }}
            className={`p-3.5 rounded-2xl border bg-[var(--bg-surface)] transition-colors duration-300 shrink-0 ${
              isHovered
                ? 'text-[var(--accent)] border-[var(--accent-border)] shadow-md'
                : 'text-[var(--accent-text)] border-[var(--border-subtle)]'
            }`}
          >
            <Icon className="w-7 h-7 stroke-[1.75]" />
          </motion.div>

          <div className="flex-1 space-y-2 opacity-75">
            <div className="h-2 w-4/5 rounded-full bg-[var(--accent-soft)] border border-[var(--accent-border)]" />
            <div className="h-1.5 w-full rounded-full bg-[var(--border-subtle)]" />
            <div className="h-1.5 w-2/3 rounded-full bg-[var(--border-subtle)]" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [filter, setFilter] = useState<string>('All');

  const categories = ['All', ...Array.from(new Set(ALL_PROJECTS.map((p) => p.projectType)))];

  const filteredProjects = ALL_PROJECTS.filter((project) => {
    if (filter === 'All') return true;
    return project.projectType === filter;
  });

  return (
    <section id="projects" className="scroll-mt-24" aria-labelledby="projects-heading">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 border-b border-[var(--border-subtle)] pb-4">
        <h2 id="projects-heading" className="section-pill w-fit">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-pulse" />
          <span>Projects</span>
        </h2>
        <span className="text-[11px] font-mono text-[var(--text-muted)] uppercase self-start sm:self-auto px-3 py-1 rounded-full bg-[var(--bg-subtle)] border border-[var(--border-subtle)]">
          {filteredProjects.length} {filteredProjects.length === 1 ? 'Project' : 'Projects'}
        </span>
      </div>

      {/* Category Filter Tabs */}
      <div className="mb-7 flex flex-wrap gap-2 text-xs">
        {categories.map((cat) => {
          const isActive = filter === cat;
          return (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`relative rounded-full px-3.5 py-1.5 font-mono font-semibold border transition-colors duration-200 cursor-pointer ${
                isActive
                  ? 'border-transparent text-white'
                  : 'bg-[var(--bg-subtle)] border-[var(--border-subtle)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="activeProjectFilter"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-full accent-gradient-bg shadow-sm"
                />
              )}
              <span className="relative z-10">{cat === 'All' ? 'View All' : cat}</span>
            </button>
          );
        })}
      </div>

      {/* Consistent 2-Column Project Cards Grid */}
      <motion.ul layout className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, idx) => {
            const isHovered = hoveredId === project.id;
            const primaryUrl = project.liveUrl || project.githubUrl || project.link;

            return (
              <motion.li
                layout
                key={project.id}
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                onMouseEnter={() => setHoveredId(project.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="h-full"
              >
                <Tilt3DCard
                  maxTilt={5}
                  scaleOnHover={1.01}
                  glareColor="var(--spotlight-color)"
                  className="rounded-2xl h-full"
                >
                  <article className="surface-card group relative flex flex-col justify-between h-full p-5 sm:p-6 rounded-2xl preserve-3d space-y-4">
                    <div className="space-y-4 depth-z-10">
                      {/* Conceptual Placeholder Visual */}
                      <ProjectConceptPreview type={project.iconName} title={project.title} isHovered={isHovered} />

                      {/* Category & Featured Badge */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--accent-text)] font-mono">
                          {project.projectType}
                        </span>
                        {project.featured && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold uppercase px-2.5 py-0.5 rounded-full accent-gradient-bg text-white shadow-sm">
                            <Sparkles className="w-2.5 h-2.5" />
                            Featured
                          </span>
                        )}
                      </div>

                      {/* Title & Description */}
                      <div className="space-y-2">
                        <h3 className="font-display font-bold leading-snug text-[var(--text-primary)] text-lg sm:text-xl">
                          {primaryUrl ? (
                            <a
                              href={primaryUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="hover:text-[var(--accent-text)] transition-colors"
                            >
                              {project.title}
                            </a>
                          ) : (
                            project.title
                          )}
                        </h3>
                        <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{project.description}</p>
                      </div>

                      {/* Key Features */}
                      {project.features && project.features.length > 0 && (
                        <ul className="space-y-1.5 text-xs text-[var(--text-secondary)]">
                          {project.features.map((feat) => (
                            <li key={feat} className="flex items-start gap-2">
                              <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent)] shrink-0 mt-0.5" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {/* Technology Stack Badges */}
                      <ul className="flex flex-wrap gap-1.5 pt-1" aria-label="Technologies used">
                        {project.technologies.map((tech) => (
                          <li key={tech}>
                            <span className="tag-chip">{tech}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Action Buttons Footer */}
                    {(project.githubUrl || project.liveUrl) && (
                      <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-2.5 mt-auto depth-z-10">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex flex-1 sm:flex-initial items-center justify-center gap-1.5 px-4 py-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-subtle)] hover:bg-[var(--bg-surface-hover)] hover:border-[var(--accent-border)] text-[var(--text-primary)] text-xs font-mono font-semibold transition-all active:scale-95"
                          >
                            <Github className="w-3.5 h-3.5" />
                            <span>GitHub</span>
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex flex-1 sm:flex-initial items-center justify-center gap-1.5 px-4 py-2 rounded-xl accent-gradient-bg text-white text-xs font-mono font-bold shadow-sm hover:opacity-95 transition-all active:scale-95"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            <span>Live Demo</span>
                          </a>
                        )}
                      </div>
                    )}
                  </article>
                </Tilt3DCard>
              </motion.li>
            );
          })}
        </AnimatePresence>

        {filteredProjects.length === 0 && (
          <div className="md:col-span-2 surface-card text-center py-12 rounded-2xl text-[var(--text-muted)] flex flex-col items-center gap-3">
            <Sparkles className="w-8 h-8 text-[var(--accent)] opacity-60 animate-pulse" />
            <p className="text-sm">No matched projects under this filter classification.</p>
            <button
              onClick={() => setFilter('All')}
              className="text-xs text-[var(--accent-text)] hover:underline font-semibold cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}
      </motion.ul>
    </section>
  );
}
