<script lang="ts">
	import { lockScroll, unLockScroll } from '$lib/helpers/CommonHelpers';
	import { onDestroy, onMount } from 'svelte';
	import CloseIcon from '$lib/images/icon/close_icon.svg';

	interface Props {
		isShow: boolean;
		withClose?: boolean;
		withCloseEsc?: boolean;
		children?: import('svelte').Snippet;
	}

	let {
		isShow = $bindable(),
		withClose = false,
		withCloseEsc = false,
		children
	}: Props = $props();

	const onClose = () => (isShow = false);

	const onKeypress = (event: KeyboardEvent) => {
		if (!withCloseEsc) return;
		if (event.metaKey) return;
		if (isShow && event.key === 'Escape') onClose();
	};

	onMount(() => lockScroll());
	onDestroy(() => unLockScroll());
</script>

<svelte:window onkeydown={onKeypress} />
<main class="backdrop" class:visible={isShow}>
	<button class="close" class:visible={withClose} onclick={onClose}>
		<img src={CloseIcon} alt="close" />
	</button>
	{@render children?.()}
</main>

<style lang="less">
	* {
		margin: 0;
		padding: 0;
		-webkit-box-sizing: border-box;
		-moz-box-sizing: border-box;
		box-sizing: border-box;
	}

	.backdrop {
		visibility: hidden;
		position: fixed;
		z-index: 9999;
		top: 0;
		left: 0;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		width: 100vw;
		height: 100vh;
		background: rgba(0, 0, 0, 0.66);
	}

	.visible {
		visibility: visible !important;
	}

	.close {
		all: unset;
		visibility: hidden;
		cursor: pointer;
		position: absolute;
		top: 0;
		right: 0;

		img {
			width: 30px;
			height: 30px;
		}
	}
</style>
