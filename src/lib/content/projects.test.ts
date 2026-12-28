import { describe, expect, it } from 'vitest';
import { jobs } from './career.js';
import { findProject, projects } from './projects.js';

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
});
