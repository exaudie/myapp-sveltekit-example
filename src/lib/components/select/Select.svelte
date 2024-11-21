<script lang="ts">
	interface Props {
		id?: string;
		name?: string;
		placeholder?: string;
		value?: string;
		isError?: boolean;
		children?: import('svelte').Snippet;
	}

	let {
		id = '',
		name = '',
		placeholder = '',
		value = $bindable(''),
		isError = false,
		children
	}: Props = $props();
</script>

<select
	{id}
	{name}
	bind:value
	class="customize"
	class:error-border={isError}
	class:text-empty={value == ''}
>
	<option value="" disabled={true} selected={true} hidden={true}>{placeholder}</option>
	{@render children?.()}
</select>

<style>
	select {
		background-color: white;
		border: thin solid #99a0af;
		border-radius: 4px;
		color: var(--text-primary);
		display: inline-block;
		font: inherit;
		line-height: 1.5em;
		padding: 0.5em 3.5em 0.5em 1em;
		text-overflow: ellipsis;
	}

	.error-border {
		border: 1px solid var(--danger-state);
	}

	.text-empty {
		color: var(--text-secondary);
	}
</style>
