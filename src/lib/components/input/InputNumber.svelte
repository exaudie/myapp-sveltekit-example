<script lang="ts">
	import type {
		OnBlur,
		OnFocus,
		OnInput,
		OnKeypress,
		OnValidate
	} from '$lib/interface/CommonInterface';
	import type { FullAutoFill, HTMLInputAttributes } from 'svelte/elements';
	import { removeSeparator, setIntlThousandSeparator } from '$lib/helpers/NumberFormatter';
	import { onMount } from 'svelte';
	import ErrorMessageField from '../ErrorMessageField.svelte';
	import InputBasic from './InputBasic.svelte';

	interface Props {
		type?: HTMLInputElement['type'];
		id?: string;
		name?: string;
		placeholder?: string;
		autocomplete?: FullAutoFill;
		value: string;
		valueAlign?: 'start' | 'end' | 'center';
		required?: boolean;
		disabled?: boolean;
		readonly?: boolean;
		maxlength?: HTMLInputAttributes['maxlength'];
		max?: HTMLInputAttributes['max'];
		min?: HTMLInputAttributes['min'];
		allowNegative?: boolean;
		withSeparator?: boolean;
		separator?: '.' | ',';
		toFixed?: number;
		isErrorReactive?: boolean;
		isError?: boolean;
		errorMessage?: string;
		onInput?: OnInput;
		onFocus?: OnFocus;
		onBlur?: OnBlur;
		onKeypress?: OnKeypress;
		onValidate?: OnValidate;
	}

	let {
		type = 'text',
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
		max = null,
		min = null,
		allowNegative = false,
		withSeparator = false,
		separator = '.',
		toFixed = 2,
		isErrorReactive = $bindable(false),
		isError = $bindable(false),
		errorMessage = $bindable(''),
		onValidate,
		onInput,
		onFocus,
		onBlur,
		onKeypress
	}: Props = $props();

	const decimal = separator == '.' ? ',' : '.';
	const patternNeg = new RegExp(`^[-]`);
	const prefNeg = allowNegative ? '[-]{1}[\\d]*|' : '';
	const regNominal = new RegExp(
		`^(${prefNeg}[1-9]{1}[${separator}\\d]*)[${decimal}]?\\d{0,${toFixed}}$`
	);
	const regNumOnly = new RegExp(`^[\\d]*$`);

	const setNominalOnly = (value: string) => {
		let newValue: string = '';
		let tempValue: string = '';

		for (const elm of Array.from(value)) {
			tempValue += elm;

			const isMatch = regNominal.test(tempValue);
			if (!isMatch) tempValue = tempValue.substring(0, tempValue.length - 1);

			newValue = tempValue;
		}

		return newValue;
	};

	const setIsMaxNum = (value: string) => {
		if (type !== 'number' || max === null) return value;

		let newValue: string = '';
		let tempValue: string = '';

		for (const elm of Array.from(value)) {
			tempValue += elm;

			const isMax = Number(tempValue);
			if (isMax > Number(max)) tempValue = tempValue.substring(0, tempValue.length - 1);

			newValue = tempValue;
		}

		return newValue;
	};

	const setToSpar = (value: string) => {
		const splitValue = value.split(decimal);

		const rmSpar = removeSeparator(splitValue[0], { separator });
		const sparValue = setIntlThousandSeparator(rmSpar, { separator });
		const newValue = splitValue.length > 1 ? [sparValue, splitValue[1]].join(decimal) : sparValue;

		if (value.length == 1 && patternNeg.test(value)) return '-';

		return newValue;
	};

	const onInputDelegate = () => {
		onInput?.();

		value = setNominalOnly(value);
		value = setIsMaxNum(value);
		value = withSeparator ? setToSpar(value) : value;
	};

	const onFocusDelegate = () => {
		isErrorReactive = true;

		onFocus?.();
	};

	const onBlurDelegate = () => onBlur?.();

	const onKeypressDelegate = (evn?: KeyboardEvent) => {
		if (!evn) return;
		/// to ensure users can only enter numbers
		if (type === 'number' && !regNumOnly.test(evn.key)) evn.preventDefault();

		onKeypress?.(evn);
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
		{type}
		{id}
		{name}
		{placeholder}
		{autocomplete}
		{required}
		{disabled}
		{readonly}
		{maxlength}
		{max}
		{min}
		{valueAlign}
		bind:value
		bind:isError
		onInput={onInputDelegate}
		onFocus={onFocusDelegate}
		onBlur={onBlurDelegate}
		onKeypress={onKeypressDelegate}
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
