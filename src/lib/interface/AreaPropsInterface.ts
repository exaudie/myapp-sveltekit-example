import type {
	OnAreaBlurElement,
	OnAreaFocusElement,
	OnAreaInputElement,
	OnInputElement,
	OnValidate
} from '$lib/types/CustomEventType';
import type { FullAutoFill, HTMLInputAttributes } from 'svelte/elements';

export interface AreaProps {
	id?: string;
	name?: string;
	placeholder?: string;
	autocomplete?: FullAutoFill;
	value: string;
	rows?: number | null;
	valueAlign?: 'start' | 'end' | 'center';
	required?: boolean;
	disabled?: boolean;
	readonly?: boolean;
	maxlength?: HTMLInputAttributes['maxlength'];
	maxHeight?: string;
	autoHeight?: boolean;
	isError?: boolean;
	oninput?: OnAreaInputElement;
	onfocus?: OnAreaFocusElement;
	onblur?: OnAreaBlurElement;
}

export interface AreaCustomProps extends AreaProps {
	isErrorReactive?: boolean;
	errorMessage?: string;
	onValidate?: OnValidate;
}
