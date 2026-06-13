<script lang="ts">
	import ShowHidden from '../ShowHidden.svelte';
	import DatePickerDialog from './DatePickerDialog.svelte';

	interface Props {
		value: string;
	}

	let { value }: Props = $props();

	let isShowDatePicker: boolean = $state(false);

	const toggleDatePicker = () => (isShowDatePicker = !isShowDatePicker);
	const onChangeDate = (evn?: CustomEvent) => {
		value = evn?.detail?.dateSelected?.toString();
		toggleDatePicker();
	};
</script>

<div class="input-customize">
	<input type="text" bind:value onclick={toggleDatePicker} />

	<div class="date-picker">
		<ShowHidden isShow={isShowDatePicker}>
			<DatePickerDialog isShow={true} onChange={onChangeDate} />
		</ShowHidden>
	</div>
</div>

<style>
	* {
		margin: 0;
		padding: 0;
		-webkit-box-sizing: border-box;
		-moz-box-sizing: border-box;
		box-sizing: border-box;
	}

	.input-customize {
		position: relative;

		.date-picker {
			top: 0;
			position: absolute;
		}
	}
</style>
