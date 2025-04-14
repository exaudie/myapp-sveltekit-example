<script lang="ts">
	import { setNominalField } from '$helpers/DefaultValue';
	import { onMount } from 'svelte';
	import ShowHidden2 from '$lib/ShowHidden2.svelte';

	export let title: string = '';
	export let subtitle: string = '';
	export let value: number = 0;
	export let prefix: string = '';
	export let suffix: string = '';

	let countValue: HTMLParagraphElement;

	const setToFixed = (p: { end: number; value: number }) => {
		const isToFixed = p.end % 1 !== 0;

		return isToFixed ? p.value?.toFixed(2) : Math.floor(p.value)?.toString();
	};

	const animateValue = (
		obj: HTMLParagraphElement,
		start: number,
		end: number,
		duration: number
	) => {
		let startTimestamp: number | null = null;

		const step = (timestamp: number) => {
			if (!startTimestamp) startTimestamp = timestamp;

			const progress = Math.min((timestamp - startTimestamp) / duration, 1);
			const countUpValue = progress * (end - start) + start;
			const showValue: string = setToFixed({ end, value: countUpValue });

			obj.innerHTML = prefix + setNominalField(showValue) + suffix;

			if (progress < 1) {
				window.requestAnimationFrame(step);
			}
		};

		window.requestAnimationFrame(step);
	};

	onMount(() => {
		if (countValue) animateValue(countValue, 0, value, 800);
	});
</script>

<header>
	<h4>{title}<ShowHidden2 isShow={subtitle !== ''}><span>{subtitle}</span></ShowHidden2></h4>
	<p bind:this={countValue} />
</header>

<style>
	* {
		margin: 0;
		padding: 0;
		box-sizing: border-box;
		-moz-box-sizing: border-box;
		-webkit-box-sizing: border-box;
	}

	header {
		width: 100%;
		display: flex;
		flex-direction: column;
		gap: 12px;
	}

	h4 {
		font-size: 14px;
		font-weight: 700;
		line-height: 24px;
		color: var(--text-primary);
	}

	h4 > span {
		font-size: 12px;
		font-weight: 400;
		line-height: 16px;
		color: var(--text-secondary);
		margin-left: 4px;
	}

	p {
		font-size: 32px;
		font-weight: 700;
		line-height: 40px;
		color: var(--raya-blue);
	}
</style>
