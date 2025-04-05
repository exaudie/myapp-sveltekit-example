<script lang="ts">
	import { GoogleCharts } from 'google-charts';
	import { onMount } from 'svelte';

	let pieChart: HTMLDivElement;

	function drawChart() {
		// Standard google charts functionality is available as GoogleCharts.api after load
		const data = GoogleCharts.api.visualization.arrayToDataTable([
			['Chart thing', 'Chart amount'],
			['Lorem ipsum', 60],
			['Dolor sit', 22],
			['Sit amet', 18]
		]);
		const pie_1_chart = new GoogleCharts.api.visualization.PieChart(pieChart);
		pie_1_chart.draw(data, { is3D: true });
	}
	onMount(() => {
		//Load the charts library with a callback
		GoogleCharts.load(drawChart);
	});
</script>

<div bind:this={pieChart}></div>
