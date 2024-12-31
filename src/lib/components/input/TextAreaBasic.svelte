<script lang="ts">
	import type { OnBlur, OnFocus, OnInput } from '$lib/interface/CommonInterface';
	import type { FullAutoFill, HTMLInputAttributes } from 'svelte/elements';

	interface Props {
		id?: string;
		name?: string;
		placeholder?: string;
		autocomplete?: FullAutoFill;
		value: string;
		rows?: number | null;
		valueAlign?: 'start' | 'end' | 'center';
		required?: boolean;
		disabled?: boolean;
		readonly?: boolean;
		maxlength?: HTMLInputAttributes['maxlength'];
		maxHeight?: string;
		autoHeight?: boolean;
		isError?: boolean;
		onInput?: OnInput;
		onFocus?: OnFocus;
		onBlur?: OnBlur;
	}

	let {
		id = '',
		name = '',
		placeholder = '',
		autocomplete = 'off',
		value = $bindable(),
		rows = null,
		valueAlign = 'start',
		required = false,
		disabled = false,
		readonly = false,
		maxlength = null,
		maxHeight = 'none',
		autoHeight = false,
		isError = $bindable(false),
		onInput,
		onFocus,
		onBlur
	}: Props = $props();

	let scrollHeight: number;

	const onInputDelegare = () => onInput?.();

	const onKeyup = (e: Event) => {
		if (!autoHeight) return;

		const target = e.target as HTMLElement;
		target.style.height = 'auto';
		scrollHeight = target.scrollHeight;
		target.style.height = `${scrollHeight + 1.4}px`;
	};
</script>

<textarea
	{id}
	{name}
	{placeholder}
	{autocomplete}
	{required}
	{disabled}
	{readonly}
	{rows}
	{maxlength}
	bind:value
	class="customize"
	class:error-border={isError}
	class:auto-height={autoHeight}
	style="--value-align:{valueAlign};
				--max-height:{maxHeight};"
	oninput={onInputDelegare}
	onfocus={onFocus}
	onblur={onBlur}
	onkeyup={onKeyup}
></textarea>

<style lang="less">
	* {
		margin: 0;
		padding: 0;
		-webkit-box-sizing: border-box;
		-moz-box-sizing: border-box;
		box-sizing: border-box;
		font-family: var(--font-body);
	}

	textarea {
		&.customize {
			width: 100%;
			max-height: var(--max-height);
			border-radius: 4px;
			padding: 0.7em 1em;
			border: 1px solid rgba(128, 128, 128, 0.5);
			resize: none;
			outline: none;

			color: var(--text-primary);
			font-size: 1em;
		}

		&.auto-height {
			scrollbar-width: thin;

			&::-webkit-scrollbar {
				width: 0;
			}
		}

		&::placeholder {
			color: var(--text-secondary);
			opacity: 1;
		}

		&:focus {
			border-color: royalblue;
		}

		&:read-only,
		&:disabled {
			background-color: rgba(128, 128, 128, 0.3);
		}

		&.error-border {
			border-color: var(--danger-state);
		}
	}
</style>
