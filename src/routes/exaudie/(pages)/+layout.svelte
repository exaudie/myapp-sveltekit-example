<script lang="ts">
	import { menuItems } from '#lib/constants/ExaudieMenu.ts';
	import { getMenuTitleFromPage } from '#lib/helpers/ExaudieMenuGetter.ts';
	import { page } from '$app/state';
	import NavToBack from '#lib/components/NavToBack.svelte';
	import VerticalSpace from '#lib/components/VerticalSpace.svelte';
	import Card from '#lib/components/card/Card.svelte';
	interface Props {
		children?: import('svelte').Snippet;
	}

	let { children }: Props = $props();

	let innerWidth: number = $state(0);
	let outerWidth: number = $state(0);
	let innerHeight: number = $state(0);
	let outerHeight: number = $state(0);
</script>

<svelte:window bind:innerWidth bind:outerWidth bind:innerHeight bind:outerHeight />

<NavToBack label={getMenuTitleFromPage(menuItems, page.url.pathname)} linkBack="/exaudie" />

<VerticalSpace height="8px" />

<Card>
	<main id="main_content">
		{@render children?.()}
	</main>

	<div class="info-screen">
		<p>innerWidth:<span>{innerWidth}</span></p>
		<p>outerWidth:<span>{outerWidth}</span></p>
		<p>innerHeight:<span>{innerHeight}</span></p>
		<p>outerHeight:<span>{outerHeight}</span></p>
	</div>
</Card>

<style lang="less">
	* {
		margin: 0;
		padding: 0;
		-webkit-box-sizing: border-box;
		-moz-box-sizing: border-box;
		box-sizing: border-box;
	}

	main {
		height: 63vh;
		overflow: auto;
		background-color: rgba(245, 245, 245, 0.3);
		padding: 1em;
		box-sizing: border-box;
	}

	.info-screen {
		display: flex;
		flex-wrap: wrap;
		gap: 0 1em;
		padding: 0 1em;
		color: var(--text-secondary);

		p {
			flex-grow: 1;
		}

		span {
			color: var(--text-primary);
		}
	}
</style>
