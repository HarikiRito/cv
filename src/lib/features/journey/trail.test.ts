import { describe, expect, it } from 'vitest';
import { jobs } from '#lib/content/career.js';
import { campAt, camps, pointOnTrail } from './trail.js';

describe('trail', () => {
	it('has one camp per job, in career order', () => {
		expect(camps.map((camp) => camp.job)).toEqual(jobs.map((job) => job.id));
	});

	it('starts at the bottom, ends at the peak and stays on the line past both ends', () => {
		expect(pointOnTrail(0)).toEqual({ x: 60, y: 664 });
		expect(pointOnTrail(-1)).toEqual(pointOnTrail(0));
		expect(pointOnTrail(1).x).toBeCloseTo(1080);
		expect(pointOnTrail(2)).toEqual(pointOnTrail(1));
	});

	it('passes through every camp and reports it as reached', () => {
		for (const camp of camps) {
			expect(pointOnTrail(camp.at).x).toBeCloseTo(camp.x);
			expect(campAt(camp.at)?.job).toBe(camp.job);
		}
		expect(campAt(0)).toBeUndefined();
	});
});
