<script lang="ts">
  import { jsPDF } from 'jspdf';
  let { data } = $props();
  const de = $derived(data.lang === 'de');
  const suffix = $derived(de ? '?lang=de' : '');

  // Form state
  let landlordName = $state('');
  let landlordAddress = $state('');
  let landlordPhone = $state('');
  let landlordEmail = $state('');
  let propertyAddress = $state('');
  let propertyType = $state('');
  let livingArea = $state('');
  let rooms = $state('');
  let coldRent = $state('');
  let coldOperating = $state('');
  let heating = $state('');
  let warmRent = $state('');
  let deposit = $state('');
  let depositInstallments = $state('');
  let startDate = $state('');
  let term = $state('unbefristet');
  let noticePeriod = $state('');
  let tenantName = $state('Michael Banucu');
  let notes = $state('');

  // Hash-coded offer data (base64 JSON in URL hash)
  let offerHash = $state('');
  let linkCopied = $state(false);
  let offerLoaded = $state(false);
  let generated = $state(false);

  // Base64url encode/decode helpers (UTF-8 safe via TextEncoder/TextDecoder)
  function base64urlEncode(str: string): string {
    const bytes = new TextEncoder().encode(str);
    let binary = '';
    for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
    return btoa(binary)
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=+$/, '');
  }
  function base64urlDecode(str: string): string {
    let s = str.replace(/-/g, '+').replace(/_/g, '/');
    while (s.length % 4) s += '=';
    const binary = atob(s);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }

  // On mount: try to decode offer from URL hash and prefill form
  // Runs only once on the client to avoid SSR issues and re-runs
  $effect(() => {
    if (offerLoaded) return;
    if (typeof window === 'undefined') return;
    const match = window.location.hash.match(/^#offer=([a-zA-Z0-9_\-]+)$/);
    if (match) {
      try {
        const raw = base64urlDecode(match[1]);
        const parsed = JSON.parse(raw);
        landlordName = parsed.landlordName || '';
        landlordAddress = parsed.landlordAddress || '';
        landlordPhone = parsed.landlordPhone || '';
        landlordEmail = parsed.landlordEmail || '';
        propertyAddress = parsed.propertyAddress || '';
        propertyType = parsed.propertyType || '';
        livingArea = parsed.livingArea || '';
        rooms = parsed.rooms || '';
        coldRent = parsed.coldRent || '';
        coldOperating = parsed.coldOperating || '';
        heating = parsed.heating || '';
        warmRent = parsed.warmRent || '';
        deposit = parsed.deposit || '';
        depositInstallments = parsed.depositInstallments || '';
        startDate = parsed.startDate || '';
        term = parsed.term || 'unbefristet';
        noticePeriod = parsed.noticePeriod || '';
        tenantName = parsed.tenantName || 'Michael Banucu';
        notes = parsed.notes || '';
      } catch (e) {
        // ignore invalid hash
      }
    }
    offerLoaded = true;
  });

  function num(v: string): string {
    return v.trim() || '—';
  }

  // Build a base64url-encoded hash of the current form state
  function buildOfferHash(): string {
    const data = {
      landlordName,
      landlordAddress,
      landlordPhone,
      landlordEmail,
      propertyAddress,
      propertyType,
      livingArea,
      rooms,
      coldRent,
      coldOperating,
      heating,
      warmRent,
      deposit,
      depositInstallments,
      startDate,
      term,
      noticePeriod,
      tenantName,
      notes,
    };
    return base64urlEncode(JSON.stringify(data));
  }

  // Generate and copy the shareable link to clipboard
  async function generateAndCopyLink() {
    const hash = buildOfferHash();
    offerHash = hash;
    const langParam = `?lang=${data.lang}`;
    const url = `${window.location.origin}${window.location.pathname}${langParam}#offer=${hash}`;
    try {
      await navigator.clipboard.writeText(url);
      linkCopied = true;
      setTimeout(() => (linkCopied = false), 2000);
    } catch {
      // fallback: just set the hash in URL manually
      window.location.hash = `#offer=${hash}`;
    }
  }

  function buildDoc(): jsPDF {
    const doc = new jsPDF();
    const title = de ? 'Mietangebot (unverbindlich)' : 'Rental Offer (non-binding)';
    doc.setFontSize(16);
    doc.text(title, 20, 20);
    doc.setFontSize(10);
    let y = 32;
    const line = (label: string, value: string) => {
      doc.text(`${label}: ${value}`, 20, y);
      y += 7;
    };

    doc.setFontSize(12);
    doc.text(de ? 'Vermieter' : 'Landlord', 20, y);
    y += 7;
    doc.setFontSize(10);
    line(de ? 'Name' : 'Name', num(landlordName));
    line(de ? 'Anschrift' : 'Address', num(landlordAddress));
    line(de ? 'Telefon' : 'Phone', num(landlordPhone));
    line('E-Mail', num(landlordEmail));

    y += 4;
    doc.setFontSize(12);
    doc.text(de ? 'Objekt' : 'Property', 20, y);
    y += 7;
    doc.setFontSize(10);
    line(de ? 'Anschrift' : 'Address', num(propertyAddress));
    line(de ? 'Art' : 'Type', num(propertyType));
    line(de ? 'Wohnfläche' : 'Living area', num(livingArea) + (livingArea ? ' m²' : ''));
    line(de ? 'Zimmer' : 'Rooms', num(rooms));

    y += 4;
    doc.setFontSize(12);
    doc.text(de ? 'Miete' : 'Rent', 20, y);
    y += 7;
    doc.setFontSize(10);
    line(de ? 'Kaltmiete (monatlich)' : 'Cold rent (monthly)', num(coldRent) + (coldRent ? ' €' : ''));
    line(de ? 'Kalte Nebenkosten (monatlich)' : 'Cold operating costs (monthly)', num(coldOperating) + (coldOperating ? ' €' : ''));
    line(de ? 'Heizkosten (monatlich)' : 'Heating (monthly)', num(heating) + (heating ? ' €' : ''));
    line(de ? 'Warmmiete gesamt (monatlich)' : 'Total warm rent (monthly)', num(warmRent) + (warmRent ? ' €' : ''));
    line(de ? 'Kaution' : 'Deposit', num(deposit) + (deposit ? ' €' : ''));
    line(de ? 'Kaution in Raten' : 'Deposit in installments', num(depositInstallments));

    y += 4;
    doc.setFontSize(12);
    doc.text(de ? 'Vertragsdaten' : 'Contract details', 20, y);
    y += 7;
    doc.setFontSize(10);
    line(de ? 'Mietbeginn' : 'Start date', num(startDate));
    line(de ? 'Mietdauer' : 'Term', num(term));
    line(de ? 'Kündigungsfrist' : 'Notice period', num(noticePeriod));

    y += 4;
    doc.setFontSize(12);
    doc.text(de ? 'Mieter' : 'Tenant', 20, y);
    y += 7;
    doc.setFontSize(10);
    line(de ? 'Name' : 'Name', num(tenantName));

    if (notes.trim()) {
      y += 4;
      doc.setFontSize(12);
      doc.text(de ? 'Anmerkungen' : 'Notes', 20, y);
      y += 7;
      doc.setFontSize(10);
      const lines = doc.splitTextToSize(notes, 170);
      doc.text(lines, 20, y);
      y += lines.length * 5 + 4;
    }

    y += 6;
    doc.setFontSize(9);
    const disclaimer = de
      ? 'Dieses Mietangebot ist unverbindlich und dient der Kostenprüfung durch das Jobcenter Karlsruhe.'
      : 'This rental offer is non-binding and is intended for cost review by the Jobcenter Karlsruhe.';
    doc.text(disclaimer, 20, y);

    return doc;
  }

  function downloadPdf() {
    const doc = buildDoc();
    doc.save('mietangebot.pdf');
    generated = true;
    setTimeout(() => (generated = false), 2000);
  }

</script>

<h1 class="text-3xl font-bold tracking-tight">{de ? 'Mietangebot-Generator' : 'Rental Offer Generator'}</h1>
<p class="mt-3 max-w-2xl text-[var(--muted)]">
      {de
    ? 'Füllen Sie die Parameter aus. Die Vorschau aktualisiert sich in Echtzeit.'
    : 'Fill in the parameters. The preview updates in real time.'}
</p>

<div class="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
  <!-- Form -->
  <form onsubmit={(e) => { e.preventDefault(); downloadPdf(); }} class="space-y-6">
    <section class="rounded-xl border border-[var(--line)] bg-[var(--card)] p-5 space-y-3">
      <h2 class="text-xl font-semibold">{de ? 'Vermieter' : 'Landlord'}</h2>
      <div>
        <label class="mb-1 block text-sm text-[var(--muted)]">{de ? 'Name' : 'Name'}</label>
        <input bind:value={landlordName} type="text" class="w-full rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3 py-2" />
      </div>
      <div>
        <label class="mb-1 block text-sm text-[var(--muted)]">{de ? 'Anschrift' : 'Address'}</label>
        <input bind:value={landlordAddress} type="text" class="w-full rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3 py-2" />
      </div>
      <div>
        <label class="mb-1 block text-sm text-[var(--muted)]">{de ? 'Telefon' : 'Phone'}</label>
        <input bind:value={landlordPhone} type="text" class="w-full rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3 py-2" />
      </div>
      <div>
        <label class="mb-1 block text-sm text-[var(--muted)]">E-Mail</label>
        <input bind:value={landlordEmail} type="email" class="w-full rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3 py-2" />
      </div>
    </section>

    <section class="rounded-xl border border-[var(--line)] bg-[var(--card)] p-5 space-y-3">
      <h2 class="text-xl font-semibold">{de ? 'Objekt' : 'Property'}</h2>
      <div>
        <label class="mb-1 block text-sm text-[var(--muted)]">{de ? 'Anschrift' : 'Address'}</label>
        <input bind:value={propertyAddress} type="text" class="w-full rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3 py-2" />
      </div>
      <div>
        <label class="mb-1 block text-sm text-[var(--muted)]">{de ? 'Art (z. B. Zimmer in WG, Wohnung)' : 'Type (e.g. room in shared flat, apartment)'}</label>
        <input bind:value={propertyType} type="text" class="w-full rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3 py-2" />
      </div>
      <div class="grid grid-cols-2 gap-3">
        <div>
          <label class="mb-1 block text-sm text-[var(--muted)]">{de ? 'Wohnfläche (m²)' : 'Living area (m²)'}</label>
          <input bind:value={livingArea} type="text" class="w-full rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3 py-2" />
        </div>
        <div>
          <label class="mb-1 block text-sm text-[var(--muted)]">{de ? 'Zimmer' : 'Rooms'}</label>
          <input bind:value={rooms} type="text" class="w-full rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3 py-2" />
        </div>
      </div>
    </section>

    <section class="rounded-xl border border-[var(--line)] bg-[var(--card)] p-5 space-y-3">
      <h2 class="text-xl font-semibold">{de ? 'Miete' : 'Rent'}</h2>
      <div class="grid grid-cols-2 gap-3">
        <div>
          <label class="mb-1 block text-sm text-[var(--muted)]">{de ? 'Kaltmiete (€/Monat)' : 'Cold rent (€/month)'}</label>
          <input bind:value={coldRent} type="text" class="w-full rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3 py-2" />
        </div>
        <div>
          <label class="mb-1 block text-sm text-[var(--muted)]">{de ? 'Kalte Nebenkosten (€/Monat)' : 'Cold operating costs (€/month)'}</label>
          <input bind:value={coldOperating} type="text" class="w-full rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3 py-2" />
        </div>
        <div>
          <label class="mb-1 block text-sm text-[var(--muted)]">{de ? 'Heizkosten (€/Monat)' : 'Heating (€/month)'}</label>
          <input bind:value={heating} type="text" class="w-full rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3 py-2" />
        </div>
        <div>
          <label class="mb-1 block text-sm text-[var(--muted)]">{de ? 'Warmmiete gesamt (€/Monat)' : 'Total warm rent (€/month)'}</label>
          <input bind:value={warmRent} type="text" class="w-full rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3 py-2" />
        </div>
        <div>
          <label class="mb-1 block text-sm text-[var(--muted)]">{de ? 'Kaution (€)' : 'Deposit (€)'}</label>
          <input bind:value={deposit} type="text" class="w-full rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3 py-2" />
        </div>
        <div>
          <label class="mb-1 block text-sm text-[var(--muted)]">{de ? 'Kaution in Raten' : 'Deposit in installments'}</label>
          <input bind:value={depositInstallments} type="text" class="w-full rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3 py-2" />
        </div>
      </div>
    </section>

    <section class="rounded-xl border border-[var(--line)] bg-[var(--card)] p-5 space-y-3">
      <h2 class="text-xl font-semibold">{de ? 'Vertragsdaten' : 'Contract details'}</h2>
      <div class="grid grid-cols-2 gap-3">
        <div>
          <label class="mb-1 block text-sm text-[var(--muted)]">{de ? 'Mietbeginn' : 'Start date'}</label>
          <input bind:value={startDate} type="text" placeholder="z. B. 01.02.2027" class="w-full rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3 py-2" />
        </div>
        <div>
          <label class="mb-1 block text-sm text-[var(--muted)]">{de ? 'Mietdauer' : 'Term'}</label>
          <select bind:value={term} class="w-full rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3 py-2">
            <option value="unbefristet">{de ? 'Unbefristet' : 'Indefinite'}</option>
            <option value="befristet">{de ? 'Befristet' : 'Fixed term'}</option>
          </select>
        </div>
      </div>
      <div>
        <label class="mb-1 block text-sm text-[var(--muted)]">{de ? 'Kündigungsfrist' : 'Notice period'}</label>
        <input bind:value={noticePeriod} type="text" class="w-full rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3 py-2" />
      </div>
    </section>

    <section class="rounded-xl border border-[var(--line)] bg-[var(--card)] p-5 space-y-3">
      <h2 class="text-xl font-semibold">{de ? 'Mieter' : 'Tenant'}</h2>
      <div>
        <label class="mb-1 block text-sm text-[var(--muted)]">{de ? 'Name' : 'Name'}</label>
        <input bind:value={tenantName} type="text" class="w-full rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3 py-2" />
      </div>
    </section>

    <section class="rounded-xl border border-[var(--line)] bg-[var(--card)] p-5 space-y-3">
      <h2 class="text-xl font-semibold">{de ? 'Anmerkungen' : 'Notes'}</h2>
      <textarea bind:value={notes} rows="4" class="w-full rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3 py-2"></textarea>
    </section>

    <button type="submit" class="rounded-full bg-[#238636] px-6 py-2.5 font-semibold text-white transition hover:bg-[#2ea043]">
      {de ? 'PDF herunterladen' : 'Download PDF'}
    </button>

    <div class="mt-4 space-y-2">
      <button type="button" onclick={generateAndCopyLink}
        class="rounded-full border border-[var(--line)] bg-[var(--card)] px-6 py-2.5 font-semibold text-[var(--text)] transition hover:bg-[var(--line)]">
        {de ? 'Link kopieren' : 'Copy link'}
      </button>
      {#if linkCopied}
        <p class="text-sm text-[#3fb950]" role="status">
          {de ? 'Link in Zwischenablage kopiert.' : 'Link copied to clipboard.'}
        </p>
      {/if}
      {#if offerHash}
        <p class="text-xs text-[var(--muted)] break-all">
          {de ? 'Angebot-Code' : 'Offer code'}: {offerHash}
        </p>
      {/if}
    </div>

    {#if generated}
      <p class="text-sm text-[#3fb950]" role="status">
        {de ? 'PDF wurde heruntergeladen.' : 'PDF downloaded.'}
      </p>
    {/if}
  </form>

  <!-- Live HTML preview (updates in real time, no iframe refresh) -->
  <div class="sticky top-20 h-[calc(100vh-6rem)] max-w-2xl mx-auto">
    <h2 class="text-xl font-semibold mb-3">{de ? 'Vorschau' : 'Preview'}</h2>
    <div class="bg-white rounded-xl p-6 shadow-md overflow-y-auto h-full"
      style="color: #1f2937">
      <h3 class="text-lg font-bold mb-4">{de ? 'Mietangebot (unverbindlich)' : 'Rental Offer (non-binding)'}</h3>

      <div class="space-y-4 text-sm">
        <div>
          <h4 class="font-semibold text-base mb-1">{de ? 'Vermieter' : 'Landlord'}</h4>
          <p>{de ? 'Name' : 'Name'}: {num(landlordName)}</p>
          <p>{de ? 'Anschrift' : 'Address'}: {num(landlordAddress)}</p>
          <p>{de ? 'Telefon' : 'Phone'}: {num(landlordPhone)}</p>
          <p>E-Mail: {num(landlordEmail)}</p>
        </div>

        <div>
          <h4 class="font-semibold text-base mb-1">{de ? 'Objekt' : 'Property'}</h4>
          <p>{de ? 'Anschrift' : 'Address'}: {num(propertyAddress)}</p>
          <p>{de ? 'Art' : 'Type'}: {num(propertyType)}</p>
          <p>{de ? 'Wohnfläche' : 'Living area'}: {num(livingArea)}{livingArea ? ' m²' : ''}</p>
          <p>{de ? 'Zimmer' : 'Rooms'}: {num(rooms)}</p>
        </div>

        <div>
          <h4 class="font-semibold text-base mb-1">{de ? 'Miete' : 'Rent'}</h4>
          <p>{de ? 'Kaltmiete (monatlich)' : 'Cold rent (monthly)'}: {num(coldRent)}{coldRent ? ' €' : ''}</p>
          <p>{de ? 'Kalte Nebenkosten (monatlich)' : 'Cold operating costs (monthly)'}: {num(coldOperating)}{coldOperating ? ' €' : ''}</p>
          <p>{de ? 'Heizkosten (monatlich)' : 'Heating (monthly)'}: {num(heating)}{heating ? ' €' : ''}</p>
          <p>{de ? 'Warmmiete gesamt (monatlich)' : 'Total warm rent (monthly)'}: {num(warmRent)}{warmRent ? ' €' : ''}</p>
          <p>{de ? 'Kaution' : 'Deposit'}: {num(deposit)}{deposit ? ' €' : ''}</p>
          <p>{de ? 'Kaution in Raten' : 'Deposit in installments'}: {num(depositInstallments)}</p>
        </div>

        <div>
          <h4 class="font-semibold text-base mb-1">{de ? 'Vertragsdaten' : 'Contract details'}</h4>
          <p>{de ? 'Mietbeginn' : 'Start date'}: {num(startDate)}</p>
          <p>{de ? 'Mietdauer' : 'Term'}: {num(term)}</p>
          <p>{de ? 'Kündigungsfrist' : 'Notice period'}: {num(noticePeriod)}</p>
        </div>

        <div>
          <h4 class="font-semibold text-base mb-1">{de ? 'Mieter' : 'Tenant'}</h4>
          <p>{de ? 'Name' : 'Name'}: {num(tenantName)}</p>
        </div>

        {#if notes.trim()}
          <div>
            <h4 class="font-semibold text-base mb-1">{de ? 'Anmerkungen' : 'Notes'}</h4>
            <p class="whitespace-pre-wrap">{notes}</p>
          </div>
        {/if}

        <p class="text-xs text-gray-500 mt-4">
          {de
            ? 'Dieses Mietangebot ist unverbindlich und dient der Kostenprüfung durch das Jobcenter Karlsruhe.'
            : 'This rental offer is non-binding and is intended for cost review by the Jobcenter Karlsruhe.'}
        </p>
      </div>
    </div>
  </div>
</div>
