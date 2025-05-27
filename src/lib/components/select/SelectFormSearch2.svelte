<script lang="ts">
	import type { InputFormScheme } from '$types/InputFormScheme';
	import type { OnValidate } from '$types/IntervaceEventCustom';
	import { createEventDispatcher, onMount } from 'svelte';
	import ChevronTopIcon from '$images/chevron_down_icon_dark_padding.svg';
	import ErrorMessageField from './input-field/ErrorMessageField.svelte';

	export let id: string;
	export let name: string = '';
	export let value: string;
	export let placeholder: string = '';
	export let readonly: boolean = false;
	export let disabled: boolean = false;
	export let optionsData: InputFormScheme[] = [];
	export let emptyOption: InputFormScheme | undefined = undefined;
	export let textIfOptionNotfound: string = '';
	export let height: string = '48px';
	export let padding: string = '12px 32px 12px 16px';
	export let borderRadius: string = '8px';
	export let suffixIcon: string = ChevronTopIcon;
	export let suffixIconSize: string = '24px';
	export let suffixIconRightPadding: string = '8px';
	export let suffixIconRotate: boolean = true;
	export let withErrorMessage: boolean = false;
	export let isError: boolean = false;
	export let errorMessage: string = '';
	export let onValidate: OnValidate | undefined = undefined;

	let selectItem: HTMLLabelElement;
	let optionsContent: HTMLElement;
	let isShowOptionsContent: boolean = false;
	let isScrollSelectedValue: boolean = false;
	let windowHeight: number = 0;
	let windowWidth: number = 0;
	let querySearch: string = '';
	let placeholderView: string = '';
	let optionsDataView: InputFormScheme[] = [];

	const dispatch = createEventDispatcher();

	const onFocusDelegate = () => dispatch('Focus');

	const onInputDelegate = (e: any) => {
		optionsDataView = optionsData.filter((val) =>
			val?.label?.toLowerCase().includes(querySearch.toLowerCase())
		);
	};

	const onClickSelectItem = () => {
		if (readonly || disabled) return;

		optionsDataView = optionsData;
		isShowOptionsContent = true;
		querySearch = '';
		setPlaceHolderView();
	};

	const onClickOption = (option: InputFormScheme) => {
		value = option.value;
		isShowOptionsContent = false;

		onValidateDelegate({ value });

		dispatch('Change', option);
	};

	const setIfCloseOptions = (p: { isShow: boolean; value: string }) => {
		if (p.isShow) return;

		isScrollSelectedValue = true;
		querySearch = optionsData.find((val) => val.value === p.value)?.label ?? '';
		setPlaceHolderView();
	};

	const setPlaceHolderView = () => {
		const findValue = optionsData.find((val) => val.value === value);

		if (!findValue && value !== '') {
			placeholderView = emptyOption?.label ?? '';
			return;
		}

		placeholderView = findValue?.label ?? placeholder;
	};

	const initSelectOptions = () => setPlaceHolderView();

	const onClickDocument = (p: { evn: MouseEvent }) => {
		const target = p.evn.target as HTMLElement;

		const queryElement: string = '.input-customize:has(.options-content)';
		const elm: HTMLElement | null = document.querySelector(queryElement);

		if (elm && !elm.contains(target) && !p.evn.defaultPrevented) isShowOptionsContent = false;
	};

	const onClickListener = (evn: MouseEvent) => onClickDocument({ evn });

	const clickOutside = (_: HTMLElement) => {
		document.addEventListener('click', onClickListener, true);

		return { destroy: () => document.removeEventListener('click', onClickListener, true) };
	};

	const setVPointOptions = () => {
		if (!optionsContent) return;

		const gap: number = 1;
		const selectItemTopPoint: number = selectItem?.getBoundingClientRect()?.top ?? 0;
		const selectItemBottomPoint: number = selectItem?.getBoundingClientRect()?.bottom ?? 0;
		const optionsContentHeight: number = optionsContent?.clientHeight ?? 0;

		if (selectItemTopPoint > windowHeight || selectItemBottomPoint < 0) {
			isShowOptionsContent = false;

			return;
		}

		if (windowHeight - selectItemTopPoint < optionsContentHeight) {
			optionsContent.style.top = `auto`;
			optionsContent.style.bottom = `${windowHeight - selectItemTopPoint + gap}px`;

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

	const setScrollToValueSelected = () => {
		if (!optionsContent) return;

		const itemSelected = document.querySelector('.options-content .options-item.item-selected');

		if (!itemSelected || !isScrollSelectedValue) return;

		itemSelected.scrollIntoView({ block: 'center' });
		isScrollSelectedValue = false;
	};

	const onValidateDelegate = (p: { value: string }) => {
		errorMessage = onValidate?.(p.value) ?? '';
		isError = !disabled && errorMessage !== '';
	};

	$: optionsContent, setVPointOptions(), setHPointOptions(), setScrollToValueSelected();
	$: setIfCloseOptions({ isShow: isShowOptionsContent, value: value });

	onMount(() => initSelectOptions());
</script>

<svelte:window
	bind:innerHeight={windowHeight}
	bind:innerWidth={windowWidth}
	on:wheel|nonpassive={() => setVPointOptions()}
/>

<div class="input-customize">
	<label
		bind:this={selectItem}
		for={id}
		class="select-item"
		class:suffix-arrow={suffixIcon === ''}
		class:field-enabled={!readonly}
		style="--select-item-height:{selectItem?.clientHeight ?? 0};
					--padding:{padding};
					--height:{height};
					--border-radius:{borderRadius};"
	>
		<input
			type="text"
			autocomplete="off"
			{id}
			{name}
			{readonly}
			{disabled}
			placeholder={placeholderView}
			class:error-border={isError}
			bind:value={querySearch}
			on:click={onClickSelectItem}
			on:focus={onFocusDelegate}
			on:input={onInputDelegate}
		/>

		{#if suffixIcon !== ''}
			<label
				for={id}
				class="suffix-icon"
				class:suffix-icon-rotate={suffixIconRotate}
				style="--suffix-icon-size:{suffixIconSize};
							--suffix-icon-right:{suffixIconRightPadding};"
			>
				<img src={suffixIcon} alt="icon" />
			</label>
		{/if}
	</label>

	{#if isShowOptionsContent}
		<section
			use:clickOutside
			bind:this={optionsContent}
			class="options-content"
			style="--min-width:{selectItem?.clientWidth ?? 0};"
		>
			{#if emptyOption}
				<button class="options-item" on:click={() => onClickOption(emptyOption)}>
					<span>{emptyOption?.label ?? ''}</span>
				</button>
			{/if}

			{#each optionsDataView as item}
				<button
					class="options-item"
					class:item-selected={item.value === value}
					on:click={() => onClickOption(item)}
				>
					<span>{item?.label ?? ''}</span>
				</button>
			{:else}
				<p class="option-not-found">
					{textIfOptionNotfound === '' ? 'Option Not found' : textIfOptionNotfound}
				</p>
			{/each}
		</section>
	{/if}

	<ErrorMessageField isError={withErrorMessage && isError} {errorMessage} />
</div>

<style>
	* {
		margin: 0;
		padding: 0;
		-webkit-box-sizing: border-box;
		-moz-box-sizing: border-box;
		box-sizing: border-box;
		font-family: Nunito;
		font-size: 16px;
		font-weight: 400;
		line-height: 24px;
	}

	.input-customize {
		width: 100%;
		position: relative;
		display: flex;
		flex-direction: column;
		gap: 2px;
	}

	.select-item {
		width: 100%;
		position: relative;
	}

	input {
		width: 100%;
		height: var(--height);
		padding: var(--padding);
		border-radius: var(--border-radius);
		background-color: #fff;
		border: 1px solid #99a0af;
		outline: none;
	}

	input:hover {
		cursor: default;
	}

	.field-enabled > input:focus {
		border: 1px solid #027def;
	}

	input:read-only,
	input:disabled {
		background-color: #f6f6f8;
		border-color: #99a0af;
	}

	input::placeholder,
	.options-content > p.option-not-found {
		color: #b3bcc5;
	}

	input.error-border {
		border: 1px solid #d91b42;
	}

	.suffix-arrow::after {
		content: '';
		position: absolute;
		width: 4px;
		height: 4px;
		border: 2px solid;
		border-color: transparent grey grey transparent;
		top: 50%;
		right: 16px;
		transform: translateY(-70%) rotate(45deg);
	}

	.suffix-arrow:has(input:focus).field-enabled::after {
		transform: translateY(-30%) rotate(225deg);
	}

	section.options-content {
		position: fixed;
		display: flex;
		flex-direction: column;
		background-color: aliceblue;
		min-width: calc(var(--min-width) * 1px);
		width: max-content;
		max-width: calc(var(--min-width) * 2px);
		max-height: 360px;
		z-index: 1;
		background-color: #fff;
		border: 1px solid #ebedf0;
		overflow: auto;
		border-radius: 4px;
		box-shadow: 0px 8px 16px 0px rgba(96, 97, 112, 0.161);
		box-shadow: 0px 2px 4px 0px rgba(40, 41, 61, 0.039);
	}

	.options-content > button.options-item {
		all: unset;
		cursor: default;
		padding: 10px;
	}

	button.options-item:hover,
	button.item-selected {
		background-color: #e8f2fc !important;
	}

	.options-content > p.option-not-found {
		padding: 10px;
		font-style: italic;
	}

	.suffix-icon {
		position: absolute;
		top: 50%;
		right: var(--suffix-icon-right);
		transform: translateY(-50%);
		width: fit-content;
		height: fit-content;
	}

	.suffix-icon > img {
		display: block;
		width: var(--suffix-icon-size);
		height: var(--suffix-icon-size);
	}

	.select-item:has(input:focus).field-enabled > .suffix-icon-rotate > img {
		transform: rotate(180deg);
	}
</style>
