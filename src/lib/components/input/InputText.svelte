<script lang="ts">
	import type { InputCustomProps } from '$lib/interface/InputPropsInterface';
	import type {
		KeyboardEventType
	} from '$lib/types/CustomEventType';
	import ErrorMessageField from '../ErrorMessageField.svelte';
	import InputBasic from './InputBasic.svelte';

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
		oninput: onInput,
		onfocus: onFocus,
		onblur: onBlur,
		onkeypress: onKeypress
	}: InputCustomProps = $props();

	const regNumOnly = new RegExp(`^[\\d]*$`);

	const onInputDelegate = () => onInput?.();

	const onFocusDelegate = () => {
		isErrorReactive = true;

		onFocus?.();
	};

	const onBlurDelegate = () => onBlur?.();

	const onKeypressDelegate = (evn?: KeyboardEventType) => {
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
		oninput={onInputDelegate}
		onfocus={onFocusDelegate}
		onblur={onBlurDelegate}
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
