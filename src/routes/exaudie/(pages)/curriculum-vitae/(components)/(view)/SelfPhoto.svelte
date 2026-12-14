<script lang="ts">
	import { isEmptyTo } from '#lib/helpers/DefaultValue';
	import PersonIcon from '#lib/images/icon/person_icon.svg';

	interface Props {
		photo: string;
	}

	let { photo = $bindable() }: Props = $props();
</script>

<img
	src={isEmptyTo(photo, { defValue: PersonIcon })}
	alt="avatar"
	onerror={() => (photo = PersonIcon)}
/>

<style>
	img {
		width: 7em;
		height: 7em;
	}
</style>
