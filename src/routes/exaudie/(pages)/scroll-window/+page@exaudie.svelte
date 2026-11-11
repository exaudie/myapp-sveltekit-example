<script lang="ts">
	import type { InputFieldScheme } from '$lib/types/InputFieldSchemeType';
	import {
		findFieldError,
		lockScroll,
		scrollIntoView,
		toTopScroll,
		unLockScroll
	} from '$lib/helpers/CommonHelpers';
	import { getDateFormIso } from '$lib/helpers/DateFormaterMoment';
	import { parseToDate } from '$lib/helpers/DateFormatter';
	import FloatButton from '$lib/components/button/FloatButton.svelte';
	import InputDate from '$lib/components/input/InputDate.svelte';
	import InputNumber from '$lib/components/input/InputNumber.svelte';
	import InputText from '$lib/components/input/InputText.svelte';
	import SelectCust from '$lib/components/select/SelectCust.svelte';
	import SelectSearchSv5 from '$lib/components/select/SelectSearchSv5.svelte';
	import NominalExpand from '$lib/helpers/NominalExpand';
	import ArrowTopLine from '$lib/images/icon/arrow_top_line.svg';
	import moment from 'moment';
	import SelectSearch from '$lib/components/select/SelectSearch.svelte';
	import TooltipPortal from '$lib/components/TooltipPortal.svelte';
	import GridLayoutColumn from '$lib/components/layout-style/GridLayoutColumn.svelte';
	import SelectSearchSv52 from '$lib/components/select/SelectSearchSv52.svelte';
	import SelectCustSv53 from '$lib/components/select/SelectCustSv53.svelte';
	import SearchPostalCode from '$lib/components/select/SearchPostalCode.svelte';
	import SearchPostalcodeV52 from '$lib/components/select/SearchPostalcodeV52.svelte';

	type FormShemeType = {
		fieldText: InputFieldScheme;
		fieldNumber: InputFieldScheme;
		fieldDate: InputFieldScheme;
		fieldSelect: InputFieldScheme;
	};

	let valueSelectUker: any = $state();

	let zzzztesvariable: string = '';
	let zzzztesvariable2: string = zzzztesvariable || 'empty';

	let idxFieldError: number = $state(0);
	let isLock: boolean = $state(false);

	let formScheme: FormShemeType = $state({
		fieldText: { id: 'field1', value: '', isError: false, errorMsg: '' },
		fieldNumber: { id: 'field2', value: '', isError: false, errorMsg: '' },
		fieldDate: { id: 'field3', value: '', isError: false, errorMsg: '' },
		fieldSelect: { id: 'field4', value: '', isError: false, errorMsg: '' }
	});

	const initValue: number = 123444555.79;

	const source = '2024-07-18T00:46:08.327Z';
	const sourceDate = new Date(source);
	const dateUtc = new Date(sourceDate.toLocaleString('en-US', { timeZone: 'UTC' }));
	const opt: Intl.DateTimeFormatOptions = {
		year: 'numeric',
		month: 'short',
		day: '2-digit',
		hour: 'numeric',
		minute: 'numeric',
		hourCycle: 'h24',
		hour12: true
	};
	const newFormat = new Intl.DateTimeFormat('default', opt).format(dateUtc);

	const dataList = [
		'Utamii',
		'Kania Utami',
		'Dinda Yulianti',
		'Citra Rahmawati',
		'Halima Hariyah',
		'Anastasia Haryanti',
		'Suwito Mulyadi',
		'Wawan Situmorang',
		'Didin Hastuti',
		'Mansur Puspitasari',
		'Riski Rohmah',
		'Gunawan Simanjuntak',
		'Suparman Simanjuntak',
		'Mansur Puspitasari Riski Rohmah Gunawan Simanjuntak Suparman Simanjuntak'
	];

	const onLock = () => {
		isLock = !isLock;

		if (isLock) {
			lockScroll();
			return;
		}

		unLockScroll();
	};

	const onScrollError = () => {
		const objKeys = Object.keys(formScheme);

		objKeys.forEach((val) => {
			const keyVal = val as keyof FormShemeType;
			formScheme[keyVal].isError = false;
			formScheme[keyVal].errorMsg = '';
		});

		const keyObj = objKeys[idxFieldError] as keyof FormShemeType;
		formScheme[keyObj].isError = true;
		formScheme[keyObj].errorMsg = 'Required';

		const fieldError = findFieldError({ scheme: formScheme });

		idxFieldError = idxFieldError < objKeys.length - 1 ? idxFieldError + 1 : 0;

		if (!fieldError) return;

		scrollIntoView({ elementId: `#${fieldError?.id ?? ''}` });
	};

	const onScrollToField = () =>
		scrollIntoView({ elementId: `#${formScheme?.fieldDate?.id ?? ''}` });

	const onScrollToFieldFocus = () =>
		scrollIntoView({ elementId: `#${formScheme?.fieldNumber?.id ?? ''}`, isFocus: true });

	formScheme.fieldDate.value = moment(source).format('YYYY-MM-DD');
