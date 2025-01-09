<script lang="ts">
	import type {
		OnBlur,
		OnFocus,
		OnInput,
		OnKeypress,
		OnValidate
	} from '$lib/interface/CommonInterface';
	import type { FullAutoFill, HTMLInputAttributes } from 'svelte/elements';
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
		isErrorReactive = $bindable(false),
		isError = $bindable(false),
		errorMessage = $bindable(''),
		onValidate,
		onInput,
		onFocus,
		onBlur,
		onKeypress
	}: Props = $props();

	const regNumOnly = new RegExp(`^[\\d]*$`);

	const onInputDelegate = () => onInput?.();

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
