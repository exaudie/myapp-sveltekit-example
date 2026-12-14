<script lang="ts">
	import type { OnChange, OnInputFocusElement, OnValidate } from '#lib/types/CustomEventType.ts';
	import type { InputFieldScheme } from '#lib/types/InputFieldSchemeType.ts';
	import { createEventDispatcher, onMount } from 'svelte';
	import ErrorMessageField from '../ErrorMessageField.svelte';

	interface Props {
		id: string;
		name?: string;
		value: string;
		placeholder?: string;
		readonly?: boolean;
		disabled?: boolean;
		optionsData?: InputFieldScheme[];
		emptyOption?: InputFieldScheme;
		textIfOptionNotfound?: string;
		height?: string;
		padding?: string;
		borderRadius?: string;
		suffixIcon?: string;
		suffixIconSize?: string;
		suffixIconRightPadding?: string;
		suffixIconRotate?: boolean;
		withErrorMessage?: boolean;
		validationOnMode?: 'onMount' | 'onFocus' | 'none';
		isEnableValidation?: boolean;
		isError?: boolean;
		errorMessage?: string;
		onValidate?: OnValidate;
		onFocus?: OnInputFocusElement;
		onChange?: OnChange<InputFieldScheme>;
	}

	let {
		id,
		name = '',
		value = $bindable(),
		placeholder = '',
		readonly = false,
		disabled = false,
		optionsData = [],
		emptyOption,
		textIfOptionNotfound = '',
		height = '48px',
		padding = '12px 32px 12px 16px',
		borderRadius = '8px',
		suffixIcon = '',
		suffixIconSize = '24px',
		suffixIconRightPadding = '8px',
		suffixIconRotate = true,
		withErrorMessage = true,
		validationOnMode = 'onFocus',
		isEnableValidation = $bindable(false),
		isError = $bindable(false),
		errorMessage = $bindable(''),
		onValidate,
		onFocus,
		onChange
	}: Props = $props();

	let selectItem: HTMLLabelElement;
	let optionsContent: HTMLElement;
	let isShowOptionsContent: boolean = false;
	let isScrollSelectedValue: boolean = false;
	let windowHeight: number = 0;
	let windowWidth: number = 0;
	let querySearch: string = '';
	let placeholderView: string = '';
	let optionsDataView: InputFieldScheme[] = [];

	const dispatch = createEventDispatcher();

	const onFocusDelegate = () => {
		dispatch('Focus');

		if (validationOnMode === 'onFocus') isEnableValidation = true;
	};

	const onInputDelegate = () => {
		optionsDataView = optionsData.filter((val) =>
			val?.label?.toLowerCase().includes(querySearch.toLowerCase())
		);
	};

	const onClickSelectItem = () => {
		if (readonly) return;

		optionsDataView = optionsData;
		isShowOptionsContent = true;
		querySearch = '';
		setPlaceHolderView();
	};

	const onClickOption = (option: InputFieldScheme) => {
		value = option.value;
		isShowOptionsContent = false;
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

	const initSelectOptions = () => {
		setPlaceHolderView();
		if (validationOnMode === 'onMount') isEnableValidation = true;
	};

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

		const selectItemTopPoint: number = selectItem?.getBoundingClientRect()?.top ?? 0;
		const selectItemBottomPoint: number = selectItem?.getBoundingClientRect()?.bottom ?? 0;
		const optionsContentHeight: number = optionsContent?.clientHeight ?? 0;

		if (selectItemTopPoint > windowHeight || selectItemBottomPoint < 0) {
			isShowOptionsContent = false;

			return;
		}

		if (windowHeight - selectItemTopPoint < optionsContentHeight) {
			optionsContent.style.top = `auto`;
			optionsContent.style.bottom = `${windowHeight - selectItemTopPoint + 4}px`;

			return;
		}

		optionsContent.style.top = `${selectItemBottomPoint + 2}px`;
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
		if (!isEnableValidation) return;

		({ isError, errorMessage } = onValidate?.(p.value) ?? { isError: false, errorMessage: '' });
	};

	$effect(() => {
		setVPointOptions();
		setHPointOptions();
		setScrollToValueSelected();
		setIfCloseOptions({ isShow: isShowOptionsContent, value });
		onValidateDelegate({ value });
	});
	onMount(() => initSelectOptions());
</script>

<svelte:window
	bind:innerHeight={windowHeight}
	bind:innerWidth={windowWidth}
	on:wheel|nonpassive={() => setVPointOptions()}
/>

<div class="input-customize">
	<label
		for={id}
		bind:this={selectItem}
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
			{disabled}
			{readonly}
			placeholder={placeholderView}
			class:error-border={isError}
			bind:value={querySearch}
			onclick={onClickSelectItem}
			onfocus={onFocusDelegate}
			oninput={onInputDelegate}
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
				<button class="options-item" onclick={() => onClickOption(emptyOption)}>
					<span>{emptyOption?.label ?? ''}</span>
				</button>
			{/if}

			{#each optionsDataView as item}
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
		</section>
	{/if}

	<ErrorMessageField isError={withErrorMessage && isError} message={errorMessage} />
</div>

<style>
	* {
		margin: 0;
		padding: 0;
		-webkit-box-sizing: border-box;
		-moz-box-sizing: border-box;
		box-sizing: border-box;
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
		border-radius: 8px;
		border: 1px solid grey;
		background-color: #fff;
		color: black;
		outline: none;
	}

	input:hover {
		cursor: default;
	}

	.field-enabled > input:focus {
		border: 1px solid blue;
	}

	input:read-only,
	input:disabled {
		background-color: rgba(128, 128, 128, 0.3);
	}

	input.error-border {
		border-color: #d91b42;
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
		background-color: #fff;
		min-width: calc(var(--min-width) * 1px);
		width: max-content;
		max-width: calc(var(--min-width) / 2 * 3 * 1px);
		max-height: 360px;
		z-index: 1;
		box-shadow: 0 5px 15px rgb(0 0 0 /15%);
		overflow: auto;
		border-radius: 8px;
	}

	.options-content > button.options-item {
		all: unset;
		cursor: default;
		padding: 12px 16px;
		background-color: #fff;
		color: black;
	}

	button.options-item:hover,
	button.item-selected {
		background-color: blue !important;
		color: #fff !important;
	}

	.options-content > p.option-not-found {
		padding: 12px 16px;
		color: gainsboro;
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
