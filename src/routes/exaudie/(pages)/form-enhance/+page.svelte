<script lang="ts">
	import type { NavTabType } from '$lib/components/tabs/NavTabType';
	import type { TabItemType } from '$lib/components/tabs/TabItemType';
	import type { PageData } from './$types';
	import ShowHidden from '$lib/components/ShowHidden.svelte';
	import TabBarSv5 from '$lib/components/tabs/TabBarSv5.svelte';
	import Form1 from './(components)/Form1.svelte';
	import Form2 from './(components)/Form2.svelte';
	import Form3 from './(components)/Form3.svelte';

	interface Props {
		data: PageData;
	}

	let { data }: Props = $props();

	const items: TabItemType[] = [
		{ label: 'Form Basic', value: 1 },
		{ label: 'Form Validation', value: 2 },
		{ label: 'Form Enhance', value: 3 }
	];

	let navHelper: NavTabType = $state({ items: items, active: items[0].value });

	const { dataLoad } = data;
</script>

<TabBarSv5 bind:navData={navHelper}>
	<ShowHidden isShow={navHelper.active === 1}>
		<Form1 />
	</ShowHidden>

	<ShowHidden isShow={navHelper.active === 2}>
		<Form2 />
	</ShowHidden>

	<ShowHidden isShow={navHelper.active === 3}>
		<Form3 data={dataLoad?.data} />
	</ShowHidden>
</TabBarSv5>

<style>
	/* Extra small devices (phones, 600px and down) */
	@media only screen and (max-width: 600px) {
	}

	/* Small devices (portrait tablets and large phones, 600px and up) */
	@media only screen and (min-width: 600px) {
	}

	/* Medium devices (landscape tablets, 768px and up) */
	@media only screen and (min-width: 768px) {
	}

	/* Large devices (laptops/desktops, 992px and up) */
	@media only screen and (min-width: 992px) {
	}

	/* Extra large devices (large laptops and desktops, 1200px and up) */
	@media only screen and (min-width: 1200px) {
	}
</style>
