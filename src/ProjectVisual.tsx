import type { Project } from './data/projects';
import { getProjectAsset } from './data/projectAssets';

const line = { stroke: 'var(--art-ink)', fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };

function CustomProjectArt({ project }: { project: Project }) {
  const common = { className: `project-art custom-art custom-art-${project.slug}`, viewBox: '0 0 640 320', preserveAspectRatio: 'xMidYMid slice', 'aria-hidden': true, focusable: false } as const;
  const paper = <path d="M175 60h290l28 27v173H175z" fill="var(--art-paper)" stroke="var(--art-ink)" strokeWidth="3" strokeLinejoin="round" />;
  const label = <text x="32" y="292" fill="var(--art-ink)" className="art-label">{String(project.sort).padStart(2, '0')} / {project.title.toUpperCase()}</text>;

  if (project.slug === 'kosha') return <svg {...common}>
    <g className="project-art-mark" transform="rotate(-7 320 160)">
      <path d="M190 65h220l28 27v145H190z" fill="var(--art-shade)" stroke="var(--art-ink)" strokeWidth="3" />
      <path d="M165 76h220l28 27v145H165z" fill="var(--art-paper)" stroke="var(--art-ink)" strokeWidth="3" />
      <path d="M140 90h220l28 27v145H140z" fill="var(--art-paper)" stroke="var(--art-ink)" strokeWidth="3" />
      <circle cx="250" cy="158" r="34" fill="none" stroke="var(--art-accent)" strokeWidth="6" />
      <path d="M250 124v-20c0-24 39-24 39 0v20m-54 0h68v57h-68z" {...line} stroke="var(--art-accent)" strokeWidth="5" />
      <path d="M176 210h116m-116 16h78" {...line} strokeWidth="3" opacity=".55" />
    </g>{label}</svg>;

  if (project.slug === 'centrum-os') return <svg {...common}>
    <g className="project-art-mark">
      <rect x="107" y="62" width="426" height="205" rx="8" fill="#1d211f" stroke="var(--art-paper)" strokeWidth="3" />
      <path d="M107 103h426" stroke="var(--art-paper)" strokeWidth="2" opacity=".35" />
      <circle cx="131" cy="83" r="5" fill="var(--art-accent)" /><circle cx="149" cy="83" r="5" fill="var(--art-paper)" opacity=".65" />
      <path d="M146 141h176m-176 34h250m-250 34h128" stroke="var(--art-accent)" strokeWidth="5" strokeLinecap="round" />
      <path d="M412 154v76m-27-38h54" stroke="var(--art-paper)" strokeWidth="3" opacity=".55" />
      <rect x="335" y="139" width="10" height="10" fill="var(--art-accent)" className="art-caret" />
    </g>{label}</svg>;

  if (project.slug === 'draftsync') return <svg {...common}>
    <g className="project-art-mark">
      <path d="M124 233h402M145 233V103m336 130V103" {...line} strokeWidth="5" />
      <path d="M143 103h340v15H143z" fill="var(--art-paper)" stroke="var(--art-ink)" strokeWidth="3" />
      <path d="M166 202V126h61v76z" fill="var(--art-accent)" stroke="var(--art-ink)" strokeWidth="3" />
      <path d="M239 202V143h58v59z" fill="var(--art-paper)" stroke="var(--art-ink)" strokeWidth="3" />
      <path d="M308 202V126h66v76z" fill="#d9b98d" stroke="var(--art-ink)" strokeWidth="3" />
      <path d="M385 202V144h55v58z" fill="var(--art-paper)" stroke="var(--art-ink)" strokeWidth="3" />
      <path d="M457 202V118h43v84z" fill="var(--art-accent)" stroke="var(--art-ink)" strokeWidth="3" />
      <path d="M181 150h31m-31 12h31m45-2h26m45-13h37m42 19h27m-1-77h23" {...line} strokeWidth="2" opacity=".62" />
    </g>{label}</svg>;

  if (project.slug === 'writers-assistant') return <svg {...common}>
    <g className="project-art-mark">
      <path d="M132 80h145v174H132z" fill="var(--art-paper)" stroke="var(--art-ink)" strokeWidth="3" transform="rotate(-6 204 167)" />
      <path d="M274 65h145v174H274z" fill="#e7d4b6" stroke="var(--art-ink)" strokeWidth="3" transform="rotate(5 347 152)" />
      <path d="M163 126h83m-83 20h65m-65 20h76" {...line} strokeWidth="4" opacity=".62" />
      <path d="M304 117h85m-85 20h67m-67 20h75" {...line} strokeWidth="4" opacity=".62" />
      <path d="m361 92 34 34-72 72-39 9 8-39z" fill="var(--art-accent)" stroke="var(--art-ink)" strokeWidth="3" />
      <path d="M251 243h138" stroke="var(--art-accent)" strokeWidth="4" />
    </g>{label}</svg>;

  if (project.slug === 'tailored-poems') return <svg {...common}>
    <g className="project-art-mark" transform="rotate(-4 320 160)">
      {paper}
      <path d="M216 116h170m-170 24h132m-132 24h155m-155 24h105" {...line} strokeWidth="3" opacity=".58" />
      <path d="M210 222c33-24 50 17 78-5s43 15 74-5 45 9 75-6" fill="none" stroke="var(--art-accent)" strokeWidth="5" strokeLinecap="round" />
      <path d="M408 95v102m-8 0h16" {...line} strokeWidth="3" />
      <circle cx="448" cy="92" r="18" fill="var(--art-accent)" opacity=".82" />
    </g>{label}</svg>;

  if (project.slug === 'klar') return <svg {...common}>
    <g className="project-art-mark">
      <path d="M137 83h210v119H137z" fill="var(--art-paper)" stroke="var(--art-ink)" strokeWidth="3" />
      <path d="m173 202-16 29 48-29" fill="var(--art-paper)" stroke="var(--art-ink)" strokeWidth="3" />
      <path d="M205 124h132m-132 24h92" {...line} strokeWidth="4" opacity=".62" />
      <path d="M301 137h190v104H301z" fill="#e7c8a2" stroke="var(--art-ink)" strokeWidth="3" />
      <path d="m416 241 20 24 16-24" fill="#e7c8a2" stroke="var(--art-ink)" strokeWidth="3" />
      <path d="M335 174h112m-112 23h80" {...line} strokeWidth="4" />
      <path d="M385 102h93" stroke="var(--art-accent)" strokeWidth="5" /><path d="m441 88 15 14-15 14" fill="none" stroke="var(--art-accent)" strokeWidth="4" />
    </g>{label}</svg>;

  return <svg {...common}>{paper}<path d="M216 132h180m-180 25h140m-140 25h160" {...line} strokeWidth="3" opacity=".58" />{label}</svg>;
}

export function ProjectVisual({ project, large = false }: { project: Project; large?: boolean }) {
  const asset = getProjectAsset(project.slug);
  const frameClass = `visual-art-frame visual-source-${asset.kind} ${large ? 'visual-art-frame-large' : ''}`;
  if (!asset.hero) return <div className={frameClass}><CustomProjectArt project={project} /><span className="visual-source-stamp">{asset.sourceLabel}</span></div>;
  return <div className={frameClass}>
    <img className={`project-media project-media-${asset.fit ?? 'cover'}`} src={asset.hero} alt="" aria-hidden="true" />
    {asset.support && <img className="project-media-support" src={asset.support} alt="" aria-hidden="true" />}
    <span className="visual-source-stamp">{asset.sourceLabel}</span>
  </div>;
}
