<script lang="ts">
	import type { Snippet } from 'svelte';
	import ShowHidden from '../ShowHidden.svelte';
	import DatePicker from './DatePicker.svelte';
	import { isDefine } from '$lib/helpers/DefaultValue';
	import type { OnChange } from '$lib/interface/CommonInterface';

	interface Props {
		isShow?: boolean;
		value?: string;
		children?: Snippet;
		onChange?: OnChange;
	}

	let { isShow = $bindable(false), value = $bindable(), children, onChange }: Props = $props();

	let optionsContent: HTMLElement | undefined = $state();
	let selectItem: HTMLLabelElement | undefined = $state();
	let windowHeight: number = $state(0);
	let windowWidth: number = $state(0);

	const toggleDialog = () => (isShow = !isShow);

	const onClickDocument = (p: { evn: MouseEvent }) => {
		const target = p.evn.target as HTMLElement;

		const queryElement: string = '.dialog-wrap > .date-picker';
		const elm: HTMLElement | null = document.querySelector(queryElement);

		if (elm && !elm.contains(target) && !p.evn.defaultPrevented) isShow = false;
	};

	const onClickListener = (evn: MouseEvent) => onClickDocument({ evn });

	const clickOutside = (_: HTMLElement) => {
		document.addEventListener('click', onClickListener, true);

		return { destroy: () => document.removeEventListener('click', onClickListener, true) };
	};

	const setVPointOptions = () => {
		if (!optionsContent) return;

		const gap: number = 2;
		const selectItemTopPoint: number = selectItem?.getBoundingClientRect()?.top ?? 0;
		const selectItemBottomPoint: number = selectItem?.getBoundingClientRect()?.bottom ?? 0;
		const optionsContentHeight: number = optionsContent?.clientHeight ?? 0;

		if (selectItemTopPoint > windowHeight || selectItemBottomPoint < 0) {
			isShow = false;

			return;
		}

		if (windowHeight - selectItemTopPoint < optionsContentHeight) {
			optionsContent.style.top = `auto`;
			optionsContent.style.bottom = `${windowHeight - selectItemTopPoint + gap * 2}px`;

			return;
		}

		optionsContent.style.top = `${selectItemBottomPoint + gap}px`;
		optionsContent.style.bottom = `auto`;
	};

	const setHPointOptions = () => {
		if (!optionsContent) return;

		const optionsContentWidth = optionsContent?.clientWidth ?? 0;
		const selectItemLeft = selectItem?.getBoundingClientRect()?.left ?? 0;
		const selectItemRight = selectItem?.getBoundingClientRect()?.right ?? 0;

		if (windowWidth - selectItemLeft < optionsContentWidth) {
			optionsContent.style.right = `${windowWidth - selectItemRight}px`;
			optionsContent.style.left = `auto`;

			return;
		}

		optionsContent.style.right = `auto`;
		optionsContent.style.left = `${selectItemLeft}px`;
	};

	const onChangeDate = (evn?: CustomEvent) => {
		value = evn?.detail?.dateSelected?.toString();
		toggleDialog();
		onChange?.(evn);
	};
</script>

<svelte:window
	bind:innerHeight={windowHeight}
	bind:innerWidth={windowWidth}
	on:wheel|nonpassive={() => setVPointOptions()}
/>

<div class="dialog-wrap">
	<ShowHidden isShow={isDefine(children)}>
		<button type="button" onclick={toggleDialog}>
			{@render children?.()}
		</button>
	</ShowHidden>

	<ShowHidden {isShow}>
		<div use:clickOutside bind:this={optionsContent} class="date-picker">
			<DatePicker onChange={onChangeDate} />
		</div>
	</ShowHidden>
</div>

<style>
	* {
		margin: 0;
		padding: 0;
		-webkit-box-sizing: border-box;
		-moz-box-sizing: border-box;
		box-sizing: border-box;
	}

	.dialog-wrap {
		position: relative;

		button {
			all: unset;
			cursor: pointer;
		}

		.date-picker {
			position: absolute;
			z-index: 9;
		}
	}
</style>
