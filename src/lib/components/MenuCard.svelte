<script lang="ts">
	import CardWithHover from './card/CardWithHover.svelte';

	interface Props {
		title: string;
		subtitle?: string;
		link?: string;
	}

	let { title, subtitle = '', link = '' }: Props = $props();
</script>

<CardWithHover>
	<a href={link}>
		<div class="container">
			<h4><b>{title}</b></h4>
			<p>{subtitle}</p>
		</div>
	</a>
</CardWithHover>

<style>
	.container {
		padding: 2px 16px;
	}

	a {
		text-decoration: none;
		color: inherit;
	}
</style>
