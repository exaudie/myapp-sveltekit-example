<script lang="ts">
	import { enhance } from '$app/forms';
	import { isEmptyTo } from '$lib/helpers/DefaultValue';
	import SearchIcon from '$lib/images/icon/search_icon.svg';
	import type { OnChange } from '$lib/types/CustomEventType';
	import type { InputFieldScheme } from '$lib/types/InputFieldSchemeType';
	import type { PostalCodeType } from '$lib/types/PostalCodeType';
	import type { SubmitFunction } from '@sveltejs/kit';
	import { onMount } from 'svelte';

	type ProvinsiGrup = {
		name?: string;
		sub?: string[];
	};

	interface SelectSearchProps {
		actionForm?: string;
		value: string;
		placeholder?: string;
		readonly?: boolean;
		provinsiList?: string[];
		emptyOption?: InputFieldScheme;
		textIfOptionNotfound?: string;
		onChange?: OnChange;
	}

	let {
		actionForm = '?/searchPostalcode',
		value,
		placeholder = '',
		readonly = false,
		provinsiList = [],
		emptyOption,
		textIfOptionNotfound = '',
		onChange
	}: SelectSearchProps = $props();

	let searchPostalcodeForm: HTMLFormElement;
	let inputHeight: number = $state(0);
	let isLoading: boolean = $state(false);
	let isShowOptionsContent: boolean = $state(false);
	let isShowProvinsiContent: boolean = $state(false);
	let querySearch: string = $state('');
	let isSearchNotFound: boolean = $state(false);
	let provinsiListTemp: ProvinsiGrup[] = $state([]);
	let optionsDataListViewTemp: InputFieldScheme[] = $state([]);
	let optionsDataListView: InputFieldScheme[] = $state([]);
	let timerId: ReturnType<typeof setTimeout>;

	const clickOutside = (node: HTMLElement) => {
		const handleClick = (event: MouseEvent) => {
			if (node && !node.contains(event.target as Node) && !event.defaultPrevented) {
				isShowOptionsContent = false;
			}
		};

		document.addEventListener('click', handleClick, true);

		return { destroy: () => document.removeEventListener('click', handleClick, true) };
	};

	const setQueryOnFocus = () => {
		if (querySearch !== '') return querySearch;

		return isEmptyTo(value, { defValue: '' });
	};

	const searchPostalcodeTemp = () => {
		return optionsDataListViewTemp.filter((val) => {
			const lowQuery = querySearch.toLowerCase();
			const data = val.data as PostalCodeType;

			const kode_pos = data?.kode_pos;
			const provinsi = data.provinsi.toLowerCase();
			const kota = data.kota.toLowerCase();
			const kecamatan = data.kecamatan.toLowerCase();
			const kelurahan = data.kelurahan.toLowerCase();

			return (
				kode_pos.includes(lowQuery) ||
				provinsi.includes(lowQuery) ||
				kota.includes(lowQuery) ||
				kecamatan.includes(lowQuery) ||
				kelurahan.includes(lowQuery)
			);
		});
	};

	const onBlurDelegate = () => (querySearch = setQueryOnFocus());

	const onClickFieldSearch = () => {
		if (readonly) return;

		if (value === '' && querySearch === '' && provinsiListTemp.length > 0) {
			isShowProvinsiContent = true;
			return;
		}

		isShowProvinsiContent = false;
		isShowOptionsContent = true;
	};

	const onInputDelegate = () => {
		isSearchNotFound = false;
		isShowProvinsiContent = false;

		if (querySearch === '' && provinsiListTemp.length > 0) {
			isShowOptionsContent = false;
			isShowProvinsiContent = true;
			return;
		}

		optionsDataListView = searchPostalcodeTemp();

		if (actionForm === '' || optionsDataListView.length > 0) return;

		clearTimeout(timerId);
		isLoading = true;
		timerId = setTimeout(() => {
			console.log('load postalcode');

			searchPostalcodeForm?.requestSubmit();
		}, 1000);
	};

	const postalCodeDetail = (code: PostalCodeType) => {
		const dataList = [
			code?.kode_pos ?? '',
			code?.kelurahan ?? '',
			code?.kecamatan ?? '',
			code?.kota ?? '',
			code?.provinsi ?? ''
		];

		return dataList.filter((val) => val !== '').join(', ');
	};

	const onClickOption = (option: InputFieldScheme) => {
		isShowOptionsContent = false;
		value = option.value;
		querySearch = value;

		onChange?.(option);
	};

	const onClickProv = (prov: string) => {
		isShowProvinsiContent = false;
		querySearch = prov;

		clearTimeout(timerId);
		isLoading = true;
		timerId = setTimeout(() => {
			isSearchNotFound = false;
			searchPostalcodeForm?.requestSubmit();
		}, 100);
	};

	const highlightText = (text: string, query: string) => {
		if (!query.trim()) return text;

		const escapedQuery = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
		const regex = new RegExp(`(${escapedQuery})`, 'gi');

		return text.replace(regex, '<strong>$1</strong>');
	};

	const searchPostalcodeEnhance: SubmitFunction = ({ formData }) => {
		formData.append('query', querySearch.trim());

		return async ({ result }) => {
			console.log('result', result);

			switch (result.type) {
				case 'success': {
					const data = (result?.data ?? []) as PostalCodeType[];

					optionsDataListView = data.map((val): InputFieldScheme => ({
						value: postalCodeDetail(val),
						data: val
					}));
					isShowProvinsiContent = false;
					isShowOptionsContent = true;

					break;
				}
				default:
					isSearchNotFound = true;
			}
			isLoading = false;
		};
	};

	const initProvinsiTemp = () => {
		if (provinsiList.length === 0) return;

		const abjad: string[] = Array.from({ length: 26 }, (_, i) => String.fromCharCode(65 + i));

		for (const elm of abjad) {
			let elmSub: string[] = [];
			for (const sub of provinsiList) {
				const first = sub?.charAt(0).toUpperCase();
				if (elm !== first) continue;

				elmSub = [...elmSub, sub];
			}

			if (elmSub.length > 0) provinsiListTemp = [...provinsiListTemp, { name: elm, sub: elmSub }];
		}

		provinsiListTemp.sort();
	};

	onMount(() => {
		initProvinsiTemp();
	});
