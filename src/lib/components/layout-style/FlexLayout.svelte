<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';

	interface Props {
		gap?: '8px' | '16px' | '24px';
		children?: Snippet;
		class?: ClassValue;
	}

	let props: Props = $props();
	let { gap = '16px', children }: Props = props;
</script>

<div class={['flex-layout', props?.class ?? '']} style="--gap:{gap};">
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

	.flex-layout {
		display: flex;
		gap: var(--gap);
		flex-wrap: wrap;
	}
</style>
