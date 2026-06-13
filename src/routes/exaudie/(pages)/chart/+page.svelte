<script lang="ts">
	import Chart from 'chart.js/auto';
	import { onMount } from 'svelte';
	import GoogleChartPie from './(components)/GoogleChartPie.svelte';
	import SemiCircleDonutCharts2 from '$lib/components/SemiCircleDonutCharts2.svelte';

	let canvasChart: HTMLCanvasElement;

	onMount(() => {
		const context = canvasChart.getContext('2d');

		if (context)
			new Chart(context, {
				type: 'pie',
				data: { datasets: [{ data: [10, 20] }], labels: ['jan', 'feb'] }
			});
	});
</script>

<SemiCircleDonutCharts2 />

<canvas bind:this={canvasChart} width="400" height="400"></canvas>

<GoogleChartPie />
