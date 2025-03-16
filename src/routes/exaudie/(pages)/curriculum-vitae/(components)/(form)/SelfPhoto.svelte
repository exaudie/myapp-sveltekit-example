<script lang="ts">
	import type { InputFieldScheme } from '$lib/types/InputFieldSchemeType';
	import { isEmptyTo } from '$lib/helpers/DefaultValue';
	import PersonIcon from '$lib/images/icon/person_icon.svg';
	import ButtonIcon from '$lib/components/button/ButtonIcon.svelte';
	import DialogMenu from '$lib/components/dialog/DialogMenu.svelte';
	import DialogCamera from '$lib/components/dialog/DialogCamera.svelte';
	import DialogConfirm from '$lib/components/dialog/DialogConfirm.svelte';
	import DialogUploadFile from '$lib/components/dialog/DialogUploadFile.svelte';

	interface Props {
		photo: InputFieldScheme;
	}

	let { photo = $bindable() }: Props = $props();

	let isShowMenu: boolean = $state(false);
	let isShowCamera: boolean = $state(false);
	let isShowUpload: boolean = $state(false);
	let isShowDeleteConfirm: boolean = $state(false);

	const menuList = ['Capture', 'Upload File', 'Remove'];

	const toggleShowMenu = () => (isShowMenu = !isShowMenu);

	const onMenuClick = (evn: CustomEvent) => {
		switch (evn.detail.index) {
			case 0:
				isShowCamera = true;
				break;

			case 1:
				isShowUpload = true;
				break;

			case 2:
				isShowDeleteConfirm = true;
				break;
		}
	};

	const onSavePhoto = (val: CustomEvent) => (photo.value = val?.detail?.image ?? '');

	const onConfirmDelete = () => (photo.value = '');
</script>

<DialogCamera bind:isShow={isShowCamera} on:Save={onSavePhoto} />

<DialogUploadFile bind:isShow={isShowUpload} />

<DialogConfirm
	bind:isShow={isShowDeleteConfirm}
	title="Delete"
	titleColor="var(--danger-state)"
	desc="Are you sure you want to delete this file?"
	primaryText="Yes"
	primaryBgColor="var(--danger-state)"
	secondaryText="No"
	on:Confirm={onConfirmDelete}
/>

<section>
	<img
		src={isEmptyTo(photo.value, { defValue: PersonIcon })}
		alt="avatar"
		onerror={() => (photo.value = PersonIcon)}
	/>

	<div>
		<DialogMenu {menuList} bind:isShow={isShowMenu} on:MenuClick={(evn) => onMenuClick(evn)}>
			<ButtonIcon icon={PersonIcon} label="Edit" isOutline={true} onClick={toggleShowMenu} />
		</DialogMenu>
	</div>
</section>

<style>
	section {
		display: flex;
		justify-content: start;
		align-items: center;
	}

	img {
		width: 7em;
		height: 7em;
	}
</style>
