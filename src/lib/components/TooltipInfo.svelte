<script lang="ts">
	import OutsiteClicker from './clicker/OutsiteClicker.svelte';
	import OutsiteClicker2 from './clicker/OutsiteClicker2.svelte';
	import ShowHidden from './ShowHidden.svelte';

	export let text: string = '';
	export let isShow: boolean = false;

	let tooltip: HTMLDivElement;
	let offsetWidth: number = 0;
	let offsetHeight: number = 0;
	let windowHeight: number = 0;
	let windowWidth: number = 0;

	const toggleTooltip = () => (isShow = !isShow);

	const setVPointOptions = () => {
		// 	if (!optionsContent) return;
		// 	const gap: number = 1;
		// 	const selectItemTopPoint: number = selectItem?.getBoundingClientRect()?.top ?? 0;
		// 	const selectItemBottomPoint: number = selectItem?.getBoundingClientRect()?.bottom ?? 0;
		// 	const optionsContentHeight: number = optionsContent?.clientHeight ?? 0;
		// 	if (selectItemTopPoint > windowHeight || selectItemBottomPoint < 0) {
		// 		isShowOptionsContent = false;
		// 		return;
		// 	}
		// 	if (windowHeight - selectItemTopPoint < optionsContentHeight) {
		// 		optionsContent.style.top = `auto`;
		// 		optionsContent.style.bottom = `${windowHeight - selectItemTopPoint + gap}px`;
		// 		return;
		// 	}
		// 	optionsContent.style.top = `${selectItemBottomPoint + gap}px`;
		// 	optionsContent.style.bottom = `auto`;
	};

	const setHPointOptions = () => {
		// if (!optionsContent) return;
		// const optionsContentWidth = optionsContent?.clientWidth ?? 0;
		// const selectItemLeft = selectItem?.getBoundingClientRect()?.left ?? 0;
		// const selectItemRight = selectItem?.getBoundingClientRect()?.right ?? 0;
		// if (windowWidth - selectItemLeft < optionsContentWidth) {
		// 	optionsContent.style.right = `${windowWidth - selectItemRight}px`;
		// 	optionsContent.style.left = `auto`;
		// 	return;
		// }
		// optionsContent.style.right = `auto`;
		// optionsContent.style.left = `${selectItemLeft}px`;
	};

	const getInfoPosition = () => {
		return 'info-top';
		return 'info-bottom';
		return 'info-left';
		return 'info-right';
	};
</script>

<svelte:window bind:innerHeight={windowHeight} bind:innerWidth={windowWidth} />

<div
	bind:this={tooltip}
	class="tooltip-wrap info-bottom"
	style="--content-height:{offsetHeight};
				--content-width:{offsetWidth};"
>
	<button type="button" on:click={toggleTooltip}>
		<slot />
	</button>

	<ShowHidden {isShow}>
		<div bind:offsetWidth bind:offsetHeight class="tooltip {getInfoPosition()}">
			<OutsiteClicker onOutsite={toggleTooltip}>
				<p class="info">{text}</p>
			</OutsiteClicker>
		</div>
	</ShowHidden>
</div>

<style>
	* {
		margin: 0;
		padding: 0;
		box-sizing: border-box;
		-moz-box-sizing: border-box;
		-webkit-box-sizing: border-box;
	}

	.tooltip-wrap > button {
		all: unset;
		cursor: pointer;
		display: block;
	}

	.tooltip-wrap {
		width: max-content;
		height: max-content;
		position: relative;
	}

	.tooltip-wrap .tooltip {
		position: absolute;
		z-index: 9;
		max-width: 207px;
		width: max-content;
		box-shadow:
			0px 4px 8px 0px rgba(96, 97, 112, 0.161),
			0px 0px 2px 0px rgba(40, 41, 61, 0.039);
		background-color: transparent;
		border-radius: 8px;
	}

	.tooltip-wrap .tooltip::after {
		content: '';
		position: absolute;
		z-index: 9;
		border-width: 8px;
		border-style: solid;
	}

	.tooltip-wrap .tooltip :global(p.info) {
		text-align: start;
		background-color: #03213e;
		color: #fff;
		padding: 12px;
		border-radius: 8px;
		font-size: 12px;
		font-weight: 400;
		line-height: 16px;
	}

	.tooltip-wrap .info-top.tooltip {
		left: 50%;
		transform: translate(-50%, 0);
		top: calc((var(--content-height) + 10) * -1px);
	}

	.tooltip-wrap .info-top.tooltip::after {
		margin-left: -8px;
		border-color: #03213e transparent transparent transparent;
		top: auto;
		right: auto;
		bottom: -15px;
		left: 50%;
	}

	.tooltip-wrap .info-bottom.tooltip {
		left: 50%;
		transform: translate(-50%, 0);
		top: auto;
		bottom: calc((var(--content-height) + 10) * -1px);
	}

	.tooltip-wrap .info-bottom.tooltip::after {
		margin-left: -8px;
		border-color: transparent transparent #03213e transparent;
		top: -15px;
		right: auto;
		bottom: auto;
		left: 50%;
	}

	.tooltip-wrap .info-left.tooltip {
		top: 50%;
		transform: translate(0, -50%);
		right: auto;
		left: calc((var(--content-width) + 10) * -1px);
	}

	.tooltip-wrap .info-left.tooltip::after {
		margin-top: -8px;
		border-color: transparent transparent transparent #03213e;
		top: 50%;
		right: -15px;
		bottom: auto;
		left: auto;
	}

	.tooltip-wrap .info-right.tooltip {
		top: 50%;
		transform: translate(0, -50%);
		right: calc((var(--content-width) + 10) * -1px);
		left: auto;
	}

	.tooltip-wrap .info-right.tooltip::after {
		margin-top: -8px;
		border-color: transparent #03213e transparent transparent;
		top: 50%;
		right: auto;
		bottom: auto;
		left: -15px;
	}
</style>
