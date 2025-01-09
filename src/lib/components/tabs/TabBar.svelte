<script lang="ts">
	import type TabBarHelper from '$lib/components/tabs/TabBarHelper';
	import type { OnClick } from '$lib/interface/CommonInterface';
	import type { Snippet } from 'svelte';
	/**
	 *  cannot implement on svelte 5(five)
	 */
	interface Props {
		navHelper: TabBarHelper;
		isAutoNav?: boolean;
		children?: Snippet;
		onTabClick?: OnClick;
	}

	let { navHelper = $bindable(), isAutoNav = true, children, onTabClick }: Props = $props();

	const onTabClickDelegate = (value: number) => {
		const callBack = { detail: { value } } as CustomEvent;
		onTabClick?.(callBack);
		if (isAutoNav) navHelper.setActive = value;
	};
</script>

<div class="tab-nav-wrap">
	<div class="tab-button">
		{#each navHelper.getItems as item}
			{@const isEnabled = item?.enabled ?? true}
			<button
				class:disabled={!isEnabled}
				class:item-selected={item.value == navHelper.getActive}
				onclick={() => (isEnabled ? onTabClickDelegate(item.value) : null)}
			>
				{item.label}
			</button>
		{/each}
	</div>

	<div class="tab-page">
		{@render children?.()}
	</div>
</div>

<style lang="less">
	* {
		margin: 0;
		padding: 0;
		box-sizing: border-box;
		-moz-box-sizing: border-box;
		-webkit-box-sizing: border-box;
	}

	.tab-nav-wrap {
		height: 100%;
		display: grid;
		grid-template-rows: auto 1fr;
		gap: 1em;
	}

	.tab-button {
		display: flex;
		gap: 4px;

		button {
			all: unset;
			cursor: pointer;
			flex-grow: 1;
			text-align: center;
			padding: 12px 16px;
			color: var(--text-secondary);
			border-bottom: 1px solid rgba(128, 128, 128, 0.5);
		}

		button:hover {
			background-color: rgba(128, 128, 128, 0.05);
		}

		.item-selected {
			font-weight: 700;
			color: var(--text-primary);
			border-bottom: 2px solid rgba(0, 0, 255, 0.5);
		}

		// .disabled,
		// .disabled :hover {
		// 	cursor: default;
		// 	color: rgba(128, 128, 128, 0.3) !important;
		// }
	}

	.tab-page {
		padding: 1em;
		background-color: white;
		border-radius: 4px;
		overflow-y: auto;
	}
</style>
