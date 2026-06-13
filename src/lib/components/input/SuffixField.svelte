<script lang="ts">
	import { createEventDispatcher } from 'svelte';
	import Clicker from '../clicker/Clicker.svelte';
	import ShowHidden from '../ShowHidden.svelte';

	interface Props {
		suffixOpacity?: string;
		suffixIcon?: string;
		suffixText?: string;
		suffixTextColor?: string;
		suffixBold?: boolean;
		withClick?: boolean;
		children?: import('svelte').Snippet;
	}

	let {
		suffixOpacity = '1',
		suffixIcon = '',
		suffixText = '',
		suffixTextColor = '#03213E',
		suffixBold = true,
		withClick = false,
		children
	}: Props = $props();

	let widthSuffix: number = $state(0);

	const dispatch = createEventDispatcher();

	const onClick = () => dispatch('Click');
</script>

<div class="suffix-customize" style="--padding-right:{widthSuffix};">
	{@render children?.()}

	<div class="suffix-wrap" style="--suffix-opacity:{suffixOpacity}" bind:offsetWidth={widthSuffix}>
		<Clicker replaceClick={withClick} on:Click={onClick}>
			<ShowHidden isShow={suffixIcon !== ''}>
				<img src={suffixIcon} alt="suffix" />
			</ShowHidden>

			<ShowHidden isShow={suffixIcon === '' && suffixText !== ''}>
				<span
					class="suffix-text"
					class:text-bold={suffixBold}
					style="--suffix-text-color:{suffixTextColor};"
				>
					{suffixText}
				</span>
			</ShowHidden>
		</Clicker>
	</div>
</div>

<style lang="less">
	* {
		margin: 0;
		padding: 0;
		-webkit-box-sizing: border-box;
		-moz-box-sizing: border-box;
		box-sizing: border-box;
	}

	.suffix-customize {
		position: relative;
		display: flex;
		flex-grow: 1;

		& :global(input),
		& :global(textarea) {
			padding-right: calc(var(--padding-right) * 1px) !important;
		}
	}

	.suffix-wrap {
		position: absolute;
		padding: 12px 10px 12px 5px;
		top: 0;
		right: 0;
		opacity: var(--suffix-opacity);

		img {
			display: block;
			width: 1.2em;
			height: 1.2em;
		}
	}

	.suffix-text {
		color: var(--suffix-text-color);
		font-size: 16px;
		font-style: normal;
		font-weight: 400;
	}

	.text-bold {
		font-weight: 700 !important;
	}
</style>
