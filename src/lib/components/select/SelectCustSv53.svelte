<script lang="ts">
	import type { InputFieldScheme } from '$lib/types/InputFieldSchemeType';

	interface SelectCustProps {
		dataList?: InputFieldScheme[];
		value: any;
	}

	let { dataList = [], value = $bindable() }: SelectCustProps = $props();
</script>

<div class="select-wrap">
	<select name="" id="" bind:value>
		<button>
			<selectedcontent></selectedcontent>
		</button>

		<option value="">
			<div class="item">
				<span>empty</span>
				<span></span>
			</div>
		</option>

		{#each dataList as item}
			<option value={item.value}>
				<div class="item">
					<span class="left">{item.value}</span>
					<span class="right">{item.value2}</span>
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

	.select-wrap {
		width: 100%;

		select::picker-icon {
			display: none;
		}

		select,
		::picker(select) {
			appearance: base-select;
			border-radius: 8px;
		}

		::picker(select) {
			border: none;
			background-color: #ffffff;
		}

		select {
			width: 100%;
			padding: 12px 16px;
			background-color: #f8f9fa;

			&:hover,
			&:focus {
				border-color: #f07126;
			}

			selectedcontent .right {
				display: none;
			}

			option {
				display: flex;
				justify-content: flex-start;
				background: #ffffff;

				&:hover,
				&:focus {
					background: #fef1ea;
				}

				&::checkmark {
					content: '';
				}

				.item {
					width: 100%;
					display: flex;
					justify-content: space-between;
					gap: 8px;
					padding: 12px 16px;
					font-weight: 400;

					span:first-child {
						font-size: 16px;
						line-height: 24px;
						color: #03213e;
					}

					span:last-child {
						font-size: 14px;
						line-height: 20px;
						color: #66788a;
					}
				}
			}
		}
	}
</style>
