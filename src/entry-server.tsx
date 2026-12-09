import { renderToString } from 'react-dom/server';
import { Site } from './App';
import { getPageMeta, routeExists } from './seo';
import { getProject } from './data/projects';

export function renderPage(path: string) {
  return {
    html: renderToString(<Site path={path} />),
    meta: getPageMeta(path),
    project: path.startsWith('/projects/') ? getProject(path.split('/')[2]) : undefined,
    exists: routeExists(path),
  };
}
