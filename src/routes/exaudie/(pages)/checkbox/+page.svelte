<script lang="ts">
	import CheckboxCustom from '$lib/components/checked/CheckboxCustom.svelte';
	import type { CheckBoxItemType } from '$lib/components/checked/CheckBoxItemType';
	import GroupCheckbox from '$lib/components/checked/GroupCheckbox.svelte';
	import GroupRadiobox from '$lib/components/checked/GroupRadiobox.svelte';
	import RadioboxCustom from '$lib/components/checked/RadioboxCustom.svelte';
	import SwitchboxCustom from '$lib/components/checked/SwitchboxCustom.svelte';
	import LabelTop from '$lib/components/LabelTop.svelte';
	import GridLayoutColumn from '$lib/components/layout-style/GridLayoutColumn.svelte';
	import TooltipPortalStaticTopRight from '$lib/components/TooltipPortalStaticTopRight.svelte';

	let graduateSelected: string = $state('');
	let langSelected: string[] = $state([]);
	let radioCustValue: string = $state('');

	const graduateLIst: CheckBoxItemType[] = [
		{ label: 'Paud', value: 'Paud' },
		{ label: 'TK', value: 'TK' },
		{ label: 'SD', value: 'SD' },
		{ label: 'SMP', value: 'SMP' },
		{ label: 'SMA', value: 'SMA' },
		{ label: 'S1', value: 'S1' },
		{ label: 'S2', value: 'S2' },
		{ label: 'S3', value: 'S3' }
	];

	const langProgramList: CheckBoxItemType[] = [
		{ label: 'C++', value: 'C++' },
		{ label: 'C#', value: 'C#' },
		{ label: 'Rust', value: 'Rust' },
		{ label: 'Python', value: 'Python' },
		{ label: 'Ruby', value: 'Ruby' },
		{ label: 'Java', value: 'Java' },
		{ label: 'Kotlin', value: 'Kotlin' },
		{ label: 'Javascript/Typescript', value: 'Javascript/Typescript' },
		{ label: 'GO', value: 'GO' },
		{ label: 'Dart', value: 'Dart' },
		{ label: 'PHP', value: 'PHP' },
		{ label: 'Swift', value: 'Swift' },
		{ label: 'Objective-C', value: 'Objective-C' }
	];
</script>

<GridLayoutColumn gap="32px">
	<GridLayoutColumn minmax={60}>
		<LabelTop label="Radiobox custom size">
			<RadioboxCustom size="50px" name="radiocustom" />
		</LabelTop>

		<LabelTop label="Radiobox custom">
			<RadioboxCustom name="radiocustom" color="purple" onChange={() => console.log('onChange')} />
		</LabelTop>

		<LabelTop label="readonly checked">
			<RadioboxCustom name="radioreon" checked={true} readonly={true} />
		</LabelTop>

		<LabelTop label="readonly">
			<RadioboxCustom name="radioreon" checked={false} readonly={true} />
		</LabelTop>

		<LabelTop label="disabled checked">
			<RadioboxCustom checked={true} disabled={true} />
		</LabelTop>

		<LabelTop label="disabled">
			<RadioboxCustom disabled={true} />
		</LabelTop>
	</GridLayoutColumn>

	<GridLayoutColumn minmax={60}>
		<LabelTop label="Checkbox custom">
			<CheckboxCustom size="50px" />
		</LabelTop>

		<LabelTop label="Checkbox">
			<CheckboxCustom checked={true} indeterminate={true} />
		</LabelTop>

		<LabelTop label="Checkbox">
			<CheckboxCustom checked={false} indeterminate={true} />
		</LabelTop>

		<LabelTop label="Checkbox">
			<CheckboxCustom checked={true} indeterminate={false} />
		</LabelTop>

		<LabelTop label="Checkbox">
			<CheckboxCustom checked={false} indeterminate={false} />
		</LabelTop>

		<LabelTop label="readonly">
			<CheckboxCustom checked={false} readonly={true} />
		</LabelTop>

		<LabelTop label="readonly checked">
			<CheckboxCustom checked={true} readonly={true} />
		</LabelTop>

		<LabelTop label="disabled checked">
			<CheckboxCustom checked={true} disabled={true} />
		</LabelTop>

		<LabelTop label="disabled">
			<CheckboxCustom disabled={true} />
		</LabelTop>
	</GridLayoutColumn>

	<LabelTop label="Checkbox">
		<GridLayoutColumn minmax={50}>
			<LabelTop label="Checkbox">
				<input type="checkbox" checked={true} indeterminate={true} />
			</LabelTop>

			<LabelTop label="Checkbox">
				<input type="checkbox" checked={false} indeterminate={true} />
			</LabelTop>

			<LabelTop label="Checkbox">
				<input type="checkbox" checked={true} indeterminate={false} />
			</LabelTop>

			<LabelTop label="Checkbox">
				<input type="checkbox" checked={false} indeterminate={false} />
			</LabelTop>

			<LabelTop label="readonly">
				<input type="checkbox" checked={false} readonly={true} />
			</LabelTop>

			<LabelTop label="disabled checked">
				<input type="checkbox" checked={true} disabled={true} />
			</LabelTop>

			<LabelTop label="disabled">
				<input type="checkbox" disabled={true} />
			</LabelTop>
		</GridLayoutColumn>
	</LabelTop>

	<LabelTop label="Switchbox custom">
		<GridLayoutColumn minmax={100}>
			<TooltipPortalStaticTopRight text="SvelteKit + TypeScript berhasil dikonfigurasi!">
				<SwitchboxCustom onChange={() => console.log('onChange')} />
			</TooltipPortalStaticTopRight>

			<LabelTop label="readonly">
				<SwitchboxCustom size="50px" readonly={true} />
			</LabelTop>

			<LabelTop label="readonly checked">
				<SwitchboxCustom size="50px" readonly checked={true} />
			</LabelTop>

			<LabelTop label="disabled">
				<SwitchboxCustom size="50px" disabled />
			</LabelTop>

			<LabelTop label="disabled checked">
				<SwitchboxCustom size="50px" disabled checked={true} />
			</LabelTop>

			<LabelTop label="enabled">
				<SwitchboxCustom size="50px" />
			</LabelTop>

			<SwitchboxCustom />
		</GridLayoutColumn>
	</LabelTop>

	<GridLayoutColumn>
		<LabelTop label="GroupCheckBox">
			<GroupCheckbox minWidthItem="60px" items={langProgramList} bind:values={langSelected} />
		</LabelTop>

		<LabelTop label="GroupCheckBox value">
			<p>Proremming language : {langSelected}</p>
		</LabelTop>
	</GridLayoutColumn>

	<GridLayoutColumn>
		<LabelTop label="GroupRadioBox">
			<GroupRadiobox minWidthItem="100px" items={graduateLIst} bind:value={graduateSelected} />
		</LabelTop>

		<LabelTop label="GroupRadioBox value">
			<p>Education : {graduateSelected}</p>
		</LabelTop>
	</GridLayoutColumn>
</GridLayoutColumn>

<style>
	* {
		margin: 0;
		padding: 0;
		-webkit-box-sizing: border-box;
		-moz-box-sizing: border-box;
		box-sizing: border-box;
	}
</style>
