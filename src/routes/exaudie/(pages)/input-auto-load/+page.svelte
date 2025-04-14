<script lang="ts">
	import type { InputFieldScheme } from '$lib/types/InputFieldSchemeType';
	import { getZValidField, zReuiredField } from '$lib/helpers/InputValidation';
	import SelectSearch from '$lib/components/select/SelectSearch.svelte';
	import SelectSearchSv5 from '$lib/components/select/SelectSearchSv5.svelte';
	import ArrowIcon from '$lib/images/icon/arrow_top_line.svg';

	let pilihan = $state('12');
	let pilihan2 = $state('');
	let pilihanv5: InputFieldScheme = $state({ value: '' });

	const data = [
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

	const items: InputFieldScheme[] = data
		.toSorted()
		.map((val, idx) => ({ value: `${idx}`, label: val }));

	$inspect(pilihanv5);
</script>

<main>
	<div class="wrap">
		<div>
			<SelectSearch
				id="SelectSearch1"
				placeholder="SelectSearch"
				optionsData={items}
				emptyOption={{ value: '', label: 'Semua' }}
				isError={pilihanv5.isError}
				errorMessage={pilihanv5.errorMsg}
				bind:value={pilihanv5.value}
				onValidate={(value) => getZValidField({ value, zScheme: zReuiredField })}
			/>
		</div>

		<div>
			<SelectSearch
				id="SelectSearch2"
				readonly={true}
				placeholder="SelectSearch"
				optionsData={items}
				emptyOption={{ value: '-', label: 'Semua' }}
				value=""
				onValidate={(value) => getZValidField({ value, zScheme: zReuiredField })}
			/>
		</div>

		<div>
			<SelectSearch
				id="SelectSearch3"
				placeholder="SelectSearch"
				optionsData={items}
				emptyOption={{ value: '', label: 'Pilih' }}
				bind:value={pilihan2}
				onValidate={(value) => getZValidField({ value, zScheme: zReuiredField })}
			/>
		</div>

		<div>
			<SelectSearch
				id="SelectSearch4"
				placeholder="SelectSearch"
				height="40px"
				suffixIconSize="16px"
				suffixIconRightPadding="16px"
				suffixIcon={ArrowIcon}
				optionsData={items}
				emptyOption={{ value: '-', label: 'Semua' }}
				bind:value={pilihan}
				on:Change={(e) => {
					pilihan2 = pilihan.replace('-', '');
				}}
			/>
		</div>
	</div>

	<div class="wrap">
		<div>
			<SelectSearchSv5
				id="SelectSearchSv51"
				placeholder="SelectSearchSv5"
				optionsData={items}
				value=""
			/>
		</div>

		<div>
			<SelectSearchSv5
				id="SelectSearchSv52"
				placeholder="SelectSearchSv5"
				optionsData={items}
				isError={pilihanv5.isError}
				errorMessage={pilihanv5.errorMsg}
				bind:value={pilihanv5.value}
				onValidate={(value) => getZValidField({ value, zScheme: zReuiredField })}
			/>
		</div>

		<div>
			<SelectSearchSv5
				id="SelectSearchSv53"
				height="40px"
				validationOnMode="onMount"
				readonly={true}
				placeholder="SelectSearchSv5"
				optionsData={items}
				bind:value={pilihanv5.value}
				onValidate={(value) => getZValidField({ value, zScheme: zReuiredField })}
			/>
		</div>

		<div>
			<SelectSearchSv5
				id="SelectSearchSv54"
				height="50px"
				suffixIcon={ArrowIcon}
				suffixIconRotate={false}
				placeholder="SelectSearchSv5"
				optionsData={items}
				emptyOption={{ value: '', label: 'Semua' }}
				bind:value={pilihanv5.value}
				onChange={(e) => {
					const value = e?.detail?.value ?? '';
					if (value === '1') {
						pilihanv5.isError = true;
						pilihanv5.errorMsg = 'error externa set';
					}

					console.log('onChange', e?.detail);
				}}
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
