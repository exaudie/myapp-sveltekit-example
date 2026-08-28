<script lang="ts">
	import type { Snippet } from 'svelte';
	import ShowHidden from './ShowHidden.svelte';

	interface Props {
		label: string;
		labelColor?: string;
		labelAlign?: 'start' | 'end' | 'center';
		labelSize?: string;
		forId?: string | null;
		isBold?: boolean;
		children?: Snippet;
	}

	let {
		label,
		labelColor = 'var(--text-secondary)',
		labelAlign = 'start',
		labelSize = '1em',
		forId = null,
		isBold = false,
		children
	}: Props = $props();
</script>

<div
	class="label-wrap"
	class:text-bold={isBold}
	class:text-regular={!isBold}
	style="--label-color:{labelColor};
					--label-align:{labelAlign};
					--label-size:{labelSize};"
>
	<ShowHidden isShow={(forId ?? '') !== ''}>
		<label for={forId} class="label">{label}</label>
	</ShowHidden>

	<ShowHidden isShow={(forId ?? '') === ''}>
		<p class="label">{label}</p>
	</ShowHidden>

	{@render children?.()}
</div>

<style>
	* {
		margin: 0;
		padding: 0;
		-webkit-box-sizing: border-box;
		-moz-box-sizing: border-box;
		box-sizing: border-box;
	}

	.label-wrap {
		display: grid;
		gap: 2px;

		.label {
			box-sizing: border-box;
			flex-grow: 1;
			display: grid;
			gap: 0.2em;
			color: var(--label-color);
			text-align: var(--label-align);
			font-size: var(--label-size);
		}

		&.text-bold {
			font-weight: 700;
		}

		&.text-regular {
			font-weight: 400;
		}
	}
</style>
