import type { ValidateType } from '$lib/types/ValidateType';

export interface OnClick {
	(e: Event): void;
}

export interface OnInput {
	(): void;
}

export interface OnFocus {
	(): void;
}

export interface OnBlur {
	(): void;
}

export interface OnChange {
	(): void;
}

export interface OnKeypress {
	(e: KeyboardEvent): void;
}

export interface OnValidate {
	(value: string): ValidateType;
}
