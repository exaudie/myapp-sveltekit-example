<script lang="ts">
	import type { OnClickOutsite } from '$lib/interface/CommonInterface';
	import { type Snippet } from 'svelte';

	interface Props {
		elementSelector?: string;
		onOutsite?: OnClickOutsite;
		children?: Snippet;
	}

	let { elementSelector, onOutsite, children }: Props = $props();

	const onClickDocument = (p: { evn: MouseEvent }) => {
		const target = p.evn.target as HTMLElement;
		const elm: HTMLElement | null = document.querySelector(elementSelector ?? '');

		if (!elm) return;
		if (!elm.contains(target) && !p.evn.defaultPrevented) onOutsite?.();
	};

	const onClickListener = (evn: MouseEvent) => onClickDocument({ evn });

	const clickOutside = (_: HTMLElement) => {
		document.addEventListener('click', onClickListener, true);

		return { destroy: () => document.removeEventListener('click', onClickListener, true) };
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
