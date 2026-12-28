import type { JobId } from '#lib/content/career.js';
import { clamp } from './motion.js';

interface TrailPoint {
	x: number;
	y: number;
	job?: JobId;
}

/** The ridge line, in the coordinates of the mountain drawing (1200 x 860). */
export const trail: TrailPoint[] = [
	{ x: 60, y: 664 },
	{ x: 180, y: 590, job: 'vnp' },
	{ x: 330, y: 610, job: 'futa' },
	{ x: 520, y: 480, job: 'ntq' },
	{ x: 660, y: 500 },
	{ x: 700, y: 460, job: 'gts' },
	{ x: 860, y: 300, job: 'vitex' },
	{ x: 960, y: 330 },
	{ x: 1080, y: 150, job: 'epicshot' }
];

let travelled = 0;
const distances = trail.map((point, index) => {
	const previous = trail[index - 1];
	if (previous) travelled += Math.hypot(point.x - previous.x, point.y - previous.y);
	return travelled;
});

export const trailLength = distances.at(-1) ?? 0;

export const trailPath = `M${trail.map(({ x, y }) => `${x} ${y}`).join('L')}`;

/** Camps with how far along the trail they are, from 0 to 1. */
export const camps = trail.flatMap(({ x, y, job }, index) =>
	job ? [{ x, y, job, at: (distances[index] ?? 0) / trailLength }] : []
);

export function pointOnTrail(progress: number) {
	const distance = clamp(progress) * trailLength;
	const next = Math.max(
		1,
		distances.findIndex((d) => d >= distance)
	);
	const from = trail[next - 1];
	const to = trail[next];
	if (!from || !to) throw new Error('The trail needs at least two points');
	const start = distances[next - 1] ?? 0;
	const share = (distance - start) / ((distances[next] ?? 0) - start);
	return { x: from.x + (to.x - from.x) * share, y: from.y + (to.y - from.y) * share };
}

/** The last camp reached at this progress, or undefined at the start of the trail. */
export const campAt = (progress: number) => camps.findLast(({ at }) => progress >= at - 0.004);
