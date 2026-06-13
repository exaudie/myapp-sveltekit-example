<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		gap?: string;
		minmax?: number;
		children?: Snippet;
	}

	let { gap = '1em', minmax = 250, children }: Props = $props();
</script>

<main style="--gap:{gap}; --minmax:{minmax};">
	{@render children?.()}
</main>

<style>
	* {
		margin: 0;
		padding: 0;
		-webkit-box-sizing: border-box;
		-moz-box-sizing: border-box;
		box-sizing: border-box;
	}

	main {
		flex-grow: 1;
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(calc(var(--minmax) * 1px), 1fr));
		gap: var(--gap);
		align-items: start;
	}
</style>
