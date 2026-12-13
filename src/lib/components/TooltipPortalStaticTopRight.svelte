<script lang="ts">
	import { portal } from '$lib/helpers/Portal';
	import type { Snippet } from 'svelte';
	import { fade } from 'svelte/transition';

	// Mendefinisikan properti komponen dengan TypeScript

	interface TooltipProps {
		text?: string;
		children?: Snippet;
	}

	let { text = '', children }: TooltipProps = $props();

	let windowWidth: number = $state(0);
	let windowHeight: number = $state(0);
	let isShow: boolean = $state(false);
	let triggerNode: HTMLElement | null = null;
	let tooltipNode: HTMLElement | null = $state(null);

	const updatePosition = () => {
		if (!triggerNode || !tooltipNode) return;

		const triggerRect = triggerNode.getBoundingClientRect();
		const tooltipRect = tooltipNode.getBoundingClientRect();
		const gap = 12;
		// Menghitung posisi tepat di atas elemen pemicu
		const top = triggerRect.top + window.scrollY - tooltipRect.height - gap;
		const right = windowWidth - triggerRect.right + window.scrollX;

		tooltipNode.style.top = `${top}px`;
		tooltipNode.style.right = `${right}px`;
	};

	const showTooltip = (event: MouseEvent | FocusEvent) => {
		// Cast currentTarget sebagai HTMLElement
		triggerNode = event.currentTarget as HTMLElement;
		isShow = true;

		// Menunggu siklus render DOM berikutnya agar tinggi tooltip terbaca akurat
		setTimeout(updatePosition, 0);
	};

	const hideTooltip = () => (isShow = false);
</script>

<svelte:window
	bind:innerHeight={windowHeight}
	bind:innerWidth={windowWidth}
	on:wheel|nonpassive={() => hideTooltip()}
/>

<!-- Elemen Pemicu (Trigger) -->
<div
	class="trigger"
	onmouseenter={showTooltip}
	onmouseleave={hideTooltip}
	onfocus={showTooltip}
	onblur={hideTooltip}
	role="tooltip"
>
	{@render children?.()}
</div>

<!-- Elemen Tooltip yang di-portal ke Body -->
{#if isShow}
	<div use:portal bind:this={tooltipNode} transition:fade class="tooltip">
		{text}
	</div>
{/if}

<style>
	* {
		margin: 0;
		padding: 0;
		-webkit-box-sizing: border-box;
		-moz-box-sizing: border-box;
		box-sizing: border-box;
	}

	.trigger {
		display: inline-block;
		width: max-content;
	}

	.tooltip {
		position: absolute;
		z-index: 9999;
		background-color: #333;
		color: #fff;
		padding: 6px 12px;
		border-radius: 4px;
		font-size: 14px;
		white-space: nowrap;
		pointer-events: none;
		box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);

		&::after {
			content: '';
			position: absolute;
			bottom: -9px;
			right: 0;
			width: 10px;
			height: 10px;
			border: 10px solid;
			border-color: transparent #333 transparent transparent;
		}
	}
</style>
