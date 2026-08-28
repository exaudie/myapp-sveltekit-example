<script lang="ts">
	import { portal } from '$lib/helpers/Portal';
	import type { Snippet } from 'svelte';

	// Mendefinisikan properti komponen dengan TypeScript

	interface TooltipProps {
		text?: string;
		children?: Snippet;
	}

	let { text = '', children }: TooltipProps = $props();

	let windowWidth: number = $state(0);
	let windowHeight: number = $state(0);
	let isShow: boolean = $state(false);
	let isBottom: boolean = $state(false);
	let isRight: boolean = $state(false);
	let triggerNode: HTMLElement | null = null;
	let tooltipNode: HTMLElement | null = $state(null);

	const setVPosition = () => {
		if (!triggerNode || !tooltipNode) return;
		const triggerRect = triggerNode.getBoundingClientRect();
		const tooltipRect = tooltipNode.getBoundingClientRect();
		const gap = 12;
		// Menghitung posisi tepat di atas elemen pemicu
		const top = triggerRect.top + window.scrollY - tooltipRect.height - gap;
		const bottom = windowHeight - triggerRect.bottom - window.scrollY - tooltipRect.height - gap;

		if (top < window.scrollY) {
			isBottom = true;
			tooltipNode.style.top = `auto`;
			tooltipNode.style.bottom = `${bottom}px`;

			return;
		}

		isBottom = false;
		tooltipNode.style.top = `${top}px`;
		tooltipNode.style.bottom = `auto`;
	};

	const setHPosition = () => {
		if (!triggerNode || !tooltipNode) return;
		const triggerRect = triggerNode.getBoundingClientRect();
		const tooltipRect = tooltipNode.getBoundingClientRect();

		// Menghitung posisi tepat di atas elemen pemicu
		const left = triggerRect.left + window.scrollX;
		const right = windowWidth - triggerRect.right + window.scrollX;

		if (right < tooltipRect.width) {
			isRight = true;
			tooltipNode.style.right = `${right}px`;
			tooltipNode.style.left = `auto`;

			return;
		}

		isRight = false;
		tooltipNode.style.right = `auto`;
		tooltipNode.style.left = `${left}px`;
	};

	const updatePosition = () => {
		setVPosition();
		setHPosition();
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
	<div
		use:portal
		bind:this={tooltipNode}
		class="tooltip"
		class:right={isRight}
		class:bottom={isBottom}
	>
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
		border: 1px solid rebeccapurple;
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
			bottom: -10px;
			left: 0;
			border: 10px solid;
			border-color: transparent transparent transparent #333;
		}

		&.bottom::after {
			top: -10px;
			bottom: auto;
		}

		&.right::after {
			left: auto;
			right: 0;
			border-color: transparent #333 transparent transparent;
		}
	}
</style>
