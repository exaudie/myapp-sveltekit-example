<script lang="ts">
	import type { OnClickOutsite } from '$lib/interface/CommonInterface';
	import type { Snippet } from 'svelte';

	interface Props {
		onOutsite?: OnClickOutsite;
		children?: Snippet;
	}

	let { onOutsite, children }: Props = $props();

	const onClickDocument = (p: { evn: MouseEvent; elm: HTMLElement }) => {
		const target = p.evn.target as HTMLElement;

		if (p.elm && !p.elm.contains(target) && !p.evn.defaultPrevented) onOutsite?.();
	};

	const clickOutside = (elm: HTMLElement) => {
		const handleClick = (evn: MouseEvent) => onClickDocument({ evn, elm });

		document.addEventListener('click', handleClick, true);

		return { destroy: () => document.removeEventListener('click', handleClick, true) };
	};
</script>

<div use:clickOutside>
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
</style>
