import { getCollection, getEntry } from 'astro:content';

/** Published projects, in display order. */
export const getProjects = async () =>
  (await getCollection('projects', (p) => !p.data.draft)).sort(
    (a, b) => (a.data.order ?? 99) - (b.data.order ?? 99) || b.data.year - a.data.year,
  );

/** The All projects page joins the menu once there are this many projects. */
export const PROJECTS_PAGE_MIN = 3;

export async function getPage<C extends 'home' | 'contact' | 'about'>(collection: C) {
  const entry = await getEntry(collection, collection);
  if (!entry) throw new Error(`Missing src/content/pages/${collection}`);
  return entry;
}
