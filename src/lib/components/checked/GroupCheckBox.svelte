<script lang="ts">
	import type { CheckBoxItemType } from './CheckBoxItemType';

	interface Props {
		items: CheckBoxItemType[];
		values: string[];
		isWrap?: boolean;
		direction?: 'column' | 'row';
		maxWidthItem?: string;
	}

	let {
		items,
		values = $bindable([]),
		isWrap = false,
		direction = 'row',
		maxWidthItem = '200px'
	}: Props = $props();
</script>

<article
	style="--flex-wrap: {isWrap ? 'wrap' : 'nowrap'}; 
        --flex-direction:{direction};
        --max-width-item:{maxWidthItem};"
>
	{#each items as item}
		{@const id = (item?.label ?? '').toLowerCase().replaceAll(' ', '')}
		<section>
			<input type="checkbox" bind:group={values} value={item.value} name="check{id}" {id} />
			<label for={id}>{item?.label ?? ''}</label>
		</section>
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

	article,
	section {
		display: flex;
		gap: 8px;
	}

	article {
		overflow: auto;
		flex-wrap: var(--flex-wrap);
		flex-direction: var(--flex-direction);

		section {
			justify-content: start;
			align-items: center;

			input,
			label {
				cursor: pointer;
				width: max-content;
				max-width: var(--max-width-item);
			}
		}
	}
</style>
