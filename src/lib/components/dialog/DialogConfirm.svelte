<script lang="ts">
	import { createEventDispatcher } from 'svelte';
	import CloseIcon from '#lib/images/icon/close_icon.svg';
	import Backdrop from '../Backdrop.svelte';
	import ShowHidden from '../ShowHidden.svelte';
	import Dialog from './Dialog.svelte';

	interface Props {
		isShow?: boolean;
		withCloseEsc?: boolean;
		title?: string;
		titleColor?: string;
		desc?: string;
		primaryText?: string;
		primaryBgColor?: string;
		secondaryText?: string;
		secondaryBgColor?: string;
		children?: import('svelte').Snippet;
	}

	let {
		isShow = $bindable(false),
		withCloseEsc = false,
		title = '',
		titleColor = 'var(--text-primary)',
		desc = '',
		primaryText = '',
		primaryBgColor = 'var(--color-primary)',
		secondaryText = '',
		secondaryBgColor = 'var(--color-secondary)',
		children
	}: Props = $props();

	const dispatch = createEventDispatcher();

	const onClose = () => {
		dispatch('Close');

		isShow = false;
	};

	const onCancel = () => {
		dispatch('Cancel');

		isShow = false;
	};

	const onConfirm = () => {
		dispatch('Confirm');

		isShow = false;
	};
</script>

<ShowHidden bind:isShow>
	<Backdrop bind:isShow {withCloseEsc}>
		<div
			class="dialog-customize"
			style="--title-color:{titleColor};
							--primary-bgcolor:{primaryBgColor};
							--secondary-bgcolor:{secondaryBgColor};"
		>
			<Dialog bind:isShow>
				<article>
					<div class="header-title">
						<h3>{title}</h3>

						<button class="close" onclick={onClose}>
							<img src={CloseIcon} alt="close" />
						</button>
					</div>

					<div class="content-dialog">
						<ShowHidden isShow={desc !== ''}><p>{desc}</p></ShowHidden>

						{@render children?.()}
					</div>

					<ShowHidden isShow={primaryText !== '' || secondaryText !== ''}>
						<div class="footer-btn">
							<ShowHidden isShow={secondaryText !== ''}>
								<button onclick={onCancel} class="secondary-btn">{secondaryText}</button>
							</ShowHidden>

							<ShowHidden isShow={primaryText !== ''}>
								<button onclick={onConfirm} class="primary-btn">{primaryText}</button>
							</ShowHidden>
						</div>
					</ShowHidden>
				</article>
			</Dialog>
		</div>
	</Backdrop>
</ShowHidden>

<style lang="less">
	* {
		margin: 0;
		padding: 0;
		-webkit-box-sizing: border-box;
		-moz-box-sizing: border-box;
		box-sizing: border-box;
	}

	button {
		all: unset;
		cursor: pointer;
		color: var(--text-primary);
	}

	.dialog-customize :global(dialog) {
		min-width: 32vw;
		border-radius: 0.4em;
		overflow: hidden;
	}

	.header-title {
		height: 48px;
		display: flex;
		align-items: center;
		padding-left: 1em;
		border-bottom: 1px solid grey;

		h3 {
			flex-grow: 1;
			text-align: center;
			color: var(--title-color);
		}

		button {
			display: flex;
			justify-content: center;
			align-items: center;
			width: 48px;
			height: 48px;
			margin-bottom: 1px;

			&:hover {
				background-color: rgba(237, 240, 243, 0.5);
			}

			img {
				display: block;
				width: 24px;
				height: 24px;
			}
		}
	}

	.content-dialog {
		color: var(--text-secondary);
		min-height: 12vh;
		max-height: 75vh;
		display: flex;
		flex-direction: column;
		justify-content: center;
		overflow: auto;

		p {
			padding: 1em;
		}
	}

	.footer-btn {
		display: flex;
		justify-content: space-between;

		button {
			flex-grow: 1;
			text-align: center;
			height: 48px;
			font-weight: 600;

			&.primary-btn {
				background-color: var(--primary-bgcolor);
				color: white;
			}

			&.secondary-btn {
				background-color: var(--secondary-bgcolor);
			}
		}
	}
</style>
