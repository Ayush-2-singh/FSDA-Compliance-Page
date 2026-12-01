# LAPETOS PHARMACY — FSDA Compliance Page

Static frontend (no build step, no server). Open `index.html` or host the folder anywhere
(GitHub Pages, Netlify, Vercel, or any cPanel hosting).

```
index.html   page structure
styles.css   styling + A4 print rules
data.js      ALL data — licences, pharmacist, stock, PTR/PTC, issues
app.js       renders data.js into the page, QR codes, duty + refresh status
```

---

## 1. Set the real URL first

In `data.js`, replace:

```js
publicUrl: "https://lapetos-pharmacy.example.com/fsda",
```

with the live address of this page. The QR codes are generated from this value, so it must be
the final URL. Until it is set, the QR points at a placeholder.

Also replace `phone`, `email`, `nodalOfficer` and `lastPublished`.

## 2. Weekly stock refresh (every 7 days)

1. Export the sheet from Excel.
2. Replace the `stock: [ ... ]` array in `data.js`. Keep the column keys:
   `medicine, brand, generic, manufacturer, pack, ptr, ptc, mrp, stock`.
3. Set `stockUpdated: "YYYY-MM-DD"` to today's date.
4. Set `stockIsSample: false` to remove the sample-data note.
5. Update `lastPublished`, then push / redeploy.

The page computes freshness automatically:
- ≤ 7 days → "Refreshed N days ago"
- 8–10 days → amber "Refresh overdue"
- > 10 days → red "Overdue"

## 3. Printing the counter poster

Open the page → **Print A4 poster**. Only the poster sheet prints, at 210 × 297 mm.
Print at 100% scale (do not let the browser shrink to fit), on A4 or A3, and laminate.

---

## Compliance document checklist

### A. Already held (data used on this page)

| # | Document | Details captured |
|---|----------|------------------|
| 1 | GST Registration Certificate — Form GST REG-06 | GSTIN `09AAECL7294A2ZE`, legal name, trade name, registration date 07/03/2026, approving officer |
| 2 | Drug Licence — **Form 20** | `RLF20UP2026008572`, issued 15-Apr-2026, valid to 14-Apr-2031 |
| 3 | Drug Licence — **Form 21** | `RLF21UP2026008573`, issued 15-Apr-2026, valid to 14-Apr-2031 |
| 4 | Drug Licence — **Form 20F** | `RLF20F2026UP000083`, issued 15-Apr-2026, valid to 14-Apr-2031 — **pharmacist name blank** |

### B. Must be shown / kept ready for inspection

- [ ] **Printed licence copies** displayed prominently at the premises (Form 20, 21, 20F).
- [ ] **Photograph of the registered pharmacist** — Mr. Harish Chandra Yadav — on this page
      (currently a placeholder; add `photoAvailable: true` and `photoUrl` in `data.js`).
- [ ] **Pharmacist registration certificate** (UP Pharmacy Council, Member ID `20264571111`)
      and its renewal receipt, kept on the premises.
- [ ] **Amendment application for Form 20F** — the issued licence carries no pharmacist name at
      Point 4. File a written correction request with the Licensing Authority, Lucknow Division,
      and keep the acknowledgement.
- [ ] **GST address correction / additional place of business** — GST shows Sector-7, Vrindavan
      Yojna; the drug licences show Sector-3, Awadh Vihar Yojna. Either amend the GST registration
      or add this premises as an additional place of business.
- [ ] **Sale records** — cash/credit memos for every purchase from licensed dealers, and bills
      for every retail sale.
- [ ] **Prescription register** for Schedule H, H1 and X drugs, and the Schedule X separate
      register with the pharmacist's signature.
- [ ] **PTR–PTC list** matching the stock table on this page.
- [ ] **Stock register / expiry register** with the 7-day refresh log (screenshots or dated
      exports of this page count as evidence of publication).
- [ ] **Staff change intimation** — any change of qualified staff reported to the Licensing
      Authority within one month.
- [ ] **QR code printed** at the billing counter, minimum 8 × 8 cm, with the URL readable beneath it.

### C. Keep in mind (licence conditions)

- Licence stays valid until suspended or cancelled; compliance is re-checked at least every 3 years.
- Licence display in a public-facing position is mandatory.
- Qualified-staff changes: report within 1 month.
- No purchase, storage or sale without a memo from a licensed dealer/manufacturer.
- Constitution changes must be intimated in writing, else the licence is treated as valid for only
  3 months.

---

*This page is a public disclosure for FSDA inspection. It does not replace statutory registers,
cash memos or prescriptions kept at the premises.*
