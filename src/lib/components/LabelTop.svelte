<script lang="ts">
	import type { Snippet } from 'svelte';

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

<section>
	<label
		for={forId}
		class="label"
		class:text-bold={isBold}
		class:text-regular={!isBold}
		style="--label-color:{labelColor};
					--label-align:{labelAlign};
					--label-size:{labelSize};"
	>
		<span>{label}</span>
		{@render children?.()}
	</label>
</section>

<style>
	* {
		margin: 0;
		padding: 0;
		-webkit-box-sizing: border-box;
		-moz-box-sizing: border-box;
		box-sizing: border-box;
	}

	label {
		box-sizing: border-box;
		flex-grow: 1;
		display: grid;
		gap: 0.2em;

		span {
			color: var(--label-color);
			text-align: var(--label-align);
			font-size: var(--label-size);
		}
	}
</style>
