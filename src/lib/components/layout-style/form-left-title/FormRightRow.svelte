<script lang="ts">
	interface Props {
		gap?: string;
		padding?: string;
		lineBottom?: string;
		children?: import('svelte').Snippet;
	}

	let {
		gap = '1em',
		padding = '0',
		lineBottom = 'none',
		children
	}: Props = $props();
</script>

<main
	style="--gap:{gap};
				--padding:{padding};
        --line-bottom:{lineBottom};"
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
		width: 100%;
		display: flex;
		flex-direction: column;
		gap: var(--gap);
		padding: var(--padding);
		border-bottom: var(--line-bottom);
	}
</style>
