<script lang="ts">
	import { createEventDispatcher } from 'svelte';
	import OutsiteClicker from '../clicker/OutsiteClicker.svelte';
	import Dialog from './Dialog.svelte';
	import Backdrop from '../Backdrop.svelte';

	interface Props {
		isShow: boolean;
		children?: import('svelte').Snippet;
	}

	let { isShow, children }: Props = $props();

	const dispatch = createEventDispatcher();

	const onClickOutsite = () => {
		if (isShow) dispatch('ClickOutsite');
	};
</script>

<Backdrop {isShow}>
	<Dialog isShow={true}>
		<OutsiteClicker on:ClickOutsite={onClickOutsite}>
			{@render children?.()}
		</OutsiteClicker>
	</Dialog>
</Backdrop>
