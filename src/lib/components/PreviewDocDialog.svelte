<script lang="ts">
	import { portal } from '$lib/helpers/Portal';
	import BackIcon from '$lib/images/icon/arrow_left.svg';
	import DocIcon from '$lib/images/icon/failed_icon.svg';
	import type { OnClick } from '$lib/types/CustomEventType';

	interface PreviewDocDialogProps {
		isShow?: boolean;
		title?: string;
		sourceFile?: string;
		onBack?: OnClick;
		onDblBack?: OnClick;
	}

	let { isShow, title = '', sourceFile = '', onBack, onDblBack }: PreviewDocDialogProps = $props();

	let isImage: boolean = $state(true);
</script>

{#if isShow}
	<div use:portal class="backdrop" role="button" tabindex="0" ondblclick={onDblBack}>
		<div class="container">
			<header>
				<button type="button" class="back" onclick={onBack}>
					<div class="icon-wrap"><img src={BackIcon} alt="back" /></div>
				</button>

				<div class="icon-wrap"><img src={DocIcon} alt="ext" /></div>

				<h4>{title}</h4>
			</header>

			<article>
				{#if !isImage}
					<div class="iframe-wrap">
						<iframe src="{sourceFile}#toolbar=0&navpanes=0" frameborder="0" title="lampiran">
						</iframe>
					</div>
				{/if}

				{#if isImage}
					<img src={sourceFile} alt="doc" onerror={() => (isImage = false)} />
				{/if}
			</article>
		</div>
	</div>
{/if}

<style>
	* {
		margin: 0;
		padding: 0;
		-webkit-box-sizing: border-box;
		-moz-box-sizing: border-box;
		box-sizing: border-box;
	}

	.backdrop {
		position: fixed;
		z-index: 9999;
		top: 0;
		left: 0;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		width: 100%;
		height: 100%;
		background: rgba(0, 0, 0, 0.66);
	}

	.container {
		width: 100%;
		height: 100%;
		display: grid;
		grid-template-rows: 48px 1fr;
		gap: 24px;

		header {
			display: flex;
			gap: 16px;
			align-items: center;
			padding-inline: 24px;
			background-color: rgba(245, 245, 245, 0.4);

			button {
				all: unset;
				cursor: pointer;
				background-color: rgba(245, 245, 245, 0.8);
			}

			.icon-wrap {
				width: 24px;
				height: 24px;
				display: grid;
				place-items: center;

				img {
					display: block;
					width: 100%;
					height: 100%;
				}
			}

			h4 {
				font-size: 16px;
				line-height: 24px;
				font-weight: 400;
				color: #ffffff;
			}
		}

		article {
			display: flex;
			align-items: start;
			justify-content: center;

			img {
				border: 1px solid rgba(248, 248, 255, 0.1);
				border-radius: 4px;
				min-width: 60%;
				min-height: 95%;
				max-width: 90%;
				max-height: 98%;
				aspect-ratio: 4/3;
				object-fit: contain;
			}

			.iframe-wrap {
				width: 70%;
				height: 95%;

				iframe {
					display: block;
					width: 100%;
					height: 100%;
				}
			}
		}
	}

	@media only screen and (max-width: 600px) {
		iframe {
			width: 85% !important;
			height: 80% !important;
		}
	}
</style>
