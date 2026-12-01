/**
 * LAPETOS PHARMACY — FSDA compliance page data
 * Single editable source. Update stock + PTR/PTC here (from Excel), redeploy.
 * Source documents: GST REG-06, Drug Licence Form 20, Form 21, Form 20F.
 */

var PHARMACY = {
  tradeName: "LAPETOS PHARMACY",
  legalName: "LAPETOS HEALTH CARE PRIVATE LIMITED",
  mark: "LP",
  subtitle: "FSDA Compliance Page · दवा दुकान जानकारी",

  /* ---------- addresses ---------- */
  // Address printed on the DRUG LICENCES — used everywhere on this page.
  licenceAddress:
    "N.H. Plot No-03/N.H.-01 (LAPETOS Health Care Private Limited), Sector-3, Awadh Vihar Yojna, Sultanpur Road, Lucknow, District-Lucknow, Uttar Pradesh - 226029",
  // Address printed on the GST certificate — shown only in the mismatch notice.
  gstAddress:
    "03/N H-01, Avadh Vihar Yojna Sector-7, Vrindavan Yojna, Lucknow, Uttar Pradesh - 226029",

  /* ---------- statutory ---------- */
  circular: "FSDA/OC/2026-27/3208",
  circularInForceFrom: "2026-11-01",
  issuingAuthority:
    "Lucknow Division, Food Safety and Drug Administration, Office of the Commissioner, Lucknow, Uttar Pradesh - 226001",

  /* ---------- GST (Document 1) ---------- */
  gstin: "09AAECL7294A2ZE",
  gstRegDate: "2026-03-07",
  gstType: "Regular",
  gstOfficer: "Nikhil Kumar, Assistant Commissioner, Lucknow Sector-1",

  /* ---------- company ---------- */
  constitution: "Private Limited Company",
  cin: "U85300UP2021PTC151427",
  directors: [
    "Devendra Singh",
    "Chaitali Tiwari",
    "Dinesh Khattri",
    "Anita Singh",
    "Beena Singh",
    "Prateek Singh"
  ],

  /* ---------- drug licences (Documents 2, 3, 4) ---------- */
  licences: [
    {
      form: "Form 20",
      licenceNo: "RLF20UP2026008572",
      fileNo: "UP/RL/F19/2026/10524",
      siteId: "UP0130429",
      issueDate: "2026-04-15",
      validTill: "2031-04-14",
      scope:
        "Sell, stock, exhibit for sale or distribute by retail drugs other than those specified in Schedules C, C(1) and X, and to operate a pharmacy.",
      categories: ["Other than Schedules C, C(1) and X — All Drugs"],
      pharmacist: "Mr. Harish Chandra Yadav (Member ID 20264571111)",
      technicalMember: "Harish Chandra Yadav",
      proprietor: "Devendra Singh, Brijesh Kumar Yadav"
    },
    {
      form: "Form 21",
      licenceNo: "RLF21UP2026008573",
      fileNo: "UP/RL/F19/2026/10524",
      siteId: "UP0130429",
      issueDate: "2026-04-15",
      validTill: "2031-04-14",
      scope:
        "Sell, stock, exhibit for sale or distribute by retail drugs specified in Schedules C and C(1) excluding Schedule X, and to operate a pharmacy.",
      categories: [
        "Schedule C — All Drugs",
        "Schedule C(1) — All Drugs (vaccines, insulin, sera, injections)"
      ],
      pharmacist: "Mr. Harish Chandra Yadav (Member ID 20264571111)",
      technicalMember: "Harish Chandra Yadav",
      proprietor: "Devendra Singh"
    },
    {
      form: "Form 20F",
      licenceNo: "RLF20F2026UP000083",
      fileNo: "UP/RL/F19/2026/10524",
      siteId: "UP0130429",
      issueDate: "2026-04-15",
      validTill: "2031-04-14",
      scope:
        "Sell, stock, exhibit for sale or distribute by retail drugs specified in Schedule X.",
      categories: ["Schedule X — All Drugs (psychotropic / narcotic, strict sale control)"],
      pharmacist: "MISSING — name not printed at Point 4 of the licence",
      pharmacistMissing: true,
      technicalMember: "Devendra Singh",
      proprietor: "Devendra Singh"
    }
  ],

  /* ---------- registered pharmacist ---------- */
  pharmacist: {
    name: "Mr. Harish Chandra Yadav",
    memberId: "20264571111",
    registrationNo: "Member ID 20264571111",
    qualification: "D.Pharma",
    council: "Uttar Pradesh Pharmacy Council (UPPC)",
    photoAvailable: false,
    photoInitials: "HY",
    shifts: [{ from: "09:00", to: "21:00" }],
    daysOff: [],
    onDutyOverride: null // "present" | "absent" | null (auto from shifts)
  },

  /* ---------- licence conditions to keep in mind ---------- */
  conditions: [
    {
      title: "Validity",
      text: "Licence remains valid until suspended or cancelled; compliance is re-verified at least once every three years."
    },
    {
      title: "Display",
      text: "The licence must be displayed prominently in a place visible to the public."
    },
    {
      title: "Staff change",
      text: "Any change of qualified staff must be reported to the Licensing Authority within one month."
    },
    {
      title: "Purchase",
      text: "No stock may be purchased from, stored or sold without a cash/credit memo from a duly licensed dealer or manufacturer."
    },
    {
      title: "Constitution change",
      text: "Any change in the firm's constitution must be intimated in writing, failing which the licence is treated as valid for only three months."
    }
  ],

  /* ---------- mismatches found across the documents ---------- */
  issues: [
    {
      title: "Address differs between GST certificate and drug licences",
      gst: "GST certificate (Form GST REG-06): 03/N H-01, Avadh Vihar Yojna Sector-7, Vrindavan Yojna, Lucknow - 226029",
      licence: "Drug licences (Forms 20, 21, 20F): Sector-3, Awadh Vihar Yojna, Sultanpur Road, Lucknow - 226029",
      action:
        "This page displays the DRUG LICENCE address, which is the address of the licensed premises. The GST address should be corrected / an additional place of business mapped so the two match."
    },
    {
      title: "Form 20F — pharmacist name not printed",
      detail:
        "Point 4 of Form 20F (RLF20F2026UP000083) carries no pharmacist name in the issued document. It is shown on this page as MISSING.",
      action:
        "Apply to the Licensing Authority for an amendment/correction of Form 20F so the pharmacist in-charge is named. Until amended, Schedule X sale records and the displayed licence will not match."
    }
  ],

  /* ---------- compliance checklist ---------- */
  checklistLabel: "Compliance Checklist",
  checklist: [
    { label: "Drug licences displayed prominently for public view", state: "ok" },
    { label: "Registered pharmacist present during sale hours", state: "ok" },
    { label: "Schedule H / H1 sales against valid prescription", state: "ok" },
    { label: "Cash memo / bill issued for every sale", state: "ok" },
    { label: "PTR–PTC list maintained and published", state: "ok" },
    { label: "Stock list refreshed within the last 7 days", state: "auto" },
    { label: "Form 20F pharmacist-name amendment filed", state: "pending" }
  ],

  /* ---------- stock + PTR/PTC ---------- */
  // SAMPLE ROWS — replace with your Excel export. Keep the same columns.
  stockIsSample: true,
  stockUpdated: "2026-11-30",
  stock: [
    { medicine: "Paracetamol", brand: "Dolo 650", generic: "Paracetamol", manufacturer: "Micro Labs Ltd", pack: "15 tabs", ptr: 22.05, ptc: 26.15, mrp: 30.0, stock: "In stock" },
    { medicine: "Amoxicillin 500", brand: "Mox 500", generic: "Amoxicillin", manufacturer: "Cipla Ltd", pack: "10 caps", ptr: 68.4, ptc: 80.5, mrp: 95.0, stock: "In stock" },
    { medicine: "Azithromycin 250", brand: "Azee 250", generic: "Azithromycin", manufacturer: "Cipla Ltd", pack: "5 tabs", ptr: 48.0, ptc: 57.0, mrp: 66.0, stock: "Low stock" },
    { medicine: "Metformin 500", brand: "Glycomet 500", generic: "Metformin HCl", manufacturer: "USV Ltd", pack: "20 tabs", ptr: 24.1, ptc: 28.35, mrp: 33.0, stock: "In stock" },
    { medicine: "Amlodipine 5", brand: "Amlokind 5", generic: "Amlodipine", manufacturer: "Mankind Pharma", pack: "15 tabs", ptr: 18.2, ptc: 21.6, mrp: 25.0, stock: "In stock" },
    { medicine: "Pantoprazole 40", brand: "Pan 40", generic: "Pantoprazole", manufacturer: "Alkem Labs", pack: "15 tabs", ptr: 96.2, ptc: 113.0, mrp: 132.0, stock: "Out of stock" },
    { medicine: "Insulin Human 30/70", brand: "Human Mixtard", generic: "Human Insulin", manufacturer: "Abbott India", pack: "10 mL vial", ptr: 148.0, ptc: 174.0, mrp: 202.0, stock: "In stock" },
    { medicine: "Cetirizine 10", brand: "Cetzine", generic: "Cetirizine", manufacturer: "GSK Pharma", pack: "10 tabs", ptr: 12.4, ptc: 14.6, mrp: 17.0, stock: "In stock" },
    { medicine: "ORS Powder", brand: "Electral", generic: "Oral Rehydration Salts", manufacturer: "FDC Ltd", pack: "21.8 g sachet", ptr: 19.8, ptc: 23.3, mrp: 27.0, stock: "In stock" },
    { medicine: "Ibuprofen 400", brand: "Brufen 400", generic: "Ibuprofen", manufacturer: "Abbott India", pack: "15 tabs", ptr: 26.7, ptc: 31.4, mrp: 36.5, stock: "Low stock" }
  ],

  /* ---------- misc ---------- */
  publicUrl: "https://lapetos-pharmacy.example.com/fsda",
  phone: "+91 00000 00000",
  email: "compliance@lapetos.example.com",
  nodalOfficer: "Mr. Devendra Singh (Director)",
  lastPublished: "2026-12-01"
};

if (typeof module !== "undefined") module.exports = PHARMACY;
