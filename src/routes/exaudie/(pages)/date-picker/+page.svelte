<script lang="ts">
	import CalendarDays from '$lib/components/date-picker/CalendarDays.svelte';
	import CalendarMonths from '$lib/components/date-picker/CalendarMonths.svelte';
	import CalendarYears from '$lib/components/date-picker/CalendarYears.svelte';
	import DatePicker from '$lib/components/date-picker/DatePicker.svelte';
	import DatePickerDialog from '$lib/components/date-picker/DatePickerDialog.svelte';
	import DatePickerField from '$lib/components/date-picker/DatePickerField.svelte';
	import LabelTop from '$lib/components/LabelTop.svelte';
	import GridLayoutThreeColumn from '$lib/components/layout-style/GridLayoutThreeColumn.svelte';

	import moment from 'moment';

	let today: Date = $state(new Date());
	let datePicker: Date | undefined = $state();
	let dateDialogValue: string = $state('');
</script>

<GridLayoutThreeColumn>
	<CalendarDays bind:dateSelected={today} />
	<CalendarMonths bind:dateSelected={today} />
	<CalendarYears bind:dateSelected={today} />

	<CalendarDays bind:dateSelected={today} locales={'en-US'} />
	<CalendarMonths bind:dateSelected={today} />
	<CalendarYears bind:dateSelected={today} />

	<div>
		<DatePicker bind:dateSelected={datePicker} />
		<LabelTop label="value">
			<p>{datePicker ?? ''}</p>
		</LabelTop>
	</div>

	<LabelTop label="date picker field">
		<DatePickerField value="" />
	</LabelTop>

	<div>
		<LabelTop label="date picker">
			<DatePickerDialog bind:value={dateDialogValue}>
				<button type="button"> date Picker</button>
			</DatePickerDialog>
		</LabelTop>

		<LabelTop label="value">
			{dateDialogValue}
		</LabelTop>
	</div>

	<input type="date" placeholder="dd/mm/yyyy" />

	<span>{moment(new Date('2024-02-03')).locale('id').format('DD MMMM YYYY')}</span>
</GridLayoutThreeColumn>
