# LAPETOS PHARMACY — FSDA Compliance Page

Static frontend (no build step, no server). Open `index.html` or host the folder anywhere
(Vercel / GitHub Pages / any static hosting).

```
index.html          page structure
styles.css          styling + A4 print rules
data.js             licences, company, pharmacist, rules, mismatches
stock.js            GENERATED medicine stock (do not hand-edit)
app.js              renders the page, filters, QR codes, duty + refresh status
build-stock.py      regenerates stock.js from an outlet inventory .xls
poster-print.html   source for the A4 counter poster
lapetos-counter-qr.png / lapetos-counter-poster.pdf   print artefacts
```

Live: https://lapetos-fsda.vercel.app

---

## Weekly stock refresh (every 7 days)

The audit export is an `.xls` from the outlet inventory system. Regenerate rather than editing
2,000 rows by hand:

```bash
pip install xlrd==2.0.1
python3 build-stock.py "/path/to/outlet-inventory-YYYY-MM-DD.xls"
```

That rewrites `stock.js`. Then in `data.js` set:

```js
stockUpdated: "YYYY-MM-DD",   // today
lastPublished: "YYYY-MM-DD",
```

and commit. Vercel redeploys on push.

Expected columns in the sheet: `OutletCode, OutletName, Type, ItemName, Quantity, MRP,
PurchaseRate, ExpiryDateISO, ExpiryBand`. `ItemName` is `"BRAND · Generic"`.

The page computes freshness itself:
- ≤ 7 days → "Refreshed N days ago"
- 8–10 days → amber "Refresh overdue"
- > 10 days → red "Overdue"

### How expiry is shown

- `band = expired` → **excluded** from the published list and counted in the note
  ("N expired batches quarantined"). Expired stock must not be saleable stock.
- `band = near` → shown first, amber "Near expiry" pill.
- Otherwise quantity ≤ 10 shows "Low stock".

### Column mapping

| Sheet | Page |
|---|---|
| `ItemName` before `·` | Item / Brand |
| `ItemName` after `·` | Generic name |
| `OutletCode` (+ name) | Outlet |
| `Quantity` | Qty |
| `PurchaseRate` | **PTR (₹)** |
| `MRP` | **MRP (₹)** |
| `ExpiryDateISO` | Expiry |

There is **no PTC column** in the export, so the page publishes PTR and MRP. If the hospital
wants a true PTC (price to customer) column, that value must be supplied by billing — it cannot
be derived from MRP.

---

## Counter poster

Open the page → **Print A4 poster**, or print `lapetos-counter-poster.pdf` directly.

- Print at **100% / Actual size** (not "Fit to page"), A4, colour.
- QR prints ~68 mm. For ≥ 80 mm, print the same PDF on A3 (QR ~96 mm).
- The PDF embeds the QR as an image — no internet needed at print time.
- Regenerate after changing the address, licences or domain: edit `poster-print.html`, then
  `chrome --headless --print-to-pdf=lapetos-counter-poster.pdf --no-pdf-header-footer poster-print.html`.

---

## Compliance document checklist

### Held and published on this page

| # | Document | Details |
|---|----------|---------|
| 1 | GST Registration Certificate — Form GST REG-06 | GSTIN `09AAECL7294A2ZE`, registered 07/03/2026, Regular, Lucknow Sector-1 |
| 2 | Drug Licence — **Form 20** | `RLF20UP2026008572`, issued 15-Apr-2026, valid to 14-Apr-2031 |
| 3 | Drug Licence — **Form 21** | `RLF21UP2026008573`, issued 15-Apr-2026, valid to 14-Apr-2031 |
| 4 | Drug Licence — **Form 20F** | `RLF20F2026UP000083`, issued 15-Apr-2026, valid to 14-Apr-2031 |

Licensed premises (single address used across the page and poster):
`03/N H-01, Avadh Vihar Yojna Sector-7, Vrindavan Yojna, Lucknow, Uttar Pradesh - 226029`

### Still to arrange

- [ ] **Photograph of the registered pharmacist** — Mr. Harish Chandra Yadav. Currently a
      placeholder; set `photoAvailable: true` and `photoUrl` in `data.js`.
- [ ] **Pharmacist registration certificate** (UP Pharmacy Council, Member ID `20264571111`)
      and its renewal receipt, kept at the premises.
- [ ] **Form 20F amendment** — Point 4 of the printed licence carries no pharmacist name.
      File a written correction with the Licensing Authority, Lucknow Division, and keep the
      acknowledgement.
- [ ] **Printed licence copies** displayed prominently at the counter.
- [ ] **Sale records** — cash/credit memos for every purchase; bill for every retail sale.
- [ ] **Prescription register** for Schedule H / H1, and the separate Schedule X register
      with the pharmacist's signature.
- [ ] **Stock + expiry register** with the 7-day refresh log (dated exports of this page count
      as proof of publication).
- [ ] **Staff change intimation** within one month of any change of qualified staff.
- [ ] **QR code at the billing counter**, minimum 8 × 8 cm, URL readable beneath it.

### Licence conditions to keep in mind

- Valid until suspended or cancelled; compliance re-checked at least every 3 years.
- Licence display in a public-facing position is mandatory.
- Qualified-staff changes: report within 1 month.
- No purchase, storage or sale without a memo from a licensed dealer/manufacturer.
- Constitution changes must be intimated in writing, else the licence is valid for only 3 months.

---

*This page is a public disclosure for FSDA inspection. It does not replace statutory registers,
cash memos or prescriptions kept at the premises.*
