<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		isShow?: boolean;
		children?: Snippet;
	}

	let { isShow = $bindable(true), children }: Props = $props();
</script>

{#if isShow}
	{@render children?.()}
{/if}
