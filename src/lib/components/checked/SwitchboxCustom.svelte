<script lang="ts">
	import type { OnChange, OnFocus } from '$lib/types/CustomEventType';

	interface SwitchboxProps {
		id?: string;
		name?: string;
		checked?: boolean;
		size?: string;
		readonly?: boolean;
		disabled?: boolean;
		onChange?: OnChange;
	}

	let {
		id,
		name,
		checked = $bindable(false),
		size = '24px',
		readonly,
		disabled,
		onChange
	}: SwitchboxProps = $props();

	const onChangeDelegate = () => onChange?.();
</script>

<label class="checkbox-content__row" class:disabled style="--size:{size};">
	<input
		type="checkbox"
		name={name ?? id}
		{id}
		disabled={disabled || readonly}
		bind:checked
		onclick={()=>{}}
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
		box-sizing: border-box;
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
				background-color: #b06133;

				&::after {
					background-color: #f07126;
					transform: translate(70%, -50%);
				}
			}
		}

		.checkmark {
			position: absolute;
			top: 50%;
			left: 50%;
			transform: translate(-50%, -50%);
			height: 40%;
			width: 100%;
			background-color: #9aa6b2;
			border-radius: 999px;
			transition: 0.3s;

			&::after {
				content: '';
				position: absolute;
				display: block;
				background-color: #ffffff;
				top: 50%;
				transform: translate(0, -50%);
				width: 60%;
				height: 150%;
				border-radius: 50%;
				transition: 0.3s;
			}
		}

		&.disabled {
			.checkmark {
				background-color: #9aa6b2 !important;

				&::after {
					background-color: #b1c0d0 !important;
				}
			}
		}
	}
</style>
