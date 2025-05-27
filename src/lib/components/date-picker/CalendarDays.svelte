<script lang="ts">
	import type { OnChange } from '$lib/interface/CommonInterface';
	import { onMount } from 'svelte';

	interface Props {
		dateSelected?: Date;
		dateDisplayed?: Date;
		locales?: 'id-ID' | 'en-US';
		labelFormat?: 'long' | 'short' | 'narrow';
		onChange?: OnChange;
	}

	let {
		dateSelected = $bindable(),
		dateDisplayed = $bindable(new Date()),
		locales = 'id-ID',
		labelFormat = 'short',
		onChange
	}: Props = $props();

	let today: Date = new Date();
	let calendar: Date[] = $state([]);

	const genDateCalendar = (p: { idx: number; date: Date }) => {
		const day = new Date(p.date);
		day.setDate(day.getDate() + p.idx);

		return day;
	};

	const setCalendar = (p: { dateDisplayed: Date }): Date[] => {
		const allDates: number[] = [...Array(42).keys()];

		const firstDayMonthDisplayed = new Date(p.dateDisplayed);
		firstDayMonthDisplayed.setDate(1);

		const firstDateOfDayList = new Date(firstDayMonthDisplayed);
		const offsetDays = firstDateOfDayList.getDay();
		firstDateOfDayList.setDate(firstDateOfDayList.getDate() - offsetDays);

		return allDates.map((idx) => genDateCalendar({ idx, date: firstDateOfDayList }));
	};

	const getWeekday = (p: { calendar: Date[] }): string[] => {
		const allDays: number[] = [...Array(7).keys()];
		const dayFormat = Intl.DateTimeFormat(locales, { weekday: labelFormat });

		return allDays.map((idx) => dayFormat.format(p.calendar[idx]));
	};

	const isToday = (p: { today: Date; dateDisplayed: Date; dateItem: Date }) => {
		const isMatchYear: boolean = p.today.getFullYear() === p.dateDisplayed.getFullYear();
		const isMatchMonth: boolean = p.today.getMonth() === p.dateDisplayed.getMonth();

		if (!isMatchYear && !isMatchMonth) return false;

		const isMatchMonthItem = p.today.getMonth() === p.dateItem.getMonth();
		const isMatchDateItem = p.today.getDate() === p.dateItem.getDate();

		return isMatchMonthItem && isMatchDateItem;
	};

	const isMonthDisplayed = (p: { dateDisplayed: Date; dateItem: Date }) => {
		return p.dateDisplayed.getMonth() === p.dateItem.getMonth();
	};

	const isWeekend = (p: { dateDisplayed: Date; dateItem: Date }) => {
		if (!isMonthDisplayed(p)) return false;

		return p.dateItem.getDay() === 0;
	};

	const isSelected = (p: { dateSelected?: Date; dateDisplayed: Date; dateItem: Date }) => {
		if (!p.dateSelected || !isMonthDisplayed(p)) return false;

		const isMatchMonthDisplayed = p.dateDisplayed.getMonth() === p.dateSelected.getMonth();

		return isMatchMonthDisplayed && p.dateSelected.getDate() === p.dateItem.getDate();
	};

	const updateCalendar = (p: { dateDisplayed: Date; dateSelected?: Date }) => {
		if (p.dateSelected) dateDisplayed = p.dateSelected;

		calendar = setCalendar({ dateDisplayed });
	};

	const onClickDate = (dateItem: Date) => {
		dateSelected = dateItem;
		updateCalendar({ dateDisplayed, dateSelected });
		const callBack = { detail: { dateSelected } } as CustomEvent;
		onChange?.(callBack);
	};

	const initCalendar = () => {
		updateCalendar({ dateDisplayed });
	};

	$effect(() => {
		updateCalendar({ dateDisplayed });
	});

	onMount(() => initCalendar());
</script>

<main class="calendar">
	<section class="weekday-label">
		{#each getWeekday({ calendar }) as day, idx}
			<h4 class:weekend={idx === 0}>{day}</h4>
		{/each}
	</section>

	<section class="dates-calendar">
		{#each calendar as dateItem}
			<button
				type="button"
				class:today={isToday({ today, dateDisplayed, dateItem })}
				class:current-month={isMonthDisplayed({ dateDisplayed, dateItem })}
				class:weekend={isWeekend({ dateDisplayed, dateItem })}
				class:selected={isSelected({ dateSelected, dateDisplayed, dateItem })}
				onclick={() => onClickDate(dateItem)}
			>
				<span>{dateItem.getDate()}</span>
			</button>
		{/each}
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

	.calendar {
		width: fit-content;
		display: flex;
		flex-direction: column;
		gap: 8px;

		.weekday-label,
		.dates-calendar {
			display: grid;
			grid-template-columns: repeat(7, 1fr);
			gap: 2px;
		}

		.weekday-label {
			h4 {
				text-align: center;
				vertical-align: middle;
				padding: 2px;

				&.weekend {
					color: red;
				}
			}
		}

		.dates-calendar {
			button {
				all: unset;
				cursor: default;
				background-color: rgba(239, 255, 251, 0.3);
				color: rgb(168, 177, 175);
				border: 1px solid rgba(239, 255, 251, 0.3);
				text-align: center;
				vertical-align: middle;
				border-radius: 4px;
				padding: 4px;

				&.current-month {
					background-color: rgb(239, 253, 251);
					color: black;
				}

				&.weekend {
					color: red;
				}

				&.today {
					border-color: blue;
				}

				&:hover,
				&.selected {
					color: white !important;
					background-color: blue !important;
				}
			}
		}
	}
</style>
