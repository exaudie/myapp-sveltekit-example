import type { ValidateType } from '$lib/types/ValidateType';

export type OnClick = <T = void>(e?: T) => void;

export type OnClickOutsite = <T = void>(e?: T) => void;

export type OnRefresh = <T = void>(e?: T) => void;

export type OnChange = <T = void>(e?: T) => void;

export type OnValidate = (value: string) => ValidateType;

export type InputEventType = Event & { currentTarget: EventTarget & HTMLInputElement };
export type InputFocusEventType = FocusEvent & { currentTarget: EventTarget & HTMLInputElement };
export type KeyboardEventType = KeyboardEvent & { currentTarget: EventTarget & HTMLInputElement };
export type AreaFocusEventType = FocusEvent & { currentTarget: EventTarget & HTMLTextAreaElement };

export type OnInputElement = (e?: InputEventType) => void;
export type OnInputFocusElement = (e?: InputFocusEventType) => void;
export type OnInputBlurElement = (e?: InputFocusEventType) => void;
export type OnChangeElement = (e?: InputEventType) => void;
export type OnKeypressElement = (e?: KeyboardEventType) => void;
export type OnAreaFocusElement = (e?: AreaFocusEventType) => void;
export type OnAreaBlurElement = (e?: AreaFocusEventType) => void;
