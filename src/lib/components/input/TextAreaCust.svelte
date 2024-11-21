<script lang="ts">
	import { run } from 'svelte/legacy';

	import type { ValidateType } from '$lib/types/ValidateType';
	import type { HTMLInputAttributes } from 'svelte/elements';
	import { createEventDispatcher } from 'svelte';
	import TextAreaBasic from './TextAreaBasic.svelte';
	import ErrorMessageField from '../ErrorMessageField.svelte';

	interface Props {
		id?: string;
		name?: string;
		placeholder?: string;
		value: string;
		required?: boolean;
		disabled?: boolean;
		readonly?: boolean;
		autocomplete?: string;
		rows?: number | null;
		valueAlign?: 'start' | 'end' | 'center';
		maxlength?: HTMLInputAttributes['maxlength'];
		maxHeight?: string;
		autoHeight?: boolean;
		isErrorReactive?: boolean;
		isError?: boolean;
		errorMessage?: string;
		onValidate?: any;
	}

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
		onValidate = (value: string): ValidateType => ({ isError: false, errorMessage: '' })
	}: Props = $props();

	const dispatch = createEventDispatcher();

	const onInput = () => dispatch('Input');

	const onFocus = () => {
		dispatch('Focus');

		isErrorReactive = true;
	};

	const onBlur = () => dispatch('Blur');

	run(() => {
		if (isErrorReactive) ({ isError, errorMessage } = onValidate(value));
	});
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
		on:Input={onInput}
		on:Focus={onFocus}
		on:Blur={onBlur}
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
