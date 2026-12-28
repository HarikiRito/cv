import { describe, expect, it } from 'vitest';
import { jobs } from './career.js';
import { aiSkills, needs } from './profile.js';
import { findProject, milestoneId, projects } from './projects.js';

describe('projects', () => {
	it('gives every project a unique, URL-safe slug and at least one milestone', () => {
		const slugs = projects.map((project) => project.slug);
		expect(new Set(slugs).size).toBe(slugs.length);
		for (const project of projects) {
			expect(project.slug).toMatch(/^[a-z0-9-]+$/);
			expect(project.milestones.length).toBeGreaterThan(0);
		}
	});

	it('resolves every project a job links to', () => {
		for (const { project } of jobs) {
			if (project) expect(findProject(project)?.slug).toBe(project);
		}
		expect(findProject('missing')).toBeUndefined();
	});

	it('resolves every project and milestone the home page links to', () => {
		const targets = [
			...needs.flatMap(({ answer }) => (answer ? [answer.link.href] : [])),
			...aiSkills.flatMap(({ proof }) => proof.map(({ href }) => href))
		].filter((href) => href.startsWith('/'));
		expect(targets.length).toBeGreaterThan(0);
		for (const target of targets) {
			const [path = '', hash] = target.split('#');
			const project = findProject(path.replace('/projects/', ''));
			expect(project).toBeDefined();
			if (hash) expect(project?.milestones.map(({ title }) => milestoneId(title))).toContain(hash);
		}
	});
});
