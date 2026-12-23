import { ArrowUpRight, FolderGit2, Linkedin, Github, Download } from 'lucide-react';
import { site } from '../config/site';
import { useI18n } from '../i18n';
import type { Post, Project } from '../data/types';
import type { Status } from '../hooks/useRemote';

interface Props {
repos: { projects: Project[]; status: Status };
posts: { posts: Post[]; status: Status };
}

export default function Hero(_props: Props) {
const { t } = useI18n();

return (
<section
id="home"
aria-labelledby="home-title"
className="relative isolate overflow-hidden pt-28 pb-12 sm:pt-36 sm:pb-16"
>
{/* Background */}
<div aria-hidden className="absolute inset-0 -z-10">
<div
className="absolute inset-0"
style={{
background:
'radial-gradient(65% 70% at 75% 15%, var(--glow-a), transparent 70%)',
}}
/>
<div className="forensic-grid absolute inset-0 opacity-50" />
<div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-bg" />
</div>

  <div className="page">
    <div className="max-w-4xl">
      {/* Label */}
      <div className="log-line mb-6 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[.17em] text-accent">
        <span className="h-2 w-2 rounded-full bg-accent" />
        {t.hero.badge}
      </div>

      {/* Main title */}
      <h1
        id="home-title"
        className="log-line max-w-4xl text-[clamp(2.8rem,7vw,5.5rem)] font-semibold leading-[1.02] tracking-[-.055em]"
        style={{ animationDelay: '80ms' }}
      >
        {site.role}
        <span className="text-accent">.</span>
      </h1>

      {/* Description */}
      <p
        className="log-line mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg"
        style={{ animationDelay: '160ms' }}
      >
        {t.hero.intro}
      </p>

      {/* Actions */}
      <div
        className="log-line mt-8 flex flex-wrap items-center gap-3"
        style={{ animationDelay: '240ms' }}
      >
        <a href="#projects" className="btn-primary">
          <FolderGit2 className="h-4 w-4" aria-hidden />
          {t.hero.ctaProjects}
          <ArrowUpRight className="h-4 w-4" aria-hidden />
        </a>

        <a href="#contact" className="btn-ghost">
          {t.hero.ctaContact}
        </a>
      </div>

      {/* Social and CV */}
      <div
        className="log-line mt-7 flex flex-wrap items-center gap-5"
        style={{ animationDelay: '320ms' }}
      >
        <a
          href={site.links.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="text-muted transition-colors hover:text-accent"
        >
          <Linkedin className="h-5 w-5" />
        </a>

        <a
          href={site.links.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="text-muted transition-colors hover:text-accent"
        >
          <Github className="h-5 w-5" />
        </a>

        {site.cv.file && (
          <a
            href={site.cv.file}
            download
            className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
          >
            <Download className="h-4 w-4" />
            {t.hero.ctaCv}
          </a>
        )}
      </div>
    </div>

    {/* Professional areas */}
    <div
      className="mt-14 grid grid-cols-1 gap-4 border-t border-line pt-5 sm:grid-cols-3"
    >
      {[
        'DIGITAL FORENSICS',
        'INVESTIGATION',
        'RESEARCH & DEVELOPMENT',
      ].map((item) => (
        <div
          key={item}
          className="flex items-center gap-3 font-mono text-[.68rem] tracking-[.12em] text-muted"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          {item}
        </div>
      ))}
    </div>
  </div>
</section>
);
}
