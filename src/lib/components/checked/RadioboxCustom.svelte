<script lang="ts">
	import type { OnChange, OnFocus } from '$lib/types/CustomEventType';

	interface RadioboxProps {
		id?: string;
		name?: string;
		size?: string;
		color?: string;
		readonly?: boolean;
		disabled?: boolean;
		value?: string;
		group?: string;
		checked?: boolean;
		onChange?: OnChange;
	}

	let {
		id,
		name,
		size = '18px',
		color = '#f07126',
		value,
		readonly,
		disabled,
		group = $bindable(),
		checked = false,
		onChange
	}: RadioboxProps = $props();

	const onChangeDelegate = () => onChange?.();
</script>

<label class="radiobox-content__row" class:disabled style="--size:{size}; --color:{color};">
	<input
		type="radio"
		{id}
		{name}
		{value}
		{checked}
		disabled={disabled || readonly}
		bind:group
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

	.radiobox-content__row {
		display: inline-block;
		position: relative;
		cursor: pointer;
		height: var(--size);
		width: var(--size);
		-webkit-user-select: none;
		-moz-user-select: none;
		-ms-user-select: none;
		user-select: none;

		input[type='radio'] {
			display: none;
			position: absolute;
			opacity: 0;
			cursor: pointer;
			height: 0;
			width: 0;

			&:checked ~ .checkmark {
				border-color: var(--color);

				&::after {
					display: block;
					background-color: var(--color);
				}
			}
		}

		.checkmark {
			position: absolute;
			inset: 0;
			height: 100%;
			width: 100%;
			background-color: #ffffff;
			border-radius: 50%;
			border: calc(var(--size) * 0.12) solid #9aa6b2;
			transition: 0.3s;

			&::after {
				content: '';
				position: absolute;
				display: none;
				top: 50%;
				left: 50%;
				transform: translate(-50%, -50%);
				height: 65%;
				width: 65%;
				border-radius: 50%;
				transition: 0.3s;
			}
		}

		&.disabled {
			.checkmark {
				border-color: #b7c2cd !important;

				&::after {
					background-color: #b7c2cd !important;
				}
			}
		}
	}
</style>
