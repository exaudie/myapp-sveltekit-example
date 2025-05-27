<script lang="ts">
	import type { OnChange } from '$lib/interface/CommonInterface';
	import { onMount } from 'svelte';

	interface Props {
		dateSelected?: Date;
		dateDisplayed?: Date;
		locales?: 'id-ID' | 'en-US';
		monthFormat?: 'numeric' | '2-digit' | 'long' | 'short' | 'narrow';
		onChange?: OnChange;
	}

	let {
		dateSelected = $bindable(),
		dateDisplayed = $bindable(new Date()),
		locales = 'id-ID',
		monthFormat = 'short',
		onChange
	}: Props = $props();

	let today: Date = new Date();
	let calendar: Date[] = $state([]);

	const mf = Intl.DateTimeFormat(locales, { month: monthFormat });

	const genMonthCalendar = (p: { idx: number; date: Date }) => {
		const date = new Date(p.date.getFullYear(), p.date.getMonth(), 1, 0, 0, 0, 0);
		date.setMonth(p.idx - 2);

		return date;
	};

	const setCalendar = (p: { dateDisplayed: Date }): Date[] => {
		const allMonths: number[] = [...Array(16).keys()];

		return allMonths.map((idx) => genMonthCalendar({ idx, date: p.dateDisplayed }));
	};

	const isToday = (p: { today: Date; monthItem: Date }) => {
		const isMatchYear: boolean = p.today.getFullYear() === p.monthItem.getFullYear();
		const isMatchMonth = p.today.getMonth() === p.monthItem.getMonth();

		return isMatchYear && isMatchMonth;
	};

	const isYearDisplayed = (p: { dateDisplayed: Date; monthItem: Date }) => {
		return p.dateDisplayed.getFullYear() === p.monthItem.getFullYear();
	};

	const isSelected = (p: { dateSelected?: Date; dateDisplayed: Date; monthItem: Date }) => {
		if (!p.dateSelected || !isYearDisplayed(p)) return false;

		return p.dateSelected.getMonth() === p.monthItem.getMonth();
	};

	const updateCalendar = (p: { dateDisplayed: Date; dateSelected?: Date }) => {
		if (p.dateSelected) dateDisplayed = p.dateSelected;

		calendar = setCalendar({ dateDisplayed });
	};

	const onClickMonth = (monthItem: Date) => {
		let date: Date = new Date();

		if (dateSelected) date = new Date(dateSelected);

		date.setFullYear(monthItem.getFullYear());
		date.setMonth(monthItem.getMonth());

		if (date.getMonth() > monthItem.getMonth()) date.setDate(0);

		dateSelected = date;
		updateCalendar({ dateDisplayed, dateSelected });

		const callBack = { detail: { dateSelected } } as CustomEvent;
		onChange?.(callBack);
	};

	const initCalendar = () => updateCalendar({ dateDisplayed });

	$effect(() => updateCalendar({ dateDisplayed }));

	onMount(() => initCalendar());
</script>

<main class="calendar">
	{#each calendar as monthItem}
		<button
			type="button"
			class:today={isToday({ today, monthItem })}
			class:current-year={isYearDisplayed({ dateDisplayed, monthItem })}
			class:selected={isSelected({ dateSelected, dateDisplayed, monthItem })}
			onclick={() => onClickMonth(monthItem)}
		>
			<span>{mf.format(monthItem)}</span>
		</button>
	{/each}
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
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 2px;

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

			&.current-year {
				background-color: rgb(239, 253, 251);
				color: black;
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
</style>
