<script lang="ts">
	import InputText from '$lib/components/input/InputText.svelte';
	import LabelTop from '$lib/components/LabelTop.svelte';
	import GridLayoutThreeColumn from '$lib/components/layout-style/GridLayoutThreeColumn.svelte';
	import VerticalSpace from '$lib/components/VerticalSpace.svelte';
	import { getIsoFormDate, parseToDate } from '$lib/helpers/DateFormaterMoment';

	const toDay = new Date();

	let dateStringValue: string = $state(getIsoFormDate({ date: toDay }));
</script>

<LabelTop label="Date Input String">
	<InputText bind:value={dateStringValue} placeholder="Enter a date string" />
</LabelTop>

<VerticalSpace height="32px" />

<GridLayoutThreeColumn>
	<LabelTop label="toDay">
		<p>{toDay}</p>
	</LabelTop>

	<LabelTop label="Date from parseToDate">
		<p>{parseToDate(dateStringValue)}</p>
	</LabelTop>

	<LabelTop label="Date UTC Iso">
		<p>{getIsoFormDate({ date: new Date(toDay.toLocaleString('en-US', { timeZone: 'UTC' })) })}</p>
	</LabelTop>

	<LabelTop label={`parseToDate "2025-02-05T00:00:00.000Z"`}>
		<p>{parseToDate('2025-02-05T00:00:00.000Z')}</p>
	</LabelTop>

	<LabelTop label={`parseToDate "2025-02-05"`}>
		<p>{parseToDate('2025-02-05')}</p>
	</LabelTop>

	<LabelTop label={`parseToDate "2025-02-05 00:00:00"`}>
		<p>{parseToDate('2025-02-05 00:00:00')}</p>
	</LabelTop>

	<LabelTop label={`Date.parse "2025-02-05 00:00:00"`}>
		<p>{Date.parse('2025-02-05 00:00:00')}</p>
	</LabelTop>
</GridLayoutThreeColumn>
