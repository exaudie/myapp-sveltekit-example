<script lang="ts">
	import SelectSearch from '$lib/components/select/SelectSearch.svelte';
	import SelectSearchSv5 from '$lib/components/select/SelectSearchSv5.svelte';
	import ArrowIcon from '$lib/images/icon/arrow_top_line.svg';

	let pilihan = $state('12');

	const items = [
		'Utamii',
		'Kania Utami',
		'Dinda Yulianti',
		'Citra Rahmawati',
		'Halima Hariyah',
		'Anastasia Haryanti',
		'Suwito Mulyadi',
		'Wawan Situmorang',
		'Didin Hastuti',
		'Mansur Puspitasari',
		'Riski Rohmah',
		'Gunawan Simanjuntak',
		'Suparman Simanjuntak',
		'Mansur Puspitasari Riski Rohmah Gunawan Simanjuntak Suparman Simanjuntak'
	];
</script>

<main>
	<div class="wrap">
		<div>
			<SelectSearch
				placeholder="SelectSearch"
				dataList={items.map((val) => ({ value: val, label: val })).toSorted()}
				emptyOption={{ value: '-', label: 'Semua' }}
			/>
		</div>

		<div>
			<SelectSearch
				placeholder="SelectSearch"
				dataList={items.map((val) => ({ value: val, label: val })).toSorted()}
				emptyOption={{ value: '-', label: 'Semua' }}
			/>
		</div>

		<div>
			<SelectSearch
				placeholder="SelectSearch"
				dataList={items.map((val) => ({ value: val, label: val })).toSorted()}
				emptyOption={{ value: '-', label: 'Semua' }}
			/>
		</div>

		<div>
			<SelectSearch
				placeholder="SelectSearch"
				height="48px"
				suffixIconSize="16px"
				suffixIconRightPadding="16px"
				suffixIcon={ArrowIcon}
				dataList={items.map((val, idx) => ({ value: `${idx}`, label: val })).toSorted()}
				emptyOption={{ value: '-', label: 'Semua' }}
				bind:value={pilihan}
				on:Change={(e) => console.log('onChange', e)}
			/>
		</div>
	</div>

	<div class="wrap">
		<div>
			<SelectSearchSv5
				placeholder="SelectSearchSv5"
				dataList={items.map((val) => ({ value: val, label: val })).toSorted()}
			/>
		</div>

		<div>
			<SelectSearchSv5
				placeholder="SelectSearchSv5"
				dataList={items.map((val) => ({ value: val, label: val })).toSorted()}
			/>
		</div>

		<div>
			<SelectSearchSv5
				placeholder="SelectSearchSv5"
				dataList={items.map((val) => ({ value: val, label: val })).toSorted()}
			/>
		</div>

		<div>
			<SelectSearchSv5
				height="48px"
				suffixIcon={ArrowIcon}
				suffixIconRotate={false}
				placeholder="SelectSearchSv5"
				dataList={items.map((val, idx) => ({ value: `${idx}`, label: val })).toSorted()}
				emptyOption={{ value: '-', label: 'Semua' }}
				bind:value={pilihan}
				onChange={(e) => console.log('onChange', e)}
			/>
		</div>
	</div>
</main>

<style>
	* {
		margin: 0;
		padding: 0;
		-webkit-box-sizing: border-box;
		-moz-box-sizing: border-box;
		box-sizing: border-box;
	}

	main {
		height: 150vh;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
	}

	div {
		width: 150px;
	}

	div.wrap {
		width: 200vw;
		display: flex;
		justify-content: space-between;
		border: 1px solid greenyellow;
	}
</style>
