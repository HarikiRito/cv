/** A circle on the page: where the dot is, or should go. */
export interface Spot {
	x: number;
	y: number;
	r: number;
}

export const clamp = (value: number, min = 0, max = 1) => Math.max(min, Math.min(max, value));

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

/**
 * Reports how far the element has travelled through the window: 0 as it comes in at the bottom,
 * 1 once its middle reaches the upper part.
 */
export const scrub = (onprogress: (progress: number) => void) => (element: Element) => {
	const update = () => {
		const box = element.getBoundingClientRect();
		const middle = (box.top + box.height / 2) / innerHeight;
		onprogress(clamp((0.8 - middle) / 0.4));
	};
	update();
	addEventListener('scroll', update, { passive: true });
	addEventListener('resize', update);
	return () => {
		removeEventListener('scroll', update);
		removeEventListener('resize', update);
	};
};

/** Runs `callback` every time the element comes back on screen after having been fully away. */
export const whenEntering = (callback: () => void) => (element: Element) => {
	let away = true;
	const observer = new IntersectionObserver(
		(entries) => {
			for (const { intersectionRatio, isIntersecting } of entries) {
				if (!isIntersecting) away = true;
				else if (away && intersectionRatio >= 0.4) {
					away = false;
					callback();
				}
			}
		},
		{ threshold: [0, 0.4] }
	);
	observer.observe(element);
	return () => observer.disconnect();
};