</script>

<form
	bind:this={searchPostalcodeForm}
	method="post"
	action={actionForm}
	use:enhance={searchPostalcodeEnhance}
	hidden={true}
></form>

<div class="search-wrap">
	<label>
		<div class="search-prefix"><img src={SearchIcon} alt="search" /></div>
		<input
			type="text"
			{placeholder}
			bind:offsetHeight={inputHeight}
			bind:value={querySearch}
			onclick={onClickFieldSearch}
			oninput={onInputDelegate}
			onblur={onBlurDelegate}
		/>
	</label>

	{#if isSearchNotFound}
		<div use:clickOutside class="options-view-wrap" style="--top-options:{inputHeight}px;">
			<p class="option-not-found">
				{textIfOptionNotfound === '' ? 'Option Not found' : textIfOptionNotfound}
			</p>
		</div>
	{/if}

	{#if isShowOptionsContent}
		<div use:clickOutside class="options-view-wrap" style="--top-options:{inputHeight}px;">
			{#if emptyOption}
				<button class="options-item" onclick={() => onClickOption(emptyOption)}>
					<span>{emptyOption?.label ?? ''}</span>
				</button>
			{/if}

			{#if isLoading}
				<p class="loading">Loading...</p>
			{/if}

			{#each optionsDataListView as item}
				{@const data = item.data as PostalCodeType}
				{@const descList = [data?.kelurahan ?? '', data?.kecamatan ?? '', data?.kota ?? '']}
				{@const descFilter = descList.filter((val) => val !== '')}

				<button
					class="option-item"
					class:item-selected={item.value === value}
					onclick={() => onClickOption(item)}
				>
					<div class="left">
						<p class="postal-code">{@html highlightText(data?.kode_pos ?? '', querySearch)}</p>
						<p>{@html highlightText(descFilter.join(', '), querySearch)}</p>
					</div>

					<p class="right">{@html highlightText(data?.provinsi ?? '', querySearch)}</p>
				</button>
			{/each}
		</div>
	{/if}

	{#if isShowProvinsiContent}
		<div use:clickOutside class="options-view-wrap" style="--top-options:{inputHeight}px;">
			<p class="provinsi-item">CARI PROVINSI</p>
			{#each provinsiListTemp as group}
				<p class="provinsi-item group">{group.name}</p>

				{#each group.sub as item}
					<button class="provinsi-item value" onclick={() => onClickProv(item)}>
						{item}
					</button>
				{/each}
			{/each}
		</div>
	{/if}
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
		border-radius: 9px;
		display: inline-block;
		position: relative;

		.search-prefix {
			position: absolute;
			width: 24px;
			height: 24px;
			left: 10px;
			top: 50%;
			transform: translateY(-50%);

			img {
				display: block;
				width: 100%;
				height: 100%;
			}
		}

		label,
		input {
			width: 100%;
		}

		input {
			padding: 12px 16px 12px 40px;
			border-radius: 8px;
			outline: none;
			border: 1px solid grey;
			text-overflow: ellipsis;

			&:focus {
				border-color: #f07126;
			}
		}

		.options-view-wrap {
			width: 100%;
			max-height: 500px;
			overflow-y: auto;
			top: var(--top-options);
			position: absolute;
			z-index: 9999;
			width: 100%;
			color: #333;
			background-color: #fff;
			border-radius: 8px;
			font-size: 14px;
			box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
			display: flex;
			flex-direction: column;

			.option-not-found,
			.loading {
				width: 100%;
				padding: 12px 16px;
				border-radius: 8px;
				text-align: center;
			}

			.loading {
				text-align: start;
			}

			button {
				all: unset;
				width: 100%;
				margin: 0;
				padding: 0;
				-webkit-box-sizing: border-box;
				-moz-box-sizing: border-box;
				box-sizing: border-box;

				&:first-child {
					border-radius: 8px 8px 0 0;
				}

				&:last-child {
					border-radius: 0 0 8px 8px;
				}

				&.option-item {
					display: flex;
					justify-content: space-between;
					align-items: center;
					gap: 8px;
					padding: 12px 16px;
					background-color: #fff;

					.left {
						display: flex;
						flex-direction: column;
					}

					p {
						color: gray;

						&.postal-code {
							font-size: 14px;
							color: #03213e;
						}
					}
				}

				&.option-item:hover,
				&.item-selected {
					background-color: #fef1ea;
				}
			}

			.provinsi-item {
				padding: 12px 16px;
				color: grey;

				&.value {
					color: #03213e;
				}

				&.group {
					color: rgb(183, 178, 178);
				}
			}
		}
	}
</style>
