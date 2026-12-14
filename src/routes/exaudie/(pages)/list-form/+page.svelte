<script lang="ts">
	import type { PageData, PageProps } from './$types';

	let { data }: PageProps = $props();

	const { products }: PageData = $derived(data);

	console.log('use a', navigator);
</script>

<article>
	{#each products ?? [] as product}
		<div class="product-item">
			<img src={product.imgPath} alt="product display" />
			<p class="title">{product.name}</p>
			<p class="price">{product.price}</p>
		</div>
	{/each}
</article>

<style>
	* {
		margin: 0;
		padding: 0;
		box-sizing: border-box;
		-moz-box-sizing: border-box;
		-webkit-box-sizing: border-box;
	}

	article {
		display: grid;
		grid-template-columns: auto;
		gap: 16px;
	}

	.product-item {
		display: flex;
		flex-direction: column;
		gap: 4px;
		justify-content: center;
		align-items: center;
		border: 1px solid rgba(32, 15, 55, 0.155);
		padding: 8px;
		box-shadow:
			0px 0px 1px rgba(40, 41, 61, 0.04),
			0px 2px 4px rgba(96, 97, 112, 0.16);

		img {
			width: 200px;
			height: 200px;
			display: block;
			contain: content;
		}
	}
</style>
