<script lang="ts">
	import type { OnChange, OnFocus } from '$lib/types/CustomEventType';

	interface CheckboxProps {
		id?: string;
		name?: string;
		size?: string;
		borderRadius?: string;
		color?: string;
		readonly?: boolean;
		disabled?: boolean;
		value?: string;
		indeterminate?: boolean;
		group?: string[];
		checked?: boolean;
		onChange?: OnChange;
	}

	let {
		id,
		name,
		size = '18px',
		borderRadius = '2px',
		color = '#f07126',
		indeterminate,
		readonly,
		disabled,
		value,
		checked = $bindable(false),
		onChange
	}: CheckboxProps = $props();

	const onChangeDelegate = () => onChange?.();
</script>

<label
	class="checkbox-content__row"
	class:disabled
	style="--size:{size}; 
				--border-radius:{borderRadius}; 
				--color:{color};"
>
	<input
		type="checkbox"
		{id}
		{name}
		{indeterminate}
		{value}
		disabled={disabled || readonly}
		bind:checked
		onchange={onChangeDelegate}
	/>
	<span class="checkmark"></span>
</label>

<style>
	* {
		margin: 0;
		padding: 0;
		box-sizing: border-box;
		-moz-box-sizing: border-box;
		-webkit-box-sizing: border-box;
	}

	.checkbox-content__row {
		display: inline-block;
		position: relative;
		cursor: pointer;
		height: var(--size);
		width: var(--size);
		-webkit-user-select: none;
		-moz-user-select: none;
		-ms-user-select: none;
		user-select: none;

		input[type='checkbox'] {
			display: none;
			position: absolute;
			opacity: 0;
			cursor: pointer;
			height: 0;
			width: 0;

			&:checked ~ .checkmark {
				background-color: var(--color);
				border: none;

				&::after {
					display: block;
				}
			}
		}

		.checkmark {
			position: absolute;
			inset: 0;
			height: 100%;
			width: 100%;
			background-color: #ffffff;
			border-radius: var(--border-radius);
			border: calc(var(--size) * 0.12) solid #9aa6b2;

			&::after {
				content: '';
				position: absolute;
				display: none;
				left: 31%;
				top: 3%;
				width: 30%;
				height: 65%;
				border: solid white;
				border-width: 0 calc(var(--size) * 0.12) calc(var(--size) * 0.12) 0;
				-webkit-transform: rotate(45deg);
				-ms-transform: rotate(45deg);
				transform: rotate(45deg);
				transition: 0.3s;
			}
		}

		&.disabled {
			.checkmark {
				border-color: #b7c2cd;
			}

			input[type='checkbox'] {
				&:checked ~ .checkmark {
					background-color: #b7c2cd !important;
					border: none;
				}
			}
		}
	}
</style>
