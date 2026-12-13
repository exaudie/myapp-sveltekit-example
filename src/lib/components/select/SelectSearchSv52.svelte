<script lang="ts">
	import { portal } from '$lib/helpers/Portal';
	import SearchIcon from '$lib/images/icon/search_icon.svg';
	import type { OnChange } from '$lib/types/CustomEventType';
	import type { InputFieldScheme } from '$lib/types/InputFieldSchemeType';
	import { onMount } from 'svelte';

	interface SelectSearchProps {
		value: string;
		placeholder?: string;
		readonly?: boolean;
		optionsDataList?: InputFieldScheme[];
		emptyOption?: InputFieldScheme;
		textIfOptionNotfound?: string;
		onChange?: OnChange;
	}

	let {
		value,
		placeholder = '',
		readonly = false,
		optionsDataList = [],
		emptyOption,
		textIfOptionNotfound = '',
		onChange
	}: SelectSearchProps = $props();

	let selectSearchNode: HTMLLabelElement | undefined = $state();
	let optionsContentNode: HTMLElement | undefined = $state();
	let isShowOptionsContent: boolean = $state(false);
	let windowHeight: number = $state(0);
	let windowWidth: number = $state(0);
	let querySearch: string = $state('');
	let placeholderView: string = $state('');
	let optionsDataListView: InputFieldScheme[] = $state([]);

	const onClickDocument = (p: { evn: MouseEvent }) => {
		const target = p.evn.target as HTMLElement;

		const queryElement: string = '.search-wrap:has(.options-view-wrap)';
		const elm: HTMLElement | null = document.querySelector(queryElement);
		console.log('onClickDocument', target);

		if (elm && !elm.contains(target) && !p.evn.defaultPrevented) isShowOptionsContent = false;
	};

	const onClickListener = (evn: MouseEvent) => onClickDocument({ evn });

	const clickOutside = (_: HTMLElement) => {
		document.addEventListener('click', onClickListener, true);

		return { destroy: () => document.removeEventListener('click', onClickListener, true) };
	};

	const setVPointOptions = () => {
		if (!selectSearchNode || !optionsContentNode) return;

		const triggerRect = selectSearchNode.getBoundingClientRect();
		const optionsRect = optionsContentNode.getBoundingClientRect();
		const gap = 12;
		// Menghitung posisi tepat di atas elemen pemicu
		const top = triggerRect.top + window.scrollY - optionsRect.height - gap;
		const bottom = windowHeight - triggerRect.bottom - window.scrollY - optionsRect.height - gap;

		console.log('triggerRect', triggerRect.top);
		console.log('optionsRect', optionsRect.top);
		console.log('top', top);

		optionsContentNode.style.top = `${triggerRect.top + window.scrollY}px`;
		// if (top < window.scrollY) {
		// 	optionsContentNode.style.top = `auto`;
		// 	optionsContentNode.style.bottom = `${bottom}px`;

		// 	return;
		// }

		// optionsContentNode.style.top = `${top}px`;
		// optionsContentNode.style.bottom = `auto`;
	};

	const setHPointOptions = () => {
		if (!optionsContentNode) return;

		const optionsContentWidth = optionsContentNode?.clientWidth ?? 0;
		const selectItemLeft = selectSearchNode?.getBoundingClientRect()?.left ?? 0;
		const selectItemRight = selectSearchNode?.getBoundingClientRect()?.right ?? 0;

		if (windowWidth - selectItemLeft < optionsContentWidth) {
			optionsContentNode.style.right = `${windowWidth - selectItemRight}px`;
			optionsContentNode.style.left = `auto`;

			return;
		}

		optionsContentNode.style.right = `auto`;
		optionsContentNode.style.left = `${selectItemLeft}px`;
	};

	const setPlaceHolderView = () => {
		const findValue = optionsDataList.find((val) => val.value === value);

		if (!findValue && value !== '') {
			placeholderView = emptyOption?.label ?? '';
			return;
		}

		placeholderView = findValue?.label ?? placeholder;
	};

	const updatePosition = () => {
		// setHPointOptions();
		setVPointOptions();
	};
	const onClickSelectItem = () => {
		if (readonly) return;

		optionsDataListView = [...optionsDataList];
		isShowOptionsContent = true;
		querySearch = '';
		setPlaceHolderView();

		updatePosition();
	};

	const onInputDelegate = () => {
		optionsDataListView = optionsDataList.filter((val) =>
			val?.label?.toLowerCase().includes(querySearch.toLowerCase())
		);
	};

	const onClickOption = (option: InputFieldScheme) => {
		value = option.value;
		isShowOptionsContent = false;

		onChange?.(option);
	};

	const onWheel = () => {
		isShowOptionsContent = false;
	};

	onMount(() => setPlaceHolderView());
</script>

<svelte:window
	bind:innerHeight={windowHeight}
	bind:innerWidth={windowWidth}
	on:wheel|nonpassive={onWheel}
/>

<div class="search-wrap">
	<label bind:this={selectSearchNode}>
		<div class="search-prefix"><img src={SearchIcon} alt="search" /></div>
		<input
			type="text"
			placeholder={placeholderView}
			bind:value={querySearch}
			onclick={onClickSelectItem}
			oninput={onInputDelegate}
		/>
	</label>

	{#if isShowOptionsContent}
		<div
			bind:this={optionsContentNode}
			use:portal
			use:clickOutside
			class="options-view-wrap"
			style="--min-width:{selectSearchNode?.clientWidth ?? 0};"
		>
			{#if emptyOption}
				<button class="options-item" onclick={() => onClickOption(emptyOption)}>
					<span>{emptyOption?.label ?? ''}</span>
				</button>
			{/if}

			{#each optionsDataListView as item}
				<button
					class="options-item"
					class:item-selected={item.value === value}
					onclick={() => onClickOption(item)}
				>
					<span>{item?.label ?? ''}</span>
				</button>
			{:else}
				<p class="option-not-found">
					{textIfOptionNotfound === '' ? 'Option Not found' : textIfOptionNotfound}
				</p>
			{/each}
		</div>
	{/if}
</div>

<style>
	* {
		margin: 0;
		padding: 0;
		-webkit-box-sizing: border-box;
		-moz-box-sizing: border-box;
		box-sizing: border-box;
	}

	.search-wrap {
		border: 1px seagreen solid;
		border-radius: 9px;
		display: inline-block;
		position: relative;

		.search-prefix {
			position: absolute;
			width: 24px;
			height: 24px;
			left: 10px;
			top: 50%;
			transform: translateY(-50%);

			img {
				display: block;
				width: 100%;
				height: 100%;
			}
		}

		label,
		input {
			width: 100%;
		}

		input {
			padding: 12px 16px 12px 40px;
			border-radius: 8px;
			outline: none;
			border: 1px solid gainsboro;
		}

		.options-view-wrap {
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

			/* position: absolute;
			display: flex;
			flex-direction: column;
			background-color: aliceblue;
			min-width: calc(var(--min-width) * 1px);
			width: max-content;
			max-width: calc(var(--min-width) / 2 * 3 * 1px);
			max-height: 360px;
			z-index: 9999;
			box-shadow: 0 5px 15px rgb(0 0 0 /15%);
			overflow: auto;
			border-radius: 8px;
      top: 100px; */
		}
	}
</style>
