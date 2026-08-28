<script lang="ts">
	import type { CheckBoxItemType } from './CheckBoxItemType';

	interface Props {
		items: CheckBoxItemType[];
		values: string[];
		width?: string;
		minWidthItem?: string;
	}

	let { items, values = $bindable([]), width = 'auto', minWidthItem = '200px' }: Props = $props();
</script>

<article
	style="--width:{width};
        --min-width-item:{minWidthItem};"
>
	{#each items as item, idx}
		{@const id = (item?.label ?? '').toLowerCase().replaceAll(' ', '')}
		<label>
			<input
				type="checkbox"
				id={`${id}${idx}`}
				name="check{id}"
				value={item.value}
				bind:group={values}
			/>
			<span>{item?.label ?? ''}</span>
		</label>
	{/each}
</article>

<style>
	* {
		margin: 0;
		padding: 0;
		-webkit-box-sizing: border-box;
		-moz-box-sizing: border-box;
		box-sizing: border-box;
		font-family: var(--font-body);
	}

	article {
		width: var(--width);
		overflow: auto;
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(var(--min-width-item), 1fr));
		gap: 8px;

		label {
			display: flex;
			gap: 8px;
			justify-content: start;
			align-items: center;
			cursor: pointer;
		}
	}
</style>
