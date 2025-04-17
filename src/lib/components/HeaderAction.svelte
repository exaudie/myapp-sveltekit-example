<script lang="ts">
	import { createEventDispatcher } from 'svelte';
	import ShowHidden from './ShowHidden.svelte';
	import ButtonIcon from './button/ButtonIcon.svelte';

	interface Props {
		title: string;
		titleSize?: string;
		titleColor?: string;
		actBtnLabel?: string;
		actBtnIcon?: string;
	}

	let {
		title,
		titleSize = '1em',
		titleColor = 'var(--text-primary)',
		actBtnLabel = '',
		actBtnIcon = ''
	}: Props = $props();

	const dispatch = createEventDispatcher();

	const onActClick = () => dispatch('ActClick');
</script>

<section>
	<h3
		style="--title-size:{titleSize};
          --title-color:{titleColor};"
	>
		{title}
	</h3>

	<ShowHidden isShow={actBtnLabel !== '' || actBtnIcon !== ''}>
		<div class="btn-action">
			<ButtonIcon
				theme="danger"
				isOutline={true}
				icon={actBtnIcon}
				label={actBtnLabel}
				onClick={onActClick}
			/>
		</div>
	</ShowHidden>
</section>

<style>
	* {
		margin: 0;
		padding: 0;
		-webkit-box-sizing: border-box;
		-moz-box-sizing: border-box;
		box-sizing: border-box;
	}

	section {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 1em;
	}

	h3 {
		flex-grow: 1;
		font-size: var(--title-size);
		color: var(--title-color);
	}

	.btn-action :global(button) {
		padding: 0.2em 1em;
	}
</style>
