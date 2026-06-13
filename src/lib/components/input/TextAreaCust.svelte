<script lang="ts">
	import type { AreaCustomProps } from '$lib/interface/AreaPropsInterface';
	import ErrorMessageField from '../ErrorMessageField.svelte';
	import TextAreaBasic from './TextAreaBasic.svelte';

	let {
		id = '',
		name = '',
		placeholder = '',
		value = $bindable(),
		required = false,
		disabled = false,
		readonly = false,
		autocomplete = 'off',
		rows = null,
		valueAlign = 'start',
		maxlength = null,
		maxHeight = 'none',
		autoHeight = false,
		isErrorReactive = $bindable(false),
		isError = $bindable(false),
		errorMessage = $bindable(''),
		onInput,
		onFocus,
		onBlur,
		onValidate
	}: AreaCustomProps = $props();

	const onInputDelegate = () => onInput?.();

	const onFocusDelegate = () => {
		isErrorReactive = true;

		onFocus?.();
	};

	const onBlurDelegate = () => onBlur?.();

	const onValidateDelegate = (p: { value: string }) => {
		if (!isErrorReactive) return;

		({ isError, errorMessage } = onValidate?.(p.value) ?? { isError: false, errorMessage: '' });
	};

	$effect(() => onValidateDelegate({ value }));
</script>

<div class="input-customize">
	<TextAreaBasic
		{id}
		{name}
		{placeholder}
		{autocomplete}
		{required}
		{disabled}
		{readonly}
		{rows}
		{valueAlign}
		{maxlength}
		{maxHeight}
		{autoHeight}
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
