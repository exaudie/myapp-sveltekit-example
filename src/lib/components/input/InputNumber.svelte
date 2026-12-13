<script lang="ts">
	import { removeSeparator, setIntlThousandSeparator } from '$lib/helpers/NumberFormatter';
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

	const decimal = $derived(separator == '.' ? ',' : '.');

	const setNominalOnly2 = (value: string) => {
		let newValue: string = '';
		let tempValue: string = '';

		const prefNeg = allowNegative ? '[-]{1}[\\d]*|' : '';
		const regNominal = new RegExp(
			`^(${prefNeg}[1-9]{1}[${separator}\\d]*)[${decimal}]?\\d{0,${toFixed}}$`
		);

		for (const elm of Array.from(value)) {
			tempValue += elm;

			const isMatch = regNominal.test(tempValue);
			if (!isMatch) tempValue = tempValue.substring(0, tempValue.length - 1);

			newValue = tempValue;
		}

		return newValue;
	};

	const setNominalOnly = (value: string) => {
		const prefSeparator = withSeparator ? `[${separator}\\d]*` : '\\d*';
		const prefNeg = allowNegative ? `[-]{1}${prefSeparator}|` : '';
		const regNominal = new RegExp(`^(${prefNeg}${prefSeparator})[${decimal}]?\\d{0,${toFixed}}$`);

		const isMatch = regNominal.test(value);
		if (!isMatch) return value.substring(0, value.length - 1);

		return value;
	};

	const setToSpar = (value: string) => {
		const patternNeg = new RegExp(`^[-]`);

		if (value.length == 1 && patternNeg.test(value)) return '-';

		const splitValue = value.split(decimal);
		const rmSpar = removeSeparator(splitValue[0], { separator });
		const sparValue = setIntlThousandSeparator(rmSpar, { separator });
		const newValue = splitValue.length > 1 ? [sparValue, splitValue[1]].join(decimal) : sparValue;

		return newValue;
	};

	const onInputDelegate = (e?: InputEventType) => {
		value = setNominalOnly(value);
		value = withSeparator ? setToSpar(value) : value;

		onInput?.(e);
	};

	const onFocusDelegate = (e?: InputFocusEventType) => {
		isErrorReactive = true;

		onFocus?.(e);
	};

	const onBlurDelegate = (e?: InputFocusEventType) => onBlur?.(e);

	const onChangeDelegate = (e?: InputEventType) => onChange?.(e);

	const onKeypressDelegate = (e?: KeyboardEventType) => {
		if (!e) return;

		const regNumOnly = new RegExp(`^[${decimal}-\\d]*$`);
		if (!regNumOnly.test(e.key)) e.preventDefault();

		onKeypress?.(e);
	};

	const onValidateDelegate = (p: { value: string }) => {
		if (!isErrorReactive) return;

		({ isError, errorMessage } = onValidate?.(p.value) ?? { isError: false, errorMessage: '' });
	};

	$effect(() => onValidateDelegate({ value }));

	onMount(() => (value = withSeparator ? setToSpar(value) : value));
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
