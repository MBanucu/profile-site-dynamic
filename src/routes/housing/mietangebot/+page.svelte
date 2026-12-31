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
  let yearBuilt = $state('');
  let coldRent = $state('');
  let coldOperating = $state('');
  let heating = $state('');
  let heatingType = $state('');
  let hotWater = $state('');
  let heatingPayment = $state('');
  let warmRent = $state('');
  let flatRate = $state(false);
  let parkingCost = $state('');
  let furnitureCost = $state('');
  let stepRent = $state('');
  let deposit = $state('');
  let depositInstallments = $state('');
  let startDate = $state('');
  let term = $state('');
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
    // Accept both padded and unpadded input; strip any existing padding
    // before re-padding so trailing "=" in the URL hash does not break decoding.
    let s = str.replace(/-/g, '+').replace(/_/g, '/').replace(/=+$/, '');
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
    // Accept the full base64 / base64url alphabet (including padding) so that
    // offer links carrying trailing "=" (or standard base64 chars) still decode.
    const match = window.location.hash.match(/^#offer=(.+)$/);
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
        yearBuilt = parsed.yearBuilt || '';
        coldRent = parsed.coldRent || '';
        coldOperating = parsed.coldOperating || '';
        heating = parsed.heating || '';
        heatingType = parsed.heatingType || '';
        hotWater = parsed.hotWater || '';
        heatingPayment = parsed.heatingPayment || '';
        warmRent = parsed.warmRent || '';
        flatRate = parsed.flatRate === true;
        parkingCost = parsed.parkingCost || '';
        furnitureCost = parsed.furnitureCost || '';
        stepRent = parsed.stepRent || '';
        deposit = parsed.deposit || '';
        depositInstallments = parsed.depositInstallments || '';
        startDate = parsed.startDate || '';
        term = parsed.term || '';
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

  // Shared A4 document layout. Both buildDoc() and the HTML preview use these
  // items so content, order and positions stay the same.
  // Units: millimetres from the top-left corner of the A4 page; sizes in pt.
  type LayoutItem =
    | { kind: 'text'; text: string; x: number; y: number; size: number }
    | { kind: 'notes'; lines: string[]; x: number; y: number; size: number; width: number };

  let measureDoc: jsPDF | null = null;
  function splitNotes(text: string): string[] {
    if (typeof window === 'undefined') return text.split(/\r?\n/);
    measureDoc ??= new jsPDF();
    return measureDoc.splitTextToSize(text, 170);
  }

  const layout = $derived.by<LayoutItem[]>(() => {
    const items: LayoutItem[] = [];
    const title = de ? 'Mietangebot (unverbindlich)' : 'Rental Offer (non-binding)';
    items.push({ kind: 'text', text: title, x: 20, y: 20, size: 16 });
    let y = 32;
    const line = (label: string, value: string) => {
      items.push({ kind: 'text', text: `${label}: ${value}`, x: 20, y, size: 10 });
      y += 7;
    };
    const pair = (l1: string, v1: string, l2: string, v2: string) => {
      items.push({ kind: 'text', text: `${l1}: ${v1}`, x: 20, y, size: 10 });
      items.push({ kind: 'text', text: `${l2}: ${v2}`, x: 115, y, size: 10 });
      y += 7;
    };
    const heading = (text: string) => {
      items.push({ kind: 'text', text, x: 20, y, size: 12 });
      y += 7;
    };

    heading(de ? 'Vermieter' : 'Landlord');
    line('Name', num(landlordName));
    line(de ? 'Anschrift' : 'Address', num(landlordAddress));
    line(de ? 'Telefon' : 'Phone', num(landlordPhone));
    line('E-Mail', num(landlordEmail));

    y += 4;
    heading(de ? 'Objekt' : 'Property');
    line(de ? 'Anschrift' : 'Address', num(propertyAddress));
    line(de ? 'Art' : 'Type', num(propertyType));
    line(de ? 'Wohnfläche' : 'Living area', num(livingArea) + (livingArea ? ' m²' : ''));
    pair(de ? 'Zimmer' : 'Rooms', num(rooms), de ? 'Baujahr' : 'Year built', num(yearBuilt));

    y += 4;
    heading(de ? 'Miete' : 'Rent');
    line(de ? 'Kaltmiete (monatlich)' : 'Cold rent (monthly)', num(coldRent) + (coldRent ? ' €' : ''));
    line(de ? 'Kalte Nebenkosten (monatlich)' : 'Cold operating costs (monthly)', num(coldOperating) + (coldOperating ? ' €' : ''));
    line(de ? 'Heizkosten (monatlich)' : 'Heating (monthly)', num(heating) + (heating ? ' €' : ''));
    pair(de ? 'Heizungsart' : 'Heating type', num(heatingType), de ? 'Warmwasser' : 'Hot water', num(hotWater));
    pair(de ? 'Heizkosten-Zahlung' : 'Heating paid to', num(heatingPayment), de ? 'Garage/Stellplatz' : 'Parking', num(parkingCost) + (parkingCost ? ' €' : ''));
    pair(de ? 'Möblierung (€)' : 'Furniture (€)', num(furnitureCost), de ? 'Staffelmiete' : 'Step rent', num(stepRent));
    line(de ? 'Warmmiete gesamt (monatlich)' : 'Total warm rent (monthly)', num(warmRent) + (warmRent ? ' €' : ''));
    if (flatRate) {
      line(de ? 'Mietmodell' : 'Rent model', de ? 'Pauschalmiete (alle Kosten inklusive)' : 'Flat rate (all costs included)');
    }
    line(de ? 'Kaution' : 'Deposit', num(deposit) + (deposit ? ' €' : ''));
    line(de ? 'Kaution in Raten' : 'Deposit in installments', num(depositInstallments));

    y += 4;
    heading(de ? 'Vertragsdaten' : 'Contract details');
    line(de ? 'Mietbeginn' : 'Start date', num(startDate));
    line(de ? 'Mietdauer' : 'Term', num(term));
    line(de ? 'Kündigungsfrist' : 'Notice period', num(noticePeriod));

    y += 4;
    heading(de ? 'Mieter' : 'Tenant');
    line('Name', num(tenantName));

    if (notes.trim()) {
      y += 4;
      heading(de ? 'Anmerkungen' : 'Notes');
      const lines = splitNotes(notes);
      items.push({ kind: 'notes', lines, x: 20, y, size: 10, width: 170 });
      y += lines.length * 5 + 4;
    }

    y += 6;
    items.push({
      kind: 'text',
      text: de
        ? 'Dieses Mietangebot ist unverbindlich und dient der Kostenprüfung durch das Jobcenter Karlsruhe.'
        : 'This rental offer is non-binding and is intended for cost review by the Jobcenter Karlsruhe.',
      x: 20,
      y,
      size: 9,
    });

    return items;
  });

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
      yearBuilt,
      coldRent,
      coldOperating,
      heating,
      heatingType,
      hotWater,
      heatingPayment,
      warmRent,
      flatRate,
      parkingCost,
      furnitureCost,
      stepRent,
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
    for (const item of layout) {
      doc.setFontSize(item.size);
      if (item.kind === 'text') {
        doc.text(item.text, item.x, item.y);
      } else {
        doc.text(item.lines, item.x, item.y);
      }
    }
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
        <div>
          <label class="mb-1 block text-sm text-[var(--muted)]">{de ? 'Baujahr' : 'Year built'}</label>
          <input bind:value={yearBuilt} type="text" placeholder="z. B. 1990" class="w-full rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3 py-2" />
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
          <label class="mb-1 block text-sm text-[var(--muted)]">{de ? 'Heizungsart' : 'Heating type'}</label>
          <input bind:value={heatingType} type="text" placeholder="z. B. Gas, Fernwärme, Wärmepumpe" class="w-full rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3 py-2" />
        </div>
        <div>
          <label class="mb-1 block text-sm text-[var(--muted)]">{de ? 'Warmwasserbereitung' : 'Hot water'}</label>
          <input bind:value={hotWater} type="text" placeholder="z. B. zentral, dezentral" class="w-full rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3 py-2" />
        </div>
        <div>
          <label class="mb-1 block text-sm text-[var(--muted)]">{de ? 'Zahlungsweg Heizkosten' : 'Heating paid to'}</label>
          <input bind:value={heatingPayment} type="text" placeholder="z. B. über Vermieter, direkt an Versorger" class="w-full rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3 py-2" />
        </div>
        <div>
          <label class="mb-1 block text-sm text-[var(--muted)]">{de ? 'Warmmiete gesamt (€/Monat)' : 'Total warm rent (€/month)'}</label>
          <input bind:value={warmRent} type="text" class="w-full rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3 py-2" />
        </div>
        <div class="col-span-2 flex items-center gap-2">
          <input bind:checked={flatRate} type="checkbox" id="flatRate" class="h-4 w-4" />
          <label for="flatRate" class="text-sm text-[var(--muted)]">{de ? 'Pauschalmiete (Flatrate / All-in): alle Kosten in einem Betrag' : 'Flat rate (all-in): all costs in one amount'}</label>
        </div>
        <div>
          <label class="mb-1 block text-sm text-[var(--muted)]">{de ? 'Garage/Stellplatz (€/Monat)' : 'Garage/parking space (€/month)'}</label>
          <input bind:value={parkingCost} type="text" class="w-full rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3 py-2" />
        </div>
        <div>
          <label class="mb-1 block text-sm text-[var(--muted)]">{de ? 'Möblierung (€, einmalig oder monatlich)' : 'Furniture (€, one-time or monthly)'}</label>
          <input bind:value={furnitureCost} type="text" placeholder="z. B. 600 einmalig" class="w-full rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3 py-2" />
        </div>
        <div>
          <label class="mb-1 block text-sm text-[var(--muted)]">{de ? 'Staffelmiete' : 'Step rent'}</label>
          <input bind:value={stepRent} type="text" placeholder="z. B. nein; +20 €/Jahr" class="w-full rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3 py-2" />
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
            <option value="">{de ? 'Bitte wählen' : 'Select'}</option>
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

  <!-- Live A4 preview (updates in real time, matches the PDF layout) -->
  <div class="sticky top-20 max-w-2xl mx-auto w-full">
    <h2 class="text-xl font-semibold mb-3">{de ? 'Vorschau' : 'Preview'}</h2>
    <div class="a4-scroll">
      <div class="a4-viewport">
        <div class="a4-sheet">
          {#each layout as item}
            {#if item.kind === 'text'}
              <div
                class="a4-text"
                style="left:{(item.x / 210) * 100}%;top:{((item.y - item.size * 0.352778 * 0.756) / 297) * 100}%;font-size:{item.size / 10}em"
              >{item.text}</div>
            {:else}
              <div
                class="a4-notes"
                style="left:{(item.x / 210) * 100}%;top:{((item.y - item.size * 0.352778 * 0.756) / 297) * 100}%;width:{(item.width / 210) * 100}%;font-size:{item.size / 10}em"
              >{item.lines.join('\n')}</div>
            {/if}
          {/each}
        </div>
      </div>
    </div>
  </div>
</div>

<style>
  .a4-scroll {
    max-height: calc(100vh - 8rem);
    overflow-y: auto;
    border-radius: 0.75rem;
    background: #e5e7eb;
    padding: 0.75rem;
  }
  .a4-viewport {
    container-type: inline-size;
    width: 100%;
  }
  .a4-sheet {
    position: relative;
    width: 100%;
    aspect-ratio: 210 / 297;
    background: #fff;
    color: #1f2937;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.18);
    overflow: hidden;
    font-family: Helvetica, Arial, sans-serif;
    /* 10 pt on a 210 mm wide page, relative to the container width */
    font-size: 1.68cqw;
  }
  .a4-text,
  .a4-notes {
    position: absolute;
    line-height: 1;
    white-space: pre;
  }
  .a4-notes {
    white-space: pre-wrap;
    line-height: 1.15;
  }
</style>
