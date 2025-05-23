<script lang="ts">
	import {
		Chart,
		type ChartData,
		type ChartOptions,
		type TooltipLabelStyle,
		type TooltipModel
	} from 'chart.js/auto';
	import { onMount } from 'svelte';
	import creditDpkIcon from '$images/credit_dpk_icon.svg';
	import crediLancarIcon from '$images/credit_lancar_icon.svg';
	import creditNplIcon from '$images/credit_npl_icon.svg';

	export let npl: number = 0;
	export let dpk: number = 0;
	export let lancar: number = 0;

	let ctxChart: HTMLCanvasElement;

	const labels: string[] = ['DPK', 'NPL', 'Lancar'];
	const icons: { [key: string]: string } = {
		DPK: creditDpkIcon,
		NPL: creditNplIcon,
		Lancar: crediLancarIcon
	};

	const chartData = (): ChartData<'pie'> => ({
		labels: labels,
		datasets: [
			{
				data: [dpk, npl, lancar],
				backgroundColor: ['#F49300', '#D70C24', '#38BAA7'],
				borderWidth: 1
			}
		]
	});

	const getOrCreateTooltip = (chart: Chart) => {
		let tooltipEl = chart?.canvas?.parentNode?.querySelector('div');

		if (!tooltipEl) {
			tooltipEl = document.createElement('div');
			tooltipEl.className = 'tooltip-frame';
			tooltipEl.style.background = 'rgba(255, 255, 255, 1)';
			tooltipEl.style.borderRadius = '4px';
			tooltipEl.style.color = 'rgba(3, 33, 62, 1)';
			tooltipEl.style.opacity = '1';
			tooltipEl.style.pointerEvents = 'none';
			tooltipEl.style.position = 'absolute';
			tooltipEl.style.transform = 'translate(-50%, -150%)';
			tooltipEl.style.transition = 'all .1s ease';
			tooltipEl.style.boxShadow =
				'0px 2px 4px 0px rgba(96, 97, 112, 0.161), 0px 0px 1px 0px rgba(40, 41, 61, 0.039)';

			var slidingTagLiAfterStyle = document.createElement('style');
			slidingTagLiAfterStyle.innerHTML =
				'* {margin: 0;' +
				'padding: 0;' +
				'box-sizing: border-box;' +
				'-moz-box-sizing: border-box;' +
				'-webkit-box-sizing: border-box;}' +
				'div.tooltip-frame:after {' +
				"content: '';" +
				'position: absolute;' +
				'top: 100%;' +
				'left: 50%;' +
				'margin-left: -5px;' +
				'border-width: 5px;' +
				'border-style: solid;' +
				'border-color: rgba(255, 255, 255, 1) transparent transparent transparent;' +
				'-webkit-filter: drop-shadow(1px 2px 2px rgba(96, 97, 112, 0.3));' +
				'filter: drop-shadow(1px 2px 2px rgba(96, 97, 112, 0.3));';

			document.head.appendChild(slidingTagLiAfterStyle);

			const divContent = document.createElement('div');
			divContent.className = 'content';
			divContent.style.minWidth = '55px';

			tooltipEl.appendChild(divContent);

			chart.canvas.parentNode?.appendChild(tooltipEl);
		}

		return tooltipEl;
	};

	const createPointColor = (p: { icon: string }) => {
		const img = document.createElement('img');
		img.src = p.icon;
		img.style.height = '16px';
		img.style.width = '16px';
		img.style.display = 'block';

		return img;
	};

	const createTipItem = (p: { colors: TooltipLabelStyle; label: string; value: string }) => {
		const pointColor = createPointColor({ icon: icons[p.label] });

		const divItem = document.createElement('div');
		divItem.className = 'item-wrap';
		divItem.style.width = '100%';
		divItem.style.display = 'flex';
		divItem.style.justifyContent = 'start';
		divItem.style.gap = '4px';

		const value = document.createTextNode(p.value);
		const pValue = document.createElement('p');
		pValue.style.color = 'rgba(3, 33, 62, 1)';
		pValue.style.fontSize = '12px';
		pValue.style.lineHeight = '16px';
		pValue.style.fontWeight = '700';
		pValue.style.fontFamily = 'Nunito';
		pValue.appendChild(value);

		const label = document.createTextNode(p.label);
		const pLabel = document.createElement('p');
		pLabel.style.color = 'rgba(102, 120, 138, 1)';
		pLabel.style.fontSize = '12px';
		pLabel.style.lineHeight = '16px';
		pLabel.style.fontWeight = '400';
		pLabel.style.fontFamily = 'Nunito';
		pLabel.appendChild(label);

		const divInfo = document.createElement('div');
		divInfo.style.flexGrow = '1';
		divInfo.style.display = 'flex';
		divInfo.style.flexDirection = 'column';

		divInfo.appendChild(pValue);
		divInfo.appendChild(pLabel);

		divItem.appendChild(pointColor);
		divItem.appendChild(divInfo);

		return divItem;
	};

	const externalTooltip = (context: { chart: Chart; tooltip: TooltipModel<'pie'> }) => {
		const { chart, tooltip } = context;
		const tooltipEl = getOrCreateTooltip(chart);

		if (tooltip.opacity === 0) {
			tooltipEl.style.opacity = '0';
			return;
		}

		const divContent = tooltipEl.querySelector('div.content');

		const divWrap = document.createElement('div');
		divWrap.style.display = 'flex';
		divWrap.style.flexDirection = 'column';
		divWrap.style.gap = '8px';

		(tooltip?.body ?? []).forEach((body, idx) => {
			const colors = tooltip.labelColors[idx];
			const line = body.lines;
			const title = tooltip.title[idx];

			const tipItem = createTipItem({ colors, label: title, value: line[1] });

			divWrap.appendChild(tipItem);
		});

		while (divContent?.firstChild) {
			divContent.firstChild.remove();
		}

		divContent?.appendChild(divWrap);

		const { offsetLeft: positionX, offsetTop: positionY } = chart.canvas;

		tooltipEl.style.opacity = '1';
		tooltipEl.style.left = positionX + tooltip.caretX + 'px';
		tooltipEl.style.top = positionY + tooltip.caretY + 'px';
		tooltipEl.style.padding = '4px';
	};

	const chartOptions = (): ChartOptions<'pie'> => ({
		responsive: true,
		plugins: {
			legend: { display: false },
			tooltip: {
				enabled: false,
				external: externalTooltip,
				callbacks: {
					label(tooltipItems) {
						const label: string = tooltipItems?.dataset?.label ?? '';
						const value: string = tooltipItems?.raw?.toString() + '%';

						return [label, value];
					}
				}
			}
		}
	});

	const initChart = () => {
		const ctx = ctxChart.getContext('2d');

		if (ctx) {
			new Chart(ctx, {
				type: 'pie',
				data: chartData(),
				options: chartOptions()
			});
		}
	};

	onMount(() => initChart());
</script>

<div class="chart-wrap">
	<canvas bind:this={ctxChart}></canvas>
</div>

<style>
	* {
		margin: 0;
		padding: 0;
		box-sizing: border-box;
		-moz-box-sizing: border-box;
		-webkit-box-sizing: border-box;
	}

	canvas {
		max-width: 236px;
		width: 100%;
		max-height: 236px;
		height: 100%;
	}

	.chart-wrap {
		width: 100%;
		display: flex;
		justify-content: center;
	}
</style>
