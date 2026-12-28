<script lang="ts">
	import Backdrop from './Backdrop.svelte';
</script>

<div class="forest">
	<Backdrop name="forest" />
	<i class="shade"></i>
</div>

<style>
	.forest {
		position: absolute;
		inset: 0;
		overflow: hidden;
		background: linear-gradient(#073a30, #0e5443 34%, #2f8467 58%, #a5d6a9 74%);
	}
	/* Keeps the white words readable where the sky gets lighter. */
	.shade {
		position: absolute;
		inset: 0;
		background: radial-gradient(62% 62% at 16% 42%, #073a3099 40%, #073a3000);
	}
</style>