</script>

<FloatButton icon={ArrowTopLine} onClick={() => toTopScroll({ scrollPoint: 0 })} />

<article>
	<div>
		<h5>title</h5>
		<p>Nilai awal : {initValue}</p>
	</div>

	<div>
		<h5>title</h5>
		<p>toSparator() : {new NominalExpand(`${initValue}`).addSeparator().value}</p>
	</div>

	<div>
		<h5>title</h5>
		<p>source: {source}</p>
	</div>

	<div>
		<h5>title</h5>
		<p>sourceDate: {sourceDate}</p>
	</div>

	<div>
		<h5>title</h5>
		<p>dateUtc: {dateUtc}</p>
	</div>

	<div>
		<h5>title</h5>
		<p>newFormat: {newFormat}</p>
	</div>

	<div>
		<h5>title</h5>
		<p>parseToDate: {parseToDate(source)}</p>
	</div>

	<div>
		<h5>title</h5>
		<p>isoToDateUTC: {getDateFormIso({ isoDate: '' })}</p>
	</div>

	<div>
		<h5>title</h5>
		<p>zzzztesvariable: {zzzztesvariable || 'Empty variabel'}</p>
	</div>

	<div>
		<h5>title</h5>
		<p>zzzztesvariable2: {zzzztesvariable2}</p>
	</div>

	<div>
		<h5>title</h5>
		<p>moment: {moment(source).format('LLLL')}</p>
	</div>

	<div>
		<h5>title</h5>
		<p>moment: {moment(source).format('LLLL')}</p>
	</div>

	<div class="menu-dialog">
		<div class="split">
			<button type="button" popovertarget="men">menu</button>
		</div>
		<div id="men" popover class="menu">menu dialog</div>
	</div>

	<div>
		<h5>title</h5>
		<p>moment: {moment(source).format('LLLL')}</p>
	</div>

	<div>
		<h5>title</h5>
		<p>moment: {moment(source).format('LLLL')}</p>
	</div>

	<div>
		<h5>title</h5>
		<p>moment: {moment(source).format('LLLL')}</p>

		<div style="display: flex;justify-content: space-between;">
			<div>
				<button type="button" onclick={onLock}>Toggle scroll {isLock ? 'unlock' : 'lock'}</button>

				<TooltipPortal text="SvelteKit + TypeScript berhasil dikonfigurasi!">tooltip</TooltipPortal>
			</div>
			<TooltipPortal text="SvelteKit + TypeScript berhasil dikonfigurasi!">tooltip</TooltipPortal>
		</div>
	</div>

	<div>
		<h5>title</h5>
		<p>moment: {moment(source).format('LLLL')}</p>
	</div>

	<div>
		<h5>title</h5>
		<p>moment: {moment(source).format('LLLL')}</p>
	</div>

	<div>
		<h5>title</h5>
		<p>moment: {moment(source).format('LLLL')}</p>
	</div>

	<div>
		<h5>title</h5>
		<p>moment: {moment(source).format('LLLL')}</p>
	</div>

	<div>
		<h5>title</h5>
		<p>moment: {moment(source).format('LLLL')}</p>
	</div>

	<div>
		<h5>title</h5>
		<p>moment: {moment(source).format('LLLL')}</p>
	</div>

	<div>
		<h5>title</h5>
		<p>moment: {moment(source).format('LLLL')}</p>
	</div>

	<div>
		<h5>{formScheme?.fieldText?.id ?? ''}</h5>
		<div>
			<InputText
				id={formScheme?.fieldText?.id ?? ''}
				placeholder="Enter a text..."
				bind:value={formScheme.fieldText.value}
				bind:isError={formScheme.fieldText.isError}
				bind:errorMessage={formScheme.fieldText.errorMsg}
			/>
		</div>

		<p>fieldText: {formScheme.fieldText.value}</p>
	</div>

	<div>
		<h4>What is Lorem Ipsum?</h4>
		<p>
			<strong>Lorem Ipsum</strong> is simply dummy text of the printing and typesetting industry. Lorem
			Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer
			took a galley of type and scrambled it to make a type specimen book. It has survived not only five
			centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was
			popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and
			more recently with desktop publishing software like Aldus PageMaker including versions of Lorem
			Ipsum.
		</p>
	</div>

	<div>
		<h5>{formScheme?.fieldNumber?.id ?? ''}</h5>
		<div>
			<InputNumber
				id={formScheme?.fieldNumber?.id ?? ''}
				placeholder="Enter a nominal..."
				bind:value={formScheme.fieldNumber.value}
				bind:isError={formScheme.fieldNumber.isError}
				bind:errorMessage={formScheme.fieldNumber.errorMsg}
			/>
		</div>
		<p>fieldNumber: {formScheme.fieldNumber.value}</p>
	</div>

	<div>
		<h5>{formScheme?.fieldDate?.id ?? ''}</h5>
		<div>
			<InputDate
				id={formScheme?.fieldDate?.id ?? ''}
				bind:value={formScheme.fieldDate.value}
				bind:isError={formScheme.fieldDate.isError}
				bind:errorMessage={formScheme.fieldDate.errorMsg}
			/>
		</div>
		<p>fieldDate: {formScheme.fieldDate.value}</p>
	</div>

	<div>
		<h4>Why do we use it?</h4>
		<p>
			It is a long established fact that a reader will be distracted by the readable content of a
			page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less
			normal distribution of letters, as opposed to using 'Content here, content here', making it
			look like readable English. Many desktop publishing packages and web page editors now use
			Lorem Ipsum as their default model text, and a search for 'lorem ipsum' will uncover many web
			sites still in their infancy. Various versions have evolved over the years, sometimes by
			accident, sometimes on purpose (injected humour and the like).
		</p>
	</div>

	<div>
		<h4>Where does it come from?</h4>
		<p>
			Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of
			classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a
			Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin
			words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in
			classical literature, discovered the undoubtable source. Lorem Ipsum comes from sections
			1.10.32 and 1.10.33 of "de Finibus Bonorum et Malorum" (The Extremes of Good and Evil) by
			Cicero, written in 45 BC. This book is a treatise on the theory of ethics, very popular during
			the Renaissance. The first line of Lorem Ipsum, "Lorem ipsum dolor sit amet..", comes from a
			line in section 1.10.32.
		</p>
		<p>
			The standard chunk of Lorem Ipsum used since the 1500s is reproduced below for those
			interested. Sections 1.10.32 and 1.10.33 from "de Finibus Bonorum et Malorum" by Cicero are
			also reproduced in their exact original form, accompanied by English versions from the 1914
			translation by H. Rackham.
		</p>
	</div>

	<div>
		<h5>{formScheme?.fieldSelect?.id ?? ''}</h5>
		<div>
			<SelectCust
				id={formScheme?.fieldSelect?.id ?? ''}
				placeholder="Selection"
				bind:value={formScheme.fieldSelect.value}
				bind:isError={formScheme.fieldSelect.isError}
				bind:errorMessage={formScheme.fieldSelect.errorMsg}
			>
				<option value="" disabled>Pilih</option>
				<option value="1">Pilih 1</option>
				<option value="2">Pilih 2</option>
			</SelectCust>
		</div>
		<p>fieldSelect: {formScheme.fieldSelect.value}</p>
	</div>

	<div>
		<SelectSearchSv5
			id="SelectSearchSv5"
			placeholder="SelectSearchSv5"
			optionsData={dataList.map((val) => ({ value: val, label: val })).toSorted()}
			value=""
		/>
	</div>

	<div>
		<SelectSearch
			id="SelectSearch"
			placeholder="SelectSearch"
			optionsData={dataList
				.map((val) => ({ value: val, label: val }))
				.toSorted((a, b) => (a.label > b.label ? 1 : -1))}
			value=""
		/>
	</div>

	<div>
		<h4>Where can I get some?</h4>
		<p>
			There are many variations of passages of Lorem Ipsum available, but the majority have suffered
			alteration in some form, by injected humour, or randomised words which don't look even
			slightly believable. If you are going to use a passage of Lorem Ipsum, you need to be sure
			there isn't anything embarrassing hidden in the middle of text. All the Lorem Ipsum generators
			on the Internet tend to repeat predefined chunks as necessary, making this the first true
			generator on the Internet. It uses a dictionary of over 200 Latin words, combined with a
			handful of model sentence structures, to generate Lorem Ipsum which looks reasonable. The
			generated Lorem Ipsum is therefore always free from repetition, injected humour, or
			non-characteristic words etc.
		</p>
	</div>

	<div>
		<h4>The standard Lorem Ipsum passage, used since the 1500s</h4>
		<p>
			"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
			labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco
			laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in
			voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat
			non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
		</p>
	</div>

	<div>
		<h4>Section 1.10.32 of "de Finibus Bonorum et Malorum", written by Cicero in 45 BC</h4>
		<p>
			"Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque
			laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto
			beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut
			odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.
			Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit,
			sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat
			voluptatem. Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit
			laboriosam, nisi ut aliquid ex ea commodi consequatur? Quis autem vel eum iure reprehenderit
			qui in ea voluptate velit esse quam nihil molestiae consequatur, vel illum qui dolorem eum
			fugiat quo voluptas nulla pariatur?"
		</p>
	</div>

	<div>
		<h4>1914 translation by H. Rackham</h4>
		<p>
			"But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain
			was born and I will give you a complete account of the system, and expound the actual
			teachings of the great explorer of the truth, the master-builder of human happiness. No one
			rejects, dislikes, or avoids pleasure itself, because it is pleasure, but because those who do
			not know how to pursue pleasure rationally encounter consequences that are extremely painful.
			Nor again is there anyone who loves or pursues or desires to obtain pain of itself, because it
			is pain, but because occasionally circumstances occur in which toil and pain can procure him
			some great pleasure. To take a trivial example, which of us ever undertakes laborious physical
			exercise, except to obtain some advantage from it? But who has any right to find fault with a
			man who chooses to enjoy a pleasure that has no annoying consequences, or one who avoids a
			pain that produces no resultant pleasure?"
		</p>
		<GridLayoutColumn>
			<SearchPostalCode
				value=""
				placeholder="Search..."
				provinsiList={['Jawa Tengan', 'Jawa Timur', 'Jawa Barat', 'DKI Jakarta']}
			/>
			
			<SearchPostalCode value="" placeholder="Search..." />
		</GridLayoutColumn>
	</div>

	<div>
		<h4>Section 1.10.33 of "de Finibus Bonorum et Malorum", written by Cicero in 45 BC</h4>
		<p>
			"At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium
			voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati
			cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est
			laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio. Nam libero
			tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime
			placeat facere possimus, omnis voluptas assumenda est, omnis dolor repellendus. Temporibus
			autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet ut et
			voluptates repudiandae sint et molestiae non recusandae. Itaque earum rerum hic tenetur a
			sapiente delectus, ut aut reiciendis voluptatibus maiores alias consequatur aut perferendis
			doloribus asperiores repellat."
		</p>

		<GridLayoutColumn>
			<SelectSearchSv52
				value=""
				placeholder="Search..."
				optionsDataList={[
					{ value: '1123', label: 'Semarang' },
					{ value: '143', label: 'Jakarta' },
					{ value: '432', label: 'Yogyakarta' }
				]}
			/>

			<SelectCustSv53
				dataList={[
					{
						value: 'Kantor Pusat Menara Brilian',
						value2: 'Jakarta Selatan, DKI Jakarta'
					},
					{
						value: 'CB Menara Brillian',
						value2: 'Jakarta Selatan, DKI Jakarta'
					},
					{
						value: 'CB Warung Jati',
						value2: 'Jakarta Selatan, DKI Jakarta'
					},
					{
						value: 'CB Bekasi',
						value2: 'Bekasi, Jawa Barat'
					},
					{
						value: 'CB Solo',
						value2: 'Solo, Jawa Tengah'
					}
				]}
				bind:value={valueSelectUker}
			/>
		</GridLayoutColumn>

		<GridLayoutColumn>
			<span></span>

			<span>{valueSelectUker}</span>
		</GridLayoutColumn>
	</div>

	<div>
		<h4>1914 translation by H. Rackham</h4>
		<p>
			"On the other hand, we denounce with righteous indignation and dislike men who are so beguiled
			and demoralized by the charms of pleasure of the moment, so blinded by desire, that they
			cannot foresee the pain and trouble that are bound to ensue; and equal blame belongs to those
			who fail in their duty through weakness of will, which is the same as saying through shrinking
			from toil and pain. These cases are perfectly simple and easy to distinguish. In a free hour,
			when our power of choice is untrammelled and when nothing prevents our being able to do what
			we like best, every pleasure is to be welcomed and every pain avoided. But in certain
			circumstances and owing to the claims of duty or the obligations of business it will
			frequently occur that pleasures have to be repudiated and annoyances accepted. The wise man
			therefore always holds in these matters to this principle of selection: he rejects pleasures
			to secure other greater pleasures, or else he endures pains to avoid worse pains."
		</p>
	</div>

	<div>
		<h4>Button</h4>
		<div>
			<button type="button" onclick={onScrollToField}>
				<span>Scroll to field</span>
			</button>

			<button type="button" onclick={onScrollToFieldFocus}>
				<span>Scroll to field and focus</span>
			</button>

			<button type="button" onclick={onScrollError}>
				<span>Scroll to error field</span>
			</button>
		</div>
	</div>
</article>

<style>
	* {
		margin: 0;
		padding: 0;
		-webkit-box-sizing: border-box;
		-moz-box-sizing: border-box;
		box-sizing: border-box;
	}

	article,
	article > div {
		display: flex;
		flex-direction: column;
		gap: 16px;

		div {
			gap: 4px;

			p {
				border: 1px solid orange;
				background-color: rgba(255, 166, 0, 0.235);
			}
		}

		button {
			cursor: pointer;
			padding: 8px 12px;
		}
	}

	.menu-dialog {
		border: 1px solid red;
		overflow: hidden;

		.split {
			anchor-name: --split;
		}

		.menu {
			inset: auto;
			position-anchor: --split;
			top: anchor(bottom);
			left: anchor(left);
			margin: 4px 0 0;
			padding: 8px;
			outline: none;
			border: 1px solid grey;
		}
	}
</style>
