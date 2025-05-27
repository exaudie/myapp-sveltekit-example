import type { ValidateType } from '$lib/types/ValidateType';

export interface OnClick {
	(e?: CustomEvent): void;
}

export interface OnClickOutsite {
	(e?: CustomEvent): void;
}

export interface OnInput {
	(e?: CustomEvent): void;
}

export interface OnFocus {
	(): void;
}

export interface OnBlur {
	(): void;
}

export interface OnChange {
	(e?: CustomEvent): void;
}

export interface OnKeypress {
	(e?: KeyboardEvent): void;
}

export interface OnValidate {
	(value: string): ValidateType;
}

export interface OnRefresh {
	(e?: CustomEvent): void;
}
