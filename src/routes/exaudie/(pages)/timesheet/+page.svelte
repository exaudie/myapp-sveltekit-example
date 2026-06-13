<script lang="ts">
	import type { CurrculumVitae } from '$lib/types/CurriculumVitaeType';
	import type { SubmitFunction } from '@sveltejs/kit';
	import { enhance } from '$app/forms';
	import { initCvData } from '../curriculum-vitae/(helpers)/CurriculumVitaeHelpers';
	import Button from '$lib/components/button/Button.svelte';
	import DialogViewPdf from '$lib/components/dialog/DialogViewPdf.svelte';
	import LoadingDialog from '$lib/components/loading/LoadingDialog.svelte';
	import LogoAvows from '../../../../assets/avows_logo.png';
	import type { DailyActivityType, TimesheetType } from '$lib/types/TimesheetType';
	import { onMount } from 'svelte';

	let timesheetData: TimesheetType = $state({});
	let generatePdfForm: HTMLFormElement | undefined = $state(undefined);
	let isLoading: boolean = $state(false);
	let isDownload: boolean = $state(false);
	let isShowPdfDialog: boolean = $state(false);
	let offsetWidthLogo: number = $state(0);
	let offsetHeightLogo: number = $state(0);
	let sourcePdf: string = $state('');

	const onePoint: number = 0.74999943307122; // equals 1px
	const devicePixelRatio: number = 96;
	const togglePdfDialog = () => (isShowPdfDialog = !isShowPdfDialog);

	const onGenerate = () => {
		isDownload = false;
		generatePdfForm?.requestSubmit();
	};

	const parseGenPdf = (response: any) => {
		if (!response.success) {
			return;
		}

		if (isDownload) {
			const srcPdf = response?.data?.genCv ?? '';
			// downloadPdf({ fileName: fileNamePdf, src: srcPdf });
			isDownload = false;

			return;
		}

		sourcePdf = response?.data?.genCv ?? '';
		togglePdfDialog();
	};

	const generatePdfEnhance: SubmitFunction = ({ formData }) => {
		isLoading = true;
		formData.append('cvData', btoa(JSON.stringify(timesheetData)));

		return async ({ result }) => {
			console.log('result', result);

			isLoading = false;
			switch (result.type) {
				case 'success':
					const resultData = result.data;

					parseGenPdf(resultData);
					break;
				default:
			}
		};
	};

	const setNolPrefix = (value: number) => (value <= 9 ? `0${value}` : `${value}`);

	onMount(() => {
		const mounth = new Date('2025-05-01 00:00');
		const firstDay = 1;
		const nextMonth = new Date(new Date(mounth).setMonth(mounth.getMonth() + 1));
		const lastDay = new Date(new Date(nextMonth).setDate(nextMonth.getDate() - 1)).getDate();

		let activity: DailyActivityType[] = [];

		for (let d = firstDay; d <= lastDay; d++) {
			const tanggal: string = `${setNolPrefix(d)}/${setNolPrefix(mounth.getMonth() + 1)}/${mounth.getFullYear()}`;
			activity = [...activity, ...[{ tanggal: tanggal, activity: 'activitas' }]];
		}

		timesheetData.dailyActivity = activity;
	});
</script>

<form
	bind:this={generatePdfForm}
	method="post"
	action="?/generatePdf"
	use:enhance={generatePdfEnhance}
></form>

<LoadingDialog bind:isShow={isLoading} />
<DialogViewPdf bind:isShow={isShowPdfDialog} {sourcePdf} />

<main>
	<section class="logo">
		<div class="logo-wrap">
			<img
				src={LogoAvows}
				alt="logo"
				class="logo"
				bind:offsetWidth={offsetWidthLogo}
				bind:offsetHeight={offsetHeightLogo}
			/>
		</div>

		<div class="logo-size-info">
			<p class="logo-width">
				Width:&nbsp;{offsetWidthLogo}px,&nbsp;{offsetWidthLogo *
					onePoint}pt,&nbsp;{offsetWidthLogo / devicePixelRatio}in
			</p>
			<p class="logo-height">
				Height:&nbsp;{offsetHeightLogo}px,&nbsp;{offsetHeightLogo *
					onePoint}pt,&nbsp;{offsetHeightLogo / devicePixelRatio}in
			</p>
		</div>
	</section>

	<Button label="Generate Timesheet" isOutline={true} onClick={onGenerate} />
</main>

<style>
	* {
		margin: 0;
		padding: 0;
		-webkit-box-sizing: border-box;
		-moz-box-sizing: border-box;
		box-sizing: border-box;
	}

	img {
		display: block;

		&.logo {
			width: 1.81in;
			height: auto;
		}
	}

	main {
		display: flex;
		flex-direction: column;
		gap: 32px;
	}

	.logo {
		display: flex;
		gap: 24px;

		.logo-size-info {
			display: flex;
			flex-direction: column;
			gap: 8px;
		}
	}
</style>
