<script lang="ts">
	import { run } from 'svelte/legacy';

	import { createEventDispatcher } from 'svelte';
	import ShowHidden from '../ShowHidden.svelte';
	import TakePhotoCamera from '../camera/TakePhotoCamera.svelte';
	import TakePhotoPreview from '../camera/TakePhotoPreview.svelte';
	import DialogConfirm from './DialogConfirm.svelte';

	interface Props {
		isShow?: boolean;
	}

	let { isShow = $bindable(false) }: Props = $props();

	let imageSrc: string = $state('');

	const dispatch = createEventDispatcher();

	const onClose = () => {
		dispatch('Close');

		isShow = false;
	};

	const onCapture = (val: CustomEvent) => (imageSrc = val.detail.image);

	const onSave = () => {
		dispatch('Save', { image: imageSrc });

		clearImageSrc();
		isShow = false;
	};

	const clearImageSrc = () => (imageSrc = '');

	run(() => {
		if (!isShow) clearImageSrc();
	});
</script>

<DialogConfirm bind:isShow title="Camera">
	<ShowHidden isShow={imageSrc == ''}>
		<TakePhotoCamera on:Close={onClose} on:Capture={onCapture} />
	</ShowHidden>

	<ShowHidden isShow={imageSrc !== ''}>
		<TakePhotoPreview bind:imageSrc on:Save={onSave} />
	</ShowHidden>
</DialogConfirm>
