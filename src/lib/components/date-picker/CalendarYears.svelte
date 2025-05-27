<script lang="ts">
	import type { OnChange, OnRefresh } from '$lib/interface/CommonInterface';
	import { onMount } from 'svelte';

	interface Props {
		dateSelected?: Date;
		dateDisplayed?: Date;
		locales?: 'id-ID' | 'en-US';
		yearFormat?: 'numeric' | '2-digit';
		onRefresh?: OnRefresh;
		onChange?: OnChange;
	}

	let {
		dateSelected = $bindable(),
		dateDisplayed = $bindable(new Date()),
		locales = 'id-ID',
		yearFormat = 'numeric',
		onRefresh,
		onChange
	}: Props = $props();

	let today: Date = new Date();
	let calendar: Date[] = $state([]);

	const yf = Intl.DateTimeFormat(locales, { year: yearFormat });

	const genYearCalendar = (p: { idx: number; date: Date }) => {
		const year = new Date(p.date);
		year.setFullYear(year.getFullYear() + p.idx);

		return year;
	};

	const getFirstYearList = (p: { dateDisplayed: Date }) => {
		const firstYearList = new Date(p.dateDisplayed);
		const offsetYear: number = dateDisplayed.getFullYear() % 10;
		firstYearList.setFullYear(firstYearList.getFullYear() - offsetYear - 3);

		return firstYearList;
	};

	const setCalendar = (p: { dateDisplayed: Date }): Date[] => {
		const allYears: number[] = [...Array(16).keys()];
		const firstYearList = getFirstYearList(p);

		return allYears.map((idx) => genYearCalendar({ idx, date: firstYearList }));
	};

	const isToday = (p: { today: Date; yearItem: Date }) => {
		return p.today.getFullYear() === p.yearItem.getFullYear();
	};

	const getRangeItemYear = (p: { idx: number; date: Date }) => {
		const year = new Date(p.date);
		year.setFullYear(p.date.getFullYear() + p.idx + 3);

		return year.getFullYear();
	};

	const getRangeYear = (p: { dateDisplayed: Date }) => {
		const topTenYears: number[] = [...Array(10).keys()];
		const firstYearList = getFirstYearList(p);

		return topTenYears.map((idx) => getRangeItemYear({ idx, date: firstYearList }));
	};

	const isInRangeDisplayed = (p: { dateDisplayed: Date; yearItem: Date }) => {
		const rangeDisplayed = getRangeYear(p);

		return rangeDisplayed.includes(p.yearItem.getFullYear());
	};

	const isSelected = (p: { dateSelected?: Date; dateDisplayed: Date; yearItem: Date }) => {
		if (!p.dateSelected || !isInRangeDisplayed(p)) return false;

		return p.dateSelected.getFullYear() === p.yearItem.getFullYear();
	};

	const setRefresh = (p: { dateDisplayed: Date }) => {
		const rangeYear = getRangeYear(p);
		const rangeDisplayed: string = `${rangeYear[0]} - ${rangeYear[rangeYear.length - 1]}`;
		const callBack = { detail: { rangeDisplayed } } as CustomEvent;
		onRefresh?.(callBack);
	};

	const updateCalendar = (p: { dateDisplayed: Date; dateSelected?: Date }) => {
		if (p.dateSelected) dateDisplayed = p.dateSelected;

		calendar = setCalendar({ dateDisplayed });

		setRefresh(p);
	};

	const onClickYear = (yearItem: Date) => {
		let date: Date = new Date();

		if (dateSelected) date = new Date(dateSelected);

		date.setFullYear(yearItem.getFullYear());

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
	{#each calendar as yearItem}
		<button
			type="button"
			class:today={isToday({ today, yearItem })}
			class:range-year={isInRangeDisplayed({ dateDisplayed, yearItem })}
			class:selected={isSelected({ dateSelected, dateDisplayed, yearItem })}
			onclick={() => onClickYear(yearItem)}
		>
			<span>{yf.format(yearItem)}</span>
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

			&.range-year {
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
