import type { ValidateType } from '$lib/types/ValidateType';

export type OnClick<T = unknown> = (e?: T) => void;

export type OnClickOutsite<T = unknown> = (e?: T) => void;

export type OnRefresh<T = unknown> = (e?: T) => void;

export type OnChange<T = unknown> = (e?: T) => void;

export type OnFocus<T = unknown> = (e?: T) => void;

export type OnValidate = (value: string) => ValidateType;

export type InputEventType = Event & { currentTarget: EventTarget & HTMLInputElement };
export type InputFocusEventType = FocusEvent & { currentTarget: EventTarget & HTMLInputElement };
export type KeyboardEventType = KeyboardEvent & { currentTarget: EventTarget & HTMLInputElement };

export type OnInputElement = (e?: InputEventType) => void;
export type OnInputFocusElement = (e?: InputFocusEventType) => void;
export type OnInputBlurElement = (e?: InputFocusEventType) => void;
export type OnChangeElement = (e?: InputEventType) => void;
export type OnKeypressElement = (e?: KeyboardEventType) => void;

export type AreaInputEventType = Event & { currentTarget: EventTarget & HTMLTextAreaElement };
export type AreaFocusEventType = FocusEvent & { currentTarget: EventTarget & HTMLTextAreaElement };

export type OnAreaInputElement = (e?: AreaInputEventType) => void;
export type OnAreaFocusElement = (e?: AreaFocusEventType) => void;
export type OnAreaBlurElement = (e?: AreaFocusEventType) => void;
