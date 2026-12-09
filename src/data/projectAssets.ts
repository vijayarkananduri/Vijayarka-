export type ProjectVisualKind = 'repo-screenshot' | 'live-capture' | 'custom-artwork' | 'research-visual';

export type ProjectAsset = {
  kind: ProjectVisualKind;
  hero?: string;
  support?: string;
  sourceLabel: string;
  sourceHref?: string;
  fit?: 'cover' | 'contain';
};

const basePath = import.meta.env.BASE_URL === '/' ? '' : import.meta.env.BASE_URL.replace(/\/$/, '');
const assetPath = (path: string) => `${basePath}${path}`;

const live = (slug: string, sourceHref: string): ProjectAsset => ({
  kind: 'live-capture',
  hero: assetPath(`/projects/${slug}/hero.png`),
  sourceLabel: 'LIVE CAPTURE',
  sourceHref,
  fit: 'cover',
});

const repo = (slug: string, sourceHref: string, fit: ProjectAsset['fit'] = 'contain'): ProjectAsset => ({
  kind: 'repo-screenshot',
  hero: assetPath(`/projects/${slug}/hero.jpg`),
  support: assetPath(`/projects/${slug}/support.jpg`),
  sourceLabel: 'FROM THE REPO',
  sourceHref,
  fit,
});

export const projectAssets: Record<string, ProjectAsset> = {
  kosha: { kind: 'custom-artwork', sourceLabel: 'ORIGINAL STUDY' },
  mawo: repo('mawo', 'https://github.com/vijayarkananduri/theMAWO'),
  metabasis: repo('metabasis', 'https://github.com/vijayarkananduri/metabasis'),
  'nslv-19': { kind: 'custom-artwork', sourceLabel: 'ORIGINAL STUDY' },
  khata: repo('khata', 'https://github.com/vijayarkananduri/khata'),
  almara: repo('almara', 'https://github.com/vijayarkananduri/Almara'),
  flexrun: live('flexrun', 'https://flexrun.vijayarkananduri.workers.dev/'),
  'centrum-os': { kind: 'custom-artwork', sourceLabel: 'ORIGINAL STUDY' },
  draftbook: live('draftbook', 'https://draftb00k.netlify.app/'),
  draftsync: { kind: 'custom-artwork', sourceLabel: 'ORIGINAL STUDY' },
  tenet: live('tenet', 'https://tenett.netlify.app/'),
  epochs: {
    ...live('epochs', 'https://epochs-agf.pages.dev/'),
    kind: 'research-visual',
    sourceLabel: 'LIVE RESEARCH CAPTURE',
  },
  examflow: live('examflow', 'https://vijayarkananduri.github.io/examflow/'),
  echo: live('echo', 'https://vijayarka.itch.io/echo'),
  designrx: live('designrx', 'https://thedesignrx.netlify.app/'),
  logbook: repo('logbook', 'https://github.com/vijayarkananduri/logbook'),
  'ek-indian-bacha': live('ek-indian-bacha', 'https://ekindianbacha.netlify.app/'),
  sylph: live('sylph', 'https://thesylph.netlify.app/'),
  'writers-assistant': { kind: 'custom-artwork', sourceLabel: 'ORIGINAL STUDY' },
  'tailored-poems': { kind: 'custom-artwork', sourceLabel: 'ORIGINAL STUDY' },
  klar: { kind: 'custom-artwork', sourceLabel: 'ORIGINAL STUDY' },
};

export const getProjectAsset = (slug: string) => projectAssets[slug] ?? { kind: 'custom-artwork', sourceLabel: 'ORIGINAL STUDY' };
