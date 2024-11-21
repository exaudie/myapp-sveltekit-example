<script lang="ts">
	import Backdrop from '../Backdrop.svelte';
	import ShowHidden from '../ShowHidden.svelte';
	import Loading from './Loading.svelte';

	interface Props {
		isShow: boolean;
	}

	let { isShow }: Props = $props();
</script>

<ShowHidden {isShow}>
	<Backdrop isShow={true}>
		<Loading />
	</Backdrop>
</ShowHidden>
