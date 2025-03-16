<script lang="ts">
	import type { OnClick } from '$lib/interface/CommonInterface';
	import type { ThemeButtonType } from '$lib/types/ThemeButtonType';
	import ShowHidden from '../ShowHidden.svelte';
	import Button from './Button.svelte';

	interface Props {
		type?: HTMLButtonElement['type'];
		label?: string;
		icon: string;
		isOutline?: boolean;
		theme?: ThemeButtonType;
		onClick?: OnClick;
	}

	let {
		type = 'button',
		label = '',
		icon,
		isOutline = false,
		theme = 'primary',
		onClick
	}: Props = $props();
</script>

<Button {type} {isOutline} {theme} {onClick}>
	<article>
		<ShowHidden isShow={icon !== ''}>
			<img src={icon} alt="icon" />
		</ShowHidden>

		<ShowHidden isShow={label !== ''}>
			<span>{label}</span>
		</ShowHidden>
	</article>
</Button>

<style lang="less">
	* {
		margin: 0;
		padding: 0;
		-webkit-box-sizing: border-box;
		-moz-box-sizing: border-box;
		box-sizing: border-box;
	}

	article {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 0.5em;
	}

	img {
		display: block;
		width: 1.2em;
		height: 1.2em;
	}
</style>
