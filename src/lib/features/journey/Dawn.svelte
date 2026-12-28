<script lang="ts">
	import Backdrop from './Backdrop.svelte';

	/** How far the morning has come: 0 is before sunrise, 1 is full daylight. */
	const { light }: { light: number } = $props();
</script>

<div class="dawn" style:--light={light} aria-hidden="true">
	<div class="sky"><Backdrop name="night" /></div>
	<div class="sky first"><Backdrop name="dawn" /></div>
	<div class="sky full"><Backdrop name="day" /></div>
	<i class="mist"></i>
	<i class="shade"></i>
</div>

<style>
	@property --light {
		syntax: '<number>';
		inherits: true;
		initial-value: 1;
	}
	.dawn {
		position: absolute;
		inset: 0;
		overflow: hidden;
		background: linear-gradient(#0a1430, #1c2c5c 45%, #51538c 72%);
		transition: --light 1.6s cubic-bezier(0.4, 0, 0.3, 1);
	}
	.sky {
		position: absolute;
		inset: 0;
	}
	/* Dawn shows first. Full daylight then covers it. */
	.first {
		opacity: calc(var(--light) * 1.7);
	}
	.full {
		opacity: calc((var(--light) - 0.6) * 2.5);
	}
	.mist {
		position: absolute;
		inset: 82% 0 0;
		background: linear-gradient(#a3d6fb00, #a3d6fb);
		opacity: var(--light);
	}
	/* Keeps the white hint readable until daylight. */
	.shade {
		position: absolute;
		inset: 78% 0 0;
		background: linear-gradient(#0a143000, #0a1430b3 70%);
		opacity: calc((1 - var(--light)) * 2);
	}
</style>
