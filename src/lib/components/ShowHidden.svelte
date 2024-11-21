<script lang="ts">
	interface Props {
		isShow?: boolean;
		children?: import('svelte').Snippet;
	}

	let { isShow = true, children }: Props = $props();
</script>

{#if isShow}
	{@render children?.()}
{/if}
