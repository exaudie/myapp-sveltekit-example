<script lang="ts">
	import type { InputProps } from '$lib/interface/InputPropsInterface';

	let {
		value = $bindable(),
		isError = $bindable(false),
		valueAlign,
		onInput,
		...props
	}: InputProps = $props();
</script>

<input
	bind:value
	class="customize"
	class:error-border={isError}
	style="--value-align:{valueAlign};"
	oninput={onInput}
	{...props}
/>

<style lang="less">
	* {
		margin: 0;
		padding: 0;
		-webkit-box-sizing: border-box;
		-moz-box-sizing: border-box;
		box-sizing: border-box;
		font-family: var(--font-body);
	}

	input {
		&.customize {
			width: 100%;
			background-color: white;
			border: 1px solid rgba(128, 128, 128, 0.5);
			border-radius: 4px;
			padding: 0.7em 1em;

			text-overflow: ellipsis;
			color: var(--text-primary);
			text-align: var(--value-align);
			font-size: 1em;
		}

		&::placeholder {
			color: var(--text-secondary);
			opacity: 1;
		}

		&:focus,
		&:hover {
			outline: none;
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
