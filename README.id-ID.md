## Ini adalah cara saya saat melakukan pengembangan dengan menggunakan svelte

- [Mengunci scroll window](#mengunci-scroll-window)
- [Menggunakan Checkbox](#menggunakan-checkbox)
- [Menggunakan Radio button](#menggunakan-radio-button)
- [Menggunakan crypto-js](#menggunakan-crypto-js)

# Mengunci scroll window

Mengunci scroll window

```
<scrip lang="ts">
  let isLock: boolean = $state(false);

  const lockScroll = () => {
    const x = window.scrollX;
    const y = window.scrollY;
    window.onscroll = () => window.scroll(x, y);
  };

  const unLockScroll = () => (window.onscroll = null);

  const onLock = () => {
    isLock = !isLock;

    if (isLock) {
      lockScroll();
      return;
    }

    unLockScroll();
  };
</script>

<button type="button" onclick={onLock}>Toggle lock|unlock</button>
```

Mengunci scroll window menggunakan spesial elemen `<svelte:window/>`

```
<scrip lang="ts">
  let pontX: number = $state(0);
  let pontY: number = $state(0);
  let isLock: boolean = $state(false);

  const onLock = () => (isLock = !isLock);
</script>

<svelte:window
	onscroll={() => (isLock ? scrollTo({ left: pontX, top: pontY }) : null)}
	bind:scrollX={pontX}
	bind:scrollY={pontY}
/>

<button type="button" onclick={onLock}>Toggle lock|unlock</button>
```

# Menggunakan Checkbox

Beberapa pilihan menggunakan checkbox

```
<scrip lang="ts">
  let values: string[] = $state([]);
</script>

<input type="checkbox" bind:group={values} value="pilihan1" />
<input type="checkbox" bind:group={values} value="pilihan2" />
<input type="checkbox" bind:group={values} value="pilihan3" />

<p>Nilai terpilih: {values}</p>
```

Konfirmasi menggunakan checkbox

```
<scrip lang="ts">
  let isAgree: boolean = $state(false);
</script>

<input type="checkbox" bind:checked={isAgree}  />

{#if isAgree}
	<p>Saya setuju</p>
{:else}
	<p>Tidak setuju</p>
{/if}

```

# Menggunakan Radio Button

Satu pilihan menggunakan radio button

```
<scrip lang="ts">
  let value: string = $state('');
</script>

<input type="radio" bind:group={value} value="pilihan1" />
<input type="radio" bind:group={value} value="pilihan2" />
<input type="radio" bind:group={value} value="pilihan3" />

<p>Nilai terpilih: {value}</p>
```

# Menggunakan crypto-js

```
npm install crypto-js
npm install --save @types/crypto-js
```

CryptoJS.AES.encrypt(value, PUBLIC_SECRET_KEY).toString()

CryptoJS.AES.decrypt(value, PUBLIC_SECRET_KEY).toString(CryptoJS.enc.Utf8);
