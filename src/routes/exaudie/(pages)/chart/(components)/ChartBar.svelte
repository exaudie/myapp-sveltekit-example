<script lang="ts">
	import { Chart, type ChartData, type ChartOptions } from 'chart.js/auto';
	import { onMount } from 'svelte';

	let ctxChart: HTMLCanvasElement;

	type DataType = { year: string; month: string; value: number };

	const dataC: DataType[] = [
		{ year: '2025', month: 'Januari', value: 5000 },
		{ year: '2025', month: 'Februari', value: 4000 },
		{ year: '2025', month: 'Maret', value: 5000 },
		{ year: '2025', month: 'April', value: 5000 },
		{ year: '2025', month: 'Mei', value: 5000 },
		{ year: '2025', month: 'Juni', value: 5000 },
		{ year: '2025', month: 'Juli', value: 5000 },
		{ year: '2025', month: 'Agustus', value: 8000 },
		{ year: '2025', month: 'September', value: 9000 },
		{ year: '2025', month: 'Oktober', value: 1000 },
		{ year: '2025', month: 'November', value: 2000 },
		{ year: '2025', month: 'Desember', value: 12000 }
	];

	const data: ChartData<'bar', DataType[], unknown> = {
		yLabels: ['0', '250', '500'],
		xLabels: [
			'Januari',
			'Februari',
			'Maret',
			'April',
			'Mei',
			'Juni',
			'Juli',
			'Agustus',
			'September',
			'Oktober',
			'November',
			'Desember'
		],
		datasets: [
			{
				label: 'label data',
				data: dataC,

				backgroundColor: '#F8B893',
				borderRadius: 4
			}
		]
	};

	const options: ChartOptions = {
		responsive: true,
		parsing: { xAxisKey: 'month', yAxisKey: 'value' },
		plugins: {
			legend: { display: false },
			title: { display: false },
			tooltip: {
				backgroundColor: '#FFFFFF',
				titleColor: '#03213E',
				bodyColor: '#66788A',
				displayColors: false,
				callbacks: {
					label(tooltipItems) {
						console.log('label', tooltipItems);

						return tooltipItems.label ;
					},
					title(tooltipItems) {
						console.log('title', tooltipItems);
						return tooltipItems[0].formattedValue;
					}
				}
			}
		},

		scales: { x: { display: false }, y: {} }
	};

	onMount(() => {
		const ctx = ctxChart.getContext('2d');

		if (ctx) new Chart(ctx, { type: 'bar', data, options });
	});
</script>

<canvas bind:this={ctxChart} width="400" height="200"></canvas>
