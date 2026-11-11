<script lang="ts">
	import GridLayoutThreeColumn from '$lib/components/layout-style/GridLayoutColumn.svelte';
	import Button from '$lib/components/button/Button.svelte';
	import Dialog from '$lib/components/dialog/Dialog.svelte';
	import DialogOutsiteClick from '$lib/components/dialog/DialogOutsiteClick.svelte';

	let isShowDialog: boolean = $state(false);
	let isShowDialogWithOutsite: boolean = $state(false);

	const toggleShowDialog = () => (isShowDialog = !isShowDialog);
	const toggleShowDialogWithOutsite = () => (isShowDialogWithOutsite = !isShowDialogWithOutsite);
</script>

<GridLayoutThreeColumn>
	<Button onClick={toggleShowDialog}>show</Button>

	<Button onClick={toggleShowDialogWithOutsite}>show with outsite</Button>

	<Button onClick={toggleShowDialog}>show</Button>

	<div class="menu-dialog">
		<div class="split">
			<button type="button" popovertarget="men">menu</button>
		</div>
		<div id="men" popover class="menu">menu dialog</div>
	</div>
</GridLayoutThreeColumn>

<Dialog isShow={isShowDialog}>
	<div class="content">
		tanpilan testing bindDialog!=undefined<Button onClick={toggleShowDialog}>close</Button>
	</div>
</Dialog>

<DialogOutsiteClick isShow={isShowDialogWithOutsite} on:ClickOutsite={toggleShowDialogWithOutsite}>
	<div class="content">
		tanpilan testing DialogWithOutsite
		<Button onClick={toggleShowDialogWithOutsite}>close</Button>
	</div>
</DialogOutsiteClick>

<style>
	* {
		margin: 0;
		padding: 0;
		box-sizing: border-box;
	}

	.content {
		background-color: blueviolet;
		width: 300px;
		height: 200px;
	}

	.menu-dialog {
		.split {
			anchor-name: --split;
		}
		.menu {
			inset: auto;
			position-anchor: --split;
			top: anchor(bottom);
			left: anchor(left);
			margin: 4px 0 0;
			padding: 8px;
			outline: none;
			border: 1px solid grey;
		}
	}
</style>
