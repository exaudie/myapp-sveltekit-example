<script lang="ts">
	import ShowHidden from '#lib/components/ShowHidden.svelte';
	import NavButton from '#lib/components/tabs/NavButton.svelte';
	import VerticalSpace from '#lib/components/VerticalSpace.svelte';
	import type { NavItemType, NavType } from '#lib/types/NavButtonType.ts';
	import { onMount } from 'svelte';
	import PagingInHelper from './(components)/PagingInHelper.svelte';
	import PagingOutHelper from './(components)/PagingOutHelper.svelte';

	let navHelper: NavType = $state({ active: 1, items: [] });

	const dataList = Array.from({ length: 38 }, (_, idx) => {
		const numRow: number = idx + 1;

		let column = new Map<string, any>();

		for (let i = 1; i <= 10; i++) {
			column.set(`field${i}`, `row${numRow} col${i} `);
		}

		return Object.fromEntries(column);
	});

	const tabItems = [
		{ label: 'PagingInHelper', value: 1 },
		{ label: 'PagingOutHelper', value: 2 },
		{ label: 'NavPaging1', value: 3 },
		{ label: 'NavPaging2', value: 4 }
	];

	onMount(() => {
		navHelper.items = tabItems as NavItemType[];
	});
</script>

<NavButton bind:navHelper isFitLabel={true} gap="1em" />

<VerticalSpace height="1em" />

<ShowHidden isShow={navHelper.active === 1}>
	<PagingInHelper {dataList} />
</ShowHidden>

<ShowHidden isShow={navHelper.active === 2}>
	<PagingOutHelper {dataList} />
</ShowHidden>
