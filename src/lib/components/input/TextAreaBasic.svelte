<script lang="ts">
	import type { AreaProps } from '#lib/interface/AreaPropsInterface.ts';

	let {
		value = $bindable(),
		valueAlign = 'start',
		maxHeight = 'none',
		autoHeight = false,
		isError = $bindable(false),
		...props
	}: AreaProps = $props();

	let scrollHeight: number;

	const onKeyup = (e: Event) => {
		if (!autoHeight) return;

		const target = e.target as HTMLElement;
		target.style.height = 'auto';
		scrollHeight = target.scrollHeight;
		target.style.height = `${scrollHeight + 1.4}px`;
	};
</script>

<textarea
	bind:value
	class="customize"
	class:error-border={isError}
	class:auto-height={autoHeight}
	style="--value-align:{valueAlign};
				--max-height:{maxHeight};"
	onkeyup={onKeyup}
	{...props}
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
