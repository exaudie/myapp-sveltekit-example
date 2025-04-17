<script lang="ts">
	import { toastNotify } from '$lib/stores/ToastNotifyStore';
	import Button from '$lib/components/button/Button.svelte';
	import GridLayoutThreeColumn from '$lib/components/layout-style/GridLayoutThreeColumn.svelte';

	const onSuccess = () => toastNotify.success({ message: 'Toast success' });

	const onError = () => toastNotify.error({ message: 'Toast error' });

	const onInfo = () => toastNotify.info({ message: 'Toast info' });
</script>

<GridLayoutThreeColumn>
	<Button onClick={onSuccess}>Toast Success</Button>

	<Button onClick={onError}>Toast Error</Button>

	<Button onClick={onInfo}>Toast Info</Button>
</GridLayoutThreeColumn>
