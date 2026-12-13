<script lang="ts">
	import { postalCode } from '../../../routes/exaudie/(pages)/scroll-window/(helpers)/ScrollWindowHelpers';

	let optionsDropdown: HTMLSelectElement;
	let inputHeight: number = $state(0);

	const onFocusDelegate = () => {
		// optionsDropdown.showPicker();
	};
	const onInputDelegate = () => {
		optionsDropdown.showPicker();
	};
</script>

<div class="search-wrap">
	<!-- <label for="kantorInput">Pilih Kantor Pusat / Cabang:</label> -->

	<!-- Input yang berfungsi sebagai pemicu sekaligus kolom pencarian -->
	<input
		type="text"
		id="kantorInput"
		class="searchable-select"
		placeholder="Ketik untuk mencari kantor..."
		autocomplete="off"
		bind:offsetHeight={inputHeight}
		onfocus={onFocusDelegate}
		onclick={onInputDelegate}
	/>

	<!-- Datalist menyediakan opsi dropdown bawaan sistem operasi/browser -->
	<select bind:this={optionsDropdown} style="--select-height:{inputHeight}px;">
		<!-- Value diisi dengan gabungan value & value2 dari JSON Anda -->
		<button>
			<selectedcontent></selectedcontent>
		</button>

		{#each postalCode as item}
			{@const descList = [item?.kelurahan ?? '', item?.kecamatan ?? '', item?.kota ?? '']}
			{@const descFilter = descList.filter((val) => val !== '')}

			<option value={item.kode_pos}>
				<div class="item">
					<div class="left">
						<span>{item?.kode_pos ?? ''}</span>
						<span>{descFilter.join(',')}</span>
					</div>

					<span class="right">{item?.provinsi ?? ''}</span>
				</div>
			</option>
		{/each}
	</select>
</div>

<style>
	* {
		margin: 0;
		padding: 0;
		-webkit-box-sizing: border-box;
		-moz-box-sizing: border-box;
		box-sizing: border-box;
	}
	.search-wrap {
		width: 100%;
		position: relative;

		input,
		select {
			width: 100%;
			position: absolute;

			border-radius: 8px;
			border: 1px solid grey;
			outline: none;
			left: 0;
			top: 0;
		}

		input {
			z-index: 1;
			padding: 12px 16px;

			&:focus {
				border-color: #f07126;
			}
		}

		select,
		::picker(select) {
			appearance: base-select;
			border-radius: 8px;
			border: none;
			background-color: #ffffff;
		}

		select {
      pointer-events: none;
      opacity: 0;
      height: var(--select-height);
			/* appearance: base-select; */
			/* color: transparent; */
			/* border: transparent;
			background-color: transparent; */
			z-index: 0;

			option .item {
				display: flex;
				justify-content: space-between;
				gap: 8px;

				.left {
					display: flex;
					flex-direction: column;
				}
			}
		}
	}
</style>
