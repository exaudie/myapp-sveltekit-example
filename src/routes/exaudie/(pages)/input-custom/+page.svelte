<script lang="ts">
	import InputBasic from '$lib/components/input/InputBasic.svelte';
	import InputNumber from '$lib/components/input/InputNumber.svelte';
	import InputNumber2 from '$lib/components/input/InputNumber2.svelte';
	import PrefixField from '$lib/components/input/PrefixField.svelte';
	import SuffixField from '$lib/components/input/SuffixField.svelte';
	import LabelTop from '$lib/components/LabelTop.svelte';
	import GridLayoutColumn from '$lib/components/layout-style/GridLayoutColumn.svelte';
	import Select from '$lib/components/select/Select.svelte';
	import SvelteIcon from '$lib/images/svelte-logo.svg';
</script>

<GridLayoutColumn>
	<InputBasic value="" placeholder="enter some text" />

	<InputBasic value="" placeholder="enter some text" />

	<PrefixField prefixIcon={SvelteIcon}>
		<InputBasic value="" placeholder="enter some text" />
	</PrefixField>

	<LabelTop label="Input number only">
		<PrefixField prefixIcon={SvelteIcon} prefixBold={true}>
			<InputNumber value="" placeholder="enter some text" />
		</PrefixField>
	</LabelTop>

	<LabelTop label="Input number separator">
		<PrefixField prefixText="Rp" prefixBold={true}>
			<InputNumber withSeparator={true} value="" placeholder="enter some text" />
		</PrefixField>
	</LabelTop>

	<LabelTop label="Input number separator allow negative">
		<PrefixField prefixText="Rp" prefixBold={true}>
			<SuffixField suffixIcon={SvelteIcon}>
				<InputNumber
					withSeparator={true}
					allowNegative={true}
					value=""
					placeholder="enter some text"
				/>
			</SuffixField>
		</PrefixField>
	</LabelTop>

	<SuffixField suffixText="Bulan">
		<InputBasic value="" placeholder="enter some text" />
	</SuffixField>

	<PrefixField prefixIcon={SvelteIcon}>
		<SuffixField suffixIcon={SvelteIcon}>
			<InputBasic value="" placeholder="enter some text" />
		</SuffixField>
	</PrefixField>

	<SuffixField suffixText="Bulan" suffixBold={true}>
		<PrefixField prefixIcon={SvelteIcon}>
			<InputBasic value="" placeholder="enter some text" />
		</PrefixField>
	</SuffixField>

	<Select placeholder="pilih" />

	<PrefixField>
		<InputBasic value="" placeholder="enter some text" />
	</PrefixField>

	<InputNumber2 value="" placeholder="number only" allowDecimal={false} />

	<InputNumber2 value="" placeholder="number decimal" />

	<InputNumber2 value="" placeholder="number separator without decimal" allowDecimal={false} withSeparator={true} />

	<InputNumber2 value="" placeholder="number separator" withSeparator={true} />

	<InputNumber2
		value=""
		placeholder="number allow negative"
		withSeparator={true}
		allowNegative={true}
	/>
</GridLayoutColumn>
