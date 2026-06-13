<script lang="ts">
	import type { CheckBoxItemType } from '$lib/components/checked/CheckBoxItemType';
	import GroupCheckBox from '$lib/components/checked/GroupCheckBox.svelte';
	import GroupRadioButton from '$lib/components/checked/GroupRadioButton.svelte';

	let graduateSelected: string = $state('');
	let langSelected: string[] = $state([]);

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

<GroupRadioButton items={graduateLIst} bind:value={graduateSelected} />

<GroupCheckBox
	items={langProgramList}
	isWrap={true}
	direction="column"
	bind:values={langSelected}
/>

<p>Education : {graduateSelected}</p>
<p>Proremming language : {langSelected}</p>
