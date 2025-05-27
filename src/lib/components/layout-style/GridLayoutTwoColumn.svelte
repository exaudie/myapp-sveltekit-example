<script lang="ts">
	import type { Snippet } from "svelte";

	interface Props {
		gap?: string;
		padding?: string;
		children?: Snippet;
	}

	let { gap = '1em', padding = '0', children }: Props = $props();
</script>

<main
	style="--gap:{gap};
				--padding:{padding};"
>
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
		grid-template-columns: repeat(2, 1fr);
		gap: var(--gap);
		align-items: start;
		padding: var(--padding);
	}

	@media only screen and (max-width: 600px) {
		main {
			grid-template-columns: 1fr;
		}
	}
</style>
