/** A circle on the page: where the dot is, or should go. */
export interface Spot {
	x: number;
	y: number;
	r: number;
}

export const clamp = (value: number, min = 0, max = 1) => Math.max(min, Math.min(max, value));

export const prefersStill = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Calls `frame` with progress 0 to 1 until `ms` has passed. Rejects when the signal aborts. */
export function animate(ms: number, signal: AbortSignal, frame: (progress: number) => void) {
	return new Promise<void>((resolve, reject) => {
		const startedAt = performance.now();
		const step = () => {
			if (signal.aborted) {
				reject(new DOMException('Animation stopped', 'AbortError'));
				return;
			}
			const progress = clamp((performance.now() - startedAt) / ms);
			frame(progress);
			if (progress < 1) requestAnimationFrame(step);
			else resolve();
		};
		step();
	});
}

/** Runs `callback` once, the first time the element is mostly on screen. */
export const whenVisible =
	(callback: () => void, threshold = 0.45) =>
	(element: Element) => {
		const observer = new IntersectionObserver(
			(entries) => {
				if (!entries.some((entry) => entry.isIntersecting)) return;
				callback();
				observer.disconnect();
			},
			{ threshold }
		);
		observer.observe(element);
		return () => observer.disconnect();
	};
