<script lang="ts">
	import { run } from 'svelte/legacy';

	import InputBasic from './InputBasic.svelte';

	interface Props {
		value?: string;
		editValue?: string | null | undefined;
		placeholder?: string;
	}

	let { value = $bindable(''), editValue = null, placeholder = '' }: Props = $props();

	let fieldValue: string = $state('');
	let isFocus: boolean = $state(false);
	let isNegative: boolean = false;

	const getFieldvalue = (value: string) => {
		const matches = value.match(/\((.*?)\)/g);
		if (!matches) return value;

		const match = matches[0];
		const newVal = match.substring(1, match.length - 1);

		return newVal;
	};

	const setPlusMinus = (value: string) => {
		const valClear = value;
		const valueNumb = Number(valClear);

		isNegative = !isNaN(valueNumb) && valueNumb < 0 ? true : false;
	};

	const setMinus = (value: string) => {
		const isMin = value.match(/^-\d*/);

		return isMin ? '-' : '';
	};

	const limitTyping = (value: string) => {
		let newValue = '';
		let tempValue = '';

		for (const elm of value) {
			tempValue += elm;
			if (!tempValue.match('^?-?([1-9]{1}[0-9]*)')) break;
			newValue = tempValue;
		}

		return newValue;
	};

	const onFocus = () => {
		fieldValue = `${setMinus(fieldValue)}${getFieldvalue(fieldValue)}`;
		isFocus = true;
	};

	const onBlur = () => {
		fieldValue = `(${fieldValue})`;
		isFocus = false;
	};

	const replaces = (value: string) => {
		return value.replace(/[^(\-\\\d)]/g, '');
	};

	run(() => {
		fieldValue = isFocus ? fieldValue : `(${getFieldvalue(editValue ?? fieldValue)})`;
	});
	run(() => {
		fieldValue = fieldValue == '()' ? '' : fieldValue;
	});
	run(() => {
		value = getFieldvalue(fieldValue ?? value);
	});
	run(() => {
		setPlusMinus(value);
	});
</script>

<div class="input-customize">
	<InputBasic {placeholder} bind:value={fieldValue} onBlur={onBlur} onFocus={onFocus} />
</div>
<div>
	{`replace : ${replaces(fieldValue)}`}
</div>

<div>{`limitTyping : ${limitTyping(fieldValue)}`}</div>

<style>
	.input-customize :global(input:focus) {
		outline: none;
		border: 1px solid blue;
	}
</style>
