<script lang="ts">
	import { CalendarEnum } from '$lib/enums/CalendarEnum';
	import { onMount } from 'svelte';
	import ShowHidden from '../ShowHidden.svelte';
	import CalendarDays from './CalendarDays.svelte';
	import CalendarMonths from './CalendarMonths.svelte';
	import CalendarYears from './CalendarYears.svelte';
	import type { OnChange } from '$lib/interface/CommonInterface';

	interface Props {
		dateSelected?: Date;
		locales?: 'id-ID' | 'en-US';
		dateFormat?: Intl.DateTimeFormatOptions;
		onChange?: OnChange;
	}

	let { dateSelected = $bindable(), locales, dateFormat, onChange }: Props = $props();

	let dateDisplayed: Date = $state(new Date());
	let monthDisplayed: Date = $state(new Date());
	let yearDisplayed: Date = $state(new Date());
	let showCalendar: number = $state(CalendarEnum.date);
	let rangeDisplayed: string = $state('');

	const yf = Intl.DateTimeFormat('id-ID', { month: 'short', year: 'numeric' });

	const setMonthYearLabel = (p: { showCalendar: number; dateDisplayed: Date }) => {
		switch (p.showCalendar) {
			case CalendarEnum.date:
				return yf.format(dateDisplayed);

			case CalendarEnum.month:
				return monthDisplayed.getFullYear().toString();

			case CalendarEnum.year:
				return rangeDisplayed;
		}
	};

	const onMonthYear = () => {
		switch (showCalendar) {
			case CalendarEnum.date:
				showCalendar = CalendarEnum.month;

				break;

			case CalendarEnum.month:
				showCalendar = CalendarEnum.year;

				break;

			case CalendarEnum.year:
				break;
		}
	};

	const setDateDisplayed = (act: 'next' | 'prev') => {
		const date = new Date(dateDisplayed);
		const monthNumb: number = dateDisplayed.getMonth();
		const move = act === 'prev' ? monthNumb - 1 : monthNumb + 1;
		date.setMonth(move);
		dateDisplayed = date;
	};

	const setMonthDisplayed = (act: 'next' | 'prev') => {
		const date = new Date(monthDisplayed);
		const yearNumb: number = monthDisplayed.getFullYear();
		const move = act === 'prev' ? yearNumb - 1 : yearNumb + 1;
		date.setFullYear(move);
		monthDisplayed = date;
	};

	const setYearDisplayed = (act: 'next' | 'prev') => {
		const date = new Date(yearDisplayed);
		const yearNumb: number = yearDisplayed.getFullYear();
		const move = act === 'prev' ? yearNumb - 10 : yearNumb + 10;
		date.setFullYear(move);
		yearDisplayed = date;
	};

	const onPrev = () => {
		switch (showCalendar) {
			case CalendarEnum.date:
				setDateDisplayed('prev');
				break;

			case CalendarEnum.month:
				setMonthDisplayed('prev');
				break;

			case CalendarEnum.year:
				setYearDisplayed('prev');
				break;
		}
	};

	const onNext = () => {
		switch (showCalendar) {
			case CalendarEnum.date:
				setDateDisplayed('next');
				break;

			case CalendarEnum.month:
				setMonthDisplayed('next');
				break;

			case CalendarEnum.year:
				setYearDisplayed('next');
				break;
		}
	};

	const onChangeDay = (evn?: CustomEvent) => {
		dateSelected = evn?.detail?.dateSelected;
		onChange?.(evn);
	};

	const onChangeMonth = (evn?: CustomEvent) => {
		showCalendar = CalendarEnum.date;
		const date: Date = evn?.detail?.dateSelected;

		if (!date) return;

		dateDisplayed.setFullYear(date.getFullYear());
		dateDisplayed.setMonth(date.getMonth());
	};

	const onChangeYear = (evn?: CustomEvent) => {
		showCalendar = CalendarEnum.month;
		const date: Date = evn?.detail?.dateSelected;

		if (!date) return;

		monthDisplayed.setFullYear(date.getFullYear());
	};

	onMount(() => {});
</script>

<main class="datepicker">
	<section class="header">
		<button type="button" onclick={onPrev} class="nav-btn" aria-label="Prev">
			<div class="icon">
				<div class="thick-arrow-left"></div>
			</div>
		</button>

		<button type="button" class="monthyear" onclick={onMonthYear}>
			<span>{setMonthYearLabel({ showCalendar, dateDisplayed })}</span>
		</button>

		<button type="button" onclick={onNext} class="nav-btn" aria-label="Next">
			<div class="icon">
				<div class="thick-arrow-right"></div>
			</div>
		</button>
	</section>

	<section class="calendar">
		<ShowHidden isShow={showCalendar === CalendarEnum.date}>
			<CalendarDays
				{locales}
				{dateSelected}
				labelFormat={dateFormat?.weekday ?? 'short'}
				bind:dateDisplayed
				onChange={(evn) => onChangeDay(evn)}
			/>
		</ShowHidden>

		<ShowHidden isShow={showCalendar === CalendarEnum.month}>
			<CalendarMonths
				{locales}
				{dateSelected}
				monthFormat={dateFormat?.month ?? 'short'}
				bind:dateDisplayed={monthDisplayed}
				onChange={(evn) => onChangeMonth(evn)}
			/>
		</ShowHidden>

		<ShowHidden isShow={showCalendar === CalendarEnum.year}>
			<CalendarYears
				{locales}
				{dateSelected}
				yearFormat={dateFormat?.year ?? 'numeric'}
				bind:dateDisplayed={yearDisplayed}
				onRefresh={(evn) => {
					rangeDisplayed = evn?.detail?.rangeDisplayed ?? '';
				}}
				onChange={(evn) => onChangeYear(evn)}
			/>
		</ShowHidden>
	</section>
</main>

<style>
	* {
		margin: 0;
		padding: 0;
		-webkit-box-sizing: border-box;
		-moz-box-sizing: border-box;
		box-sizing: border-box;
	}

	main,
	section {
		display: flex;
		justify-content: center;
		gap: 8px;
	}

	main {
		flex-direction: column;
	}

	button {
		all: unset;
		cursor: pointer;
	}

	.datepicker {
		padding: 0.5em;
		border-radius: 0.3em;
		background-color: rgba(235, 235, 235, 1);
		box-shadow:
			rgba(60, 64, 67, 0.3) 0px 1px 2px 0px,
			rgba(60, 64, 67, 0.15) 0px 1px 3px 1px;
	}

	.datepicker :global(.calendar) {
		flex-grow: 1;
	}

	.header {
		justify-content: space-between;

		.monthyear {
			flex-grow: 1;
			text-align: center;
			border-radius: 0.2em;
			padding: 0.3em 1em;
			background-color: white;
			font-weight: 700;
		}

		.nav-btn {
			background-color: white;
			text-align: center;
			border-radius: 50%;
			padding: 0.5em;
		}
	}

	.icon {
		position: relative;
		width: 1.1em;
		height: 1.1em;
		display: flex;
		justify-content: center;
		align-items: center;
		.thick-arrow-left {
			position: absolute;
			left: 0.3em;
			width: 0.8em;
			height: 0.8em;
			border: 0.2em solid #333;
			border-top: 0;
			border-right: 0;
			transform: rotate(45deg);
		}

		.thick-arrow-right {
			position: absolute;
			right: 0.3em;
			width: 0.8em;
			height: 0.8em;
			border: 0.2em solid #333;
			border-left: 0;
			border-bottom: 0;
			transform: rotate(45deg);
		}
	}
</style>
