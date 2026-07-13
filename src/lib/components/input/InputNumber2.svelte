<script lang="ts">
	import { setIntlThousandSeparator } from '$lib/helpers/NumberFormatter';
	import type { InputNumProps } from '$lib/interface/InputPropsInterface';
	import type {
		InputEventType,
		InputFocusEventType,
		KeyboardEventType
	} from '$lib/types/CustomEventType';
	import { onMount } from 'svelte';
	import ErrorMessageField from '../ErrorMessageField.svelte';
	import InputBasic from './InputBasic.svelte';

	let {
		id = '',
		name = '',
		placeholder = '',
		autocomplete = 'off',
		value = $bindable(),
		valueAlign = 'start',
		required = false,
		disabled = false,
		readonly = false,
		maxlength = null,
		allowDecimal = true,
		allowNegative = false,
		withSeparator = false,
		separator = '.',
		toFixed = 2,
		isErrorReactive = $bindable(false),
		isError = $bindable(false),
		errorMessage = $bindable(''),
		onValidate,
		oninput: onInput,
		onfocus: onFocus,
		onblur: onBlur,
		onchange: onChange,
		onkeypress: onKeypress
	}: InputNumProps = $props();

	const getValueMinus = (val: string) => {
		const newValue = val.replace(/[^\d.,-]/g, '');
		const isMinus = newValue.startsWith('-');

		return isMinus ? '-' : '';
	};

	const setNominalOnly = (val: string) => {
		if (allowDecimal) return val.replace(/[^\d,]/g, '');

		return val.replace(/[^\d]/g, '');
	};

	const setToSeparator = (val: string) => {
		const decimal = separator == '.' ? ',' : '.';
		const splitValue = val.split(decimal);
		const isValDecimal = splitValue.length > 1;
		const separValue = withSeparator
			? setIntlThousandSeparator(splitValue[0], { separator })
			: splitValue[0];

		if (!isValDecimal) return separValue;

		const afterComma = splitValue.filter((_, idx) => idx !== 0).join('');
		const decimalValue = afterComma.substring(0, toFixed);

		return [separValue, decimalValue].join(decimal);
	};

	const genValueSeperator = (val: string) => {
		const valueMinus = allowNegative ? getValueMinus(val) : '';
		const valueNominalOnly = setNominalOnly(val);

		return valueMinus + setToSeparator(valueNominalOnly);
	};

	const onInputDelegate = (e?: InputEventType) => {
		value = genValueSeperator(value);

		onInput?.(e);
	};

	const onFocusDelegate = (e?: InputFocusEventType) => {
		isErrorReactive = true;

		onFocus?.(e);
	};

	const onBlurDelegate = (e?: InputFocusEventType) => onBlur?.(e);

	const onChangeDelegate = (e?: InputEventType) => onChange?.(e);

	const onKeypressDelegate = (e?: KeyboardEventType) => onKeypress?.(e);

	const onValidateDelegate = (p: { value: string }) => {
		if (!isErrorReactive) return;

		({ isError, errorMessage } = onValidate?.(p.value) ?? { isError: false, errorMessage: '' });
	};

	$effect(() => onValidateDelegate({ value }));

	onMount(() => (value = genValueSeperator(value)));
</script>

<div class="input-customize">
	<InputBasic
		type="text"
		inputmode="numeric"
		{id}
		{name}
		{placeholder}
		{autocomplete}
		{required}
		{disabled}
		{readonly}
		{maxlength}
		{valueAlign}
		bind:value
		bind:isError
		oninput={onInputDelegate}
		onfocus={onFocusDelegate}
		onblur={onBlurDelegate}
		onchange={onChangeDelegate}
		onkeypress={onKeypressDelegate}
	/>

	<ErrorMessageField {isError} message={errorMessage} />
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
		flex-grow: 1;
		display: flex;
		flex-direction: column;
		row-gap: 0.2em;
	}
</style>
