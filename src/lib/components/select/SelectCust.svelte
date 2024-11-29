<script lang="ts">
	import type { OptionsItemType } from '$lib/types/OptionsItemType';
	import type { ValidateType } from '$lib/types/ValidateType';
	import { onMount, type Snippet } from 'svelte';
	import ShowHidden from '../ShowHidden.svelte';
	import SelectBasic from './SelectBasic.svelte';
	import ErrorMessageField from '../ErrorMessageField.svelte';
	import { dispatch } from '$lib/helpers/CommonHelpers';
	import type { OnValidate } from '$lib/interface/CommonInterface';

	interface Props {
		id?: string;
		name?: string;
		placeholder?: string;
		value?: string;
		valueAlign?: 'start' | 'end' | 'center';
		required?: boolean;
		disabled?: boolean;
		readonly?: boolean;
		options?: OptionsItemType[] | String[];
		emptyOptions?: string;
		isErrorReactive?: boolean;
		isError?: boolean;
		errorMessage?: string;
		children?: Snippet;
		onValidate?: OnValidate;
	}

	let {
		id = '',
		name = '',
		placeholder = '',
		value = $bindable(''),
		valueAlign = 'start',
		required = false,
		disabled = false,
		readonly = false,
		options = [],
		emptyOptions = '',
		isErrorReactive = $bindable(false),
		isError = $bindable(false),
		errorMessage = $bindable(''),
		children,
		onValidate
	}: Props = $props();

	let optionList: OptionsItemType[] = $state([]);

	const onChange = () => dispatch('Change');

	const onFocus = () => {
		dispatch('Focus');

		isErrorReactive = true;
	};

	const setOptionList = (options: OptionsItemType[] | String[]): OptionsItemType[] => {
		if (typeof options[0] === 'string') {
			return (options as string[]).map((val): OptionsItemType => ({ value: val, label: val }));
		}

		return options as OptionsItemType[];
	};

	$effect(() => {
		if (isErrorReactive) {
			({ isError, errorMessage } = onValidate?.(value) ?? { isError: false, errorMessage: '' });
		}
	});

	onMount(() => (optionList = setOptionList(options)));
</script>

<div class="select-customize">
	<SelectBasic
		{id}
		{name}
		{required}
		{disabled}
		{readonly}
		{placeholder}
		{valueAlign}
		bind:value
		bind:isError
		{onChange}
		{onFocus}
	>
		{@render children?.()}

		<ShowHidden isShow={!children}>
			<ShowHidden isShow={emptyOptions !== ''}>
				<option value="">{emptyOptions}</option>
			</ShowHidden>

			{#each optionList as opt}
				<option value={opt.value}>{opt.label}</option>
			{/each}
		</ShowHidden>
	</SelectBasic>

	<ErrorMessageField {isError} message={errorMessage} />
</div>

<style lang="less">
	* {
		margin: 0;
		padding: 0;
		-webkit-box-sizing: border-box;
		-moz-box-sizing: border-box;
		box-sizing: border-box;
	}

	.select-customize {
		width: 100%;
		flex-grow: 1;
		display: flex;
		flex-direction: column;
		row-gap: 0.2em;
	}
</style>
