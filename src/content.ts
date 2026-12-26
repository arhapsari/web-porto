import { getCollection, getEntry } from 'astro:content';
import type { Lang } from './i18n';

/** Published projects in one language, in display order. */
export const getProjects = async (lang: Lang) =>
  (await getCollection('projects', (p) => p.id.startsWith(`${lang}/`) && !p.data.draft)).sort(
    (a, b) => (a.data.order ?? 99) - (b.data.order ?? 99) || b.data.year - a.data.year,
  );

export const slugOf = (id: string) => id.split('/')[1];

/** The All projects page joins the menu once there are this many projects. */
export const PROJECTS_PAGE_MIN = 3;

export async function getPage<C extends 'home' | 'contact' | 'about'>(collection: C, lang: Lang) {
  const entry = await getEntry(collection, `${lang}/${collection}`);
  if (!entry) throw new Error(`Missing src/content/pages/${lang}/${collection}`);
  return entry;
}
