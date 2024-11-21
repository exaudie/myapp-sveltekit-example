<script lang="ts">
	interface Props {
		height: string | '8px';
	}

	let { height }: Props = $props();
</script>

<div style="--height: {height};"></div>

<style>
	* {
		margin: 0;
		padding: 0;
		-webkit-box-sizing: border-box;
		-moz-box-sizing: border-box;
		box-sizing: border-box;
	}

	div {
		display: block;
		height: var(--height);
	}
</style>
