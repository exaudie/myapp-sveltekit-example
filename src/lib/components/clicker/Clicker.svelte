<script lang="ts">
	import { createEventDispatcher } from 'svelte';

	interface Props {
		replaceClick?: boolean;
		children?: import('svelte').Snippet;
		[key: string]: any
	}

	let { replaceClick = true, children, ...rest }: Props = $props();

	const dispatch = createEventDispatcher();
	const onClick = () => dispatch('Click');
</script>

<button class="{rest.class || ''} button-clicker" onclick={onClick}>
	<div class:set-relative={replaceClick}>
		{@render children?.()}
		<div class="blocking" class:display-none={!replaceClick}></div>
	</div>
</button>

<style>
	* {
		margin: 0;
		padding: 0;
		-webkit-box-sizing: border-box;
		-moz-box-sizing: border-box;
		box-sizing: border-box;
	}

	.button-clicker {
		all: unset;
		cursor: pointer;
	}
	.set-relative {
		position: relative;
	}
	.display-none {
		display: none;
	}
	.blocking {
		top: 0;
		position: absolute;
		width: 100%;
		height: 100%;
	}
</style>
