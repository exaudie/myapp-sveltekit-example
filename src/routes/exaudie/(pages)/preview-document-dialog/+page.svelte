<script lang="ts">
	import PreviewDocDialog from '$lib/components/PreviewDocDialog.svelte';
	import PdfDoc from '$assets/Djp.pdf';
	import Img2 from '$assets/images1.jpeg';
	import Img1 from '$assets/images.jpeg';
	import { onMount } from 'svelte';
	import GridLayoutColumn from '$lib/components/layout-style/GridLayoutColumn.svelte';

	let sourceFile: string = $state('');
	let isshowPreview: boolean = $state(false);

	const toggleShowPreview = () => (isshowPreview = !isshowPreview);

	const onShow = (p: { sourceFile: string }) => {
		sourceFile = p.sourceFile;
		toggleShowPreview();
	};

	onMount(() => {});
</script>

<PreviewDocDialog
	isShow={isshowPreview}
	title="lampiran"
	{sourceFile}
	onBack={toggleShowPreview}
	onDblBack={toggleShowPreview}
/>

<GridLayoutColumn>
	<button type="button" onclick={() => onShow({ sourceFile: Img2 })}>show</button>
	<button type="button" onclick={() => onShow({ sourceFile: Img1 })}>show</button>
	<button type="button" onclick={() => onShow({ sourceFile: PdfDoc })}>show</button>
</GridLayoutColumn>
