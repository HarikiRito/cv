import { clamp } from './motion.js';

/** One "screen" of the journey, in px. Height only changes with width, so phone toolbars cause no jumps. */
export const screen = $state({ width: 1200, height: 800 });

export function measureScreen() {
	if (innerWidth === screen.width && document.documentElement.style.getPropertyValue('--screen'))
		return;
	screen.width = innerWidth;
	screen.height = clamp(innerHeight, 640, 1100);
	document.documentElement.style.setProperty('--screen', `${screen.height}px`);
}
