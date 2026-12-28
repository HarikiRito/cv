import { error } from '@sveltejs/kit';
import { findProject, projects } from '#lib/content/projects.js';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => projects.map(({ slug }) => ({ slug }));

export const load: PageLoad = ({ params }) => {
	const project = findProject(params.slug);
	if (!project) error(404, 'There is no project here');
	return { project };
};
