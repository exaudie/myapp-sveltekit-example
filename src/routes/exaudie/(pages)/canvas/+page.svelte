<script lang="ts">
	import { onMount } from 'svelte';

	let canvas: HTMLCanvasElement;

	onMount(() => {
		const ctx = canvas.getContext('2d');

		if (!ctx) return;

		ctx.fillRect(50, 10, 100, 100);
	});
</script>

<canvas bind:this={canvas}></canvas>

<style>
	* {
		margin: 0;
		padding: 0;
		box-sizing: border-box;
		-moz-box-sizing: border-box;
		-webkit-box-sizing: border-box;
	}

	canvas {
		width: 100%;
		height: 100%;
	}
</style>
