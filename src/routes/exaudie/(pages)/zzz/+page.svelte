<script lang="ts">
	import { parseToDate } from '$lib/helpers/DateFormatter';
	import NominalExpand from '$lib/helpers/NominalExpand';
	import moment from 'moment';

	let isStop: boolean = $state(false);
	const initValue: number = 123444555.79;

	const isoToDateUTC = (p: { isoDate: string }) => {
		try {
			const sourceDate = new Date(p.isoDate);
			return new Date(sourceDate.toLocaleString('en-US', { timeZone: 'UTC' }));
		} catch (err) {
			return null;
		}
	};

	const source = '2024-07-18T00:46:08.327Z';
	const sourceDate = new Date(source);
	const dateUtc = new Date(sourceDate.toLocaleString('en-US', { timeZone: 'UTC' }));
	const opt: Intl.DateTimeFormatOptions = {
		year: 'numeric',
		month: 'short',
		day: '2-digit',
		hour: 'numeric',
		minute: 'numeric',
		hourCycle: 'h24',
		hour12: true
	};
	const newFormat = new Intl.DateTimeFormat('default', opt).format(dateUtc);

	const onClick = () => {
		isStop = !isStop;
	};
</script>

<svelte:window
	on:wheel|nonpassive={(e) => {
		if (isStop) e.preventDefault();
	}}
/>

<article>
	<div>
		<h5>tutle</h5>
		<p>Nilai awal : {initValue}</p>
	</div>

	<div>
		<h5>tutle</h5>
		<p>toSparator() : {new NominalExpand(`${initValue}`).addSeparator().value}</p>
	</div>

	<div>
		<h5>tutle</h5>
		<p>source: {source}</p>
	</div>

	<div>
		<h5>tutle</h5>
		<p>sourceDate: {sourceDate}</p>
	</div>

	<div>
		<h5>tutle</h5>
		<p>dateUtc: {dateUtc}</p>
	</div>

	<div>
		<h5>tutle</h5>
		<p>newFormat: {newFormat}</p>
	</div>

	<div>
		<h5>tutle</h5>
		<p>parseToDate: {parseToDate(source)}</p>
	</div>

	<div>
		<h5>tutle</h5>
		<p>isoToDateUTC: {isoToDateUTC({ isoDate: '' })}</p>
	</div>

	<div>
		<h5>tutle</h5>
		<p>moment: {moment(source).format('LLLL')}</p>
	</div>
	<div>
		<h5>tutle</h5>
		<p>moment: {moment(source).format('LLLL')}</p>
	</div>
	<div>
		<h5>tutle</h5>
		<p>moment: {moment(source).format('LLLL')}</p>
	</div>
	<div>
		<h5>tutle</h5>
		<p>moment: {moment(source).format('LLLL')}</p>
	</div>
	<div>
		<h5>tutle</h5>
		<p>moment: {moment(source).format('LLLL')}</p>
	</div>
	<div>
		<h5>tutle</h5>
		<p>moment: {moment(source).format('LLLL')}</p>
	</div>

	<div>
		<h5>tutle</h5>
		<p>moment: {moment(source).format('LLLL')}</p>
		<button type="button" onclick={onClick}>Toggle {isStop ? 'Start' : 'Stop'}</button>
	</div>

	<div>
		<h5>tutle</h5>
		<p>moment: {moment(source).format('LLLL')}</p>
	</div>
	<div>
		<h5>tutle</h5>
		<p>moment: {moment(source).format('LLLL')}</p>
	</div>
	<div>
		<h5>tutle</h5>
		<p>moment: {moment(source).format('LLLL')}</p>
	</div>
	<div>
		<h5>tutle</h5>
		<p>moment: {moment(source).format('LLLL')}</p>
	</div>
	<div>
		<h5>tutle</h5>
		<p>moment: {moment(source).format('LLLL')}</p>
	</div>
	<div>
		<h5>tutle</h5>
		<p>moment: {moment(source).format('LLLL')}</p>
	</div>
	<div>
		<h5>tutle</h5>
		<p>moment: {moment(source).format('LLLL')}</p>
	</div>
	<div>
		<h5>tutle</h5>
		<p>moment: {moment(source).format('LLLL')}</p>
	</div>
	<div>
		<h5>tutle</h5>
		<p>moment: {moment(source).format('LLLL')}</p>
	</div>
</article>

<style lang="less">
	* {
		margin: 0;
		padding: 0;
		-webkit-box-sizing: border-box;
		-moz-box-sizing: border-box;
		box-sizing: border-box;
	}

	article {
		column-count: 2;
		column-gap: 24px;
	}

	p {
		border: 1px solid orange;
		background-color: rgba(255, 166, 0, 0.235);
	}

	div {
		column-span: all;
		display: block;
	}
</style>
