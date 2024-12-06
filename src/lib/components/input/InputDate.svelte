<script lang="ts">
	import type { OnBlur, OnFocus, OnInput, OnValidate } from '$lib/interface/CommonInterface';
	import type { FullAutoFill } from 'svelte/elements';
	import ErrorMessageField from '../ErrorMessageField.svelte';
	import InputBasic from './InputBasic.svelte';

	interface Props {
		type?: 'date' | 'week' | 'time' | 'month';
		id?: string;
		name?: string;
		placeholder?: string;
		autocomplete?: FullAutoFill;
		value: string;
		required?: boolean;
		disabled?: boolean;
		readonly?: boolean;
		isErrorReactive?: boolean;
		isError?: boolean;
		errorMessage?: string;
		onInput?: OnInput;
		onFocus?: OnFocus;
		onBlur?: OnBlur;
		onValidate?: OnValidate;
	}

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
		onInput,
		onFocus,
		onBlur
	}: Props = $props();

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
		onInput={onInputDelegate}
		onFocus={onFocusDelegate}
		onBlur={onBlurDelegate}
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
