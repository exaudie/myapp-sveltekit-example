<script lang="ts">
	import SelectBasic from '$lib/components/select/SelectBasic.svelte';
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
			<SelectBasic>
				<option value="">Kania</option>
				<optgroup><option value="">s</option></optgroup>

				<!-- <option value="">Mansur Puspitasari</option> -->
			</SelectBasic>
		</div>

		<div>
			<SelectBasic>
				<option value="">Kania</option>
				<option value="">Kania Utami</option>
				<option value="">Mansur Puspitasari Utami</option>
			</SelectBasic>
		</div>

		<div>
			<SelectSearch
				dataList={items.map((val) => ({ value: val, label: val })).toSorted()}
				emptyOption={{ value: '-', label: 'Semua' }}
			/>
		</div>

		<div>
			<SelectSearch
				placeholder="Pilih"
				dataList={items.map((val) => ({ value: val, label: val })).toSorted()}
			/>
		</div>
	</div>

	<div class="wrap">
		<div>
			<SelectBasic>
				<option value="">Kania</option>
				<optgroup><option value="">s</option></optgroup>

				<!-- <option value="">Mansur Puspitasari</option> -->
			</SelectBasic>
		</div>

		<div>
			<SelectSearch
				placeholder="Pilih"
				dataList={items.map((val) => ({ value: val, label: val })).toSorted()}
				emptyOption={{ value: '-', label: 'Semua' }}
			/>
		</div>

		<span>{pilihan}</span>

		<div>
			<SelectSearch
				height="48px"
				suffixIconSize="16px"
				suffixIcon={ArrowIcon}
				placeholder="Pilih"
				dataList={items.map((val, idx) => ({ value: `${idx}`, label: val })).toSorted()}
				emptyOption={{ value: '-', label: 'Semua' }}
				bind:value={pilihan}
			/>
		</div>
	</div>

	<SelectSearchSv5
		height="48px"
		suffixIconSize="16px"
		suffixIcon={ArrowIcon}
		suffixIconRotate={false}
		placeholder="Pilih"
		dataList={items.map((val, idx) => ({ value: `${idx}`, label: val })).toSorted()}
		emptyOption={{ value: '-', label: 'Semua' }}
		bind:value={pilihan}
	/>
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
		height: 100%;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
	}

	div {
		width: 150px;
	}

	div.wrap {
		width: 100%;
		display: flex;
		justify-content: space-between;
		border: 1px solid greenyellow;
	}
</style>
