<script lang="ts">
	import type { InputCustomProps } from '$lib/interface/InputPropsInterface';
	import ErrorMessageField from '../ErrorMessageField.svelte';
	import InputBasic from './InputBasic.svelte';

	let {
		type = 'date',
		id = '',
		name = '',
		placeholder = '',
		autocomplete = 'off',
		value = $bindable(),
		required = false,
		disabled = false,
		readonly = false,
		isErrorReactive = $bindable(false),
		isError = $bindable(false),
		errorMessage = $bindable(''),
		onValidate,
		oninput: onInput,
		onfocus: onFocus,
		onblur: onBlur
	}: InputCustomProps = $props();

	const onInputDelegate = () => onInput?.();

	const onFocusDelegate = () => {
		onFocus?.();

		isErrorReactive = true;
	};

	const onBlurDelegate = () => onBlur?.();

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
		bind:value
		bind:isError
		oninput={onInputDelegate}
		onfocus={onFocusDelegate}
		onblur={onBlurDelegate}
	/>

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

	.input-customize {
		width: 100%;
		flex-grow: 1;
		display: flex;
		flex-direction: column;
		row-gap: 0.2em;
	}
</style>
