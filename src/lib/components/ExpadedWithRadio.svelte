<script lang="ts">
	import type { Snippet } from 'svelte';

	interface ExpadedWithRadio {
		id?: string;
		name?: string;
		value?: string;
		checked?: boolean;
		group?: string;
		panel?: Snippet;
		content?: Snippet;
	}

	let {
		id,
		name,
		value,
		checked,
		group = $bindable(),
		panel,
		content
	}: ExpadedWithRadio = $props();
</script>

<div class="expanded-item">
	<input type="radio" {id} {name} {value} {checked} bind:group />
	<label for={id}>{@render panel?.()}</label>
	<div class="content-wrap">
		<div class="content">
			{@render content?.()}
		</div>
	</div>
</div>

<style>
	* {
		margin: 0;
		padding: 0;
		-webkit-box-sizing: border-box;
		-moz-box-sizing: border-box;
		box-sizing: border-box;
	}

	.expanded-item {
		display: grid;
		border: 1px solid saddlebrown;
		border-radius: 8px;

		input[type='radio'] {
			display: none;
			position: absolute;
			opacity: 0;
			cursor: pointer;
			height: 0;
			width: 0;
		}

		label {
			cursor: pointer;
		}

		.content-wrap {
			border: 1px solid sandybrown;
			display: grid;
			grid-template-rows: 0fr;
			transition: grid-template-rows 0.3s ease;

			.content {
				min-height: 0;
				overflow: hidden;
			}
		}

		input[type='radio']:checked ~ .content-wrap {
			grid-template-rows: 1fr;
		}
	}
</style>
