<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		iconSize?: '12px' | '16px' | '24px';
		children?: Snippet;
	}
	let props: Props = $props();
	let { iconSize = '24px', children }: Props = props;
</script>

<div class="icon-wrap" style="--icon-size:{iconSize};">
	{@render children?.()}
</div>

<style>
	* {
		margin: 0;
		padding: 0;
		-webkit-box-sizing: border-box;
		-moz-box-sizing: border-box;
		box-sizing: border-box;
	}

	.icon-wrap {
		width: var(--icon-size);
		height: var(--icon-size);
		display: grid;
		place-items: center;
	}

	.icon-wrap :global(img) {
		display: block;
		width: 100%;
		height: 100%;
	}
</style>
