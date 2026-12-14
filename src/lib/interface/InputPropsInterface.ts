import type {
	OnInputBlurElement,
	OnChangeElement,
	OnInputFocusElement,
	OnInputElement,
	OnKeypressElement,
	OnValidate
} from '#lib/types/CustomEventType.ts';
import type { FullAutoFill, HTMLInputAttributes } from 'svelte/elements';

export interface InputProps {
	type?: HTMLInputAttributes['type'];
	inputmode?: HTMLInputAttributes['inputmode'];
	id?: string;
	name?: string;
	placeholder?: string;
	autocomplete?: FullAutoFill;
	value: string;
	valueAlign?: 'start' | 'end' | 'center';
	required?: boolean;
	disabled?: boolean;
	readonly?: boolean;
	maxlength?: HTMLInputAttributes['maxlength'];
	max?: HTMLInputAttributes['max'];
	min?: HTMLInputAttributes['min'];
	isError?: boolean;
	oninput?: OnInputElement;
	onfocus?: OnInputFocusElement;
	onblur?: OnInputBlurElement;
	onchange?: OnChangeElement;
	onkeypress?: OnKeypressElement;
}

export interface InputNumProps extends InputProps {
	allowNegative?: boolean;
	allowDecimal?: boolean;
	withSeparator?: boolean;
	separator?: '.' | ',';
	toFixed?: number;
	isErrorReactive?: boolean;
	errorMessage?: string;
	onValidate?: OnValidate;
}

export interface InputCustomProps extends InputProps {
	isErrorReactive?: boolean;
	errorMessage?: string;
	onValidate?: OnValidate;
}
