/**
 * LAPETOS PHARMACY — FSDA compliance page data
 *
 * Licences / company / pharmacist / rules live here.
 * The medicine stock list lives in stock.js (generated from the outlet inventory export).
 */

var PHARMACY = {
  tradeName: "LAPETOS PHARMACY",
  legalName: "LAPETOS HEALTH CARE PRIVATE LIMITED",
  mark: "LP",
  subtitle: "FSDA Compliance Page · दवा दुकान जानकारी",

  /* ---------- licensed premises ---------- */
  premisesAddress:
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
      pharmacist: "Mr. Harish Chandra Yadav (Member ID 20264571111)",
      technicalMember: "Devendra Singh",
      proprietor: "Devendra Singh",
      note:
        "Point 4 of the printed licence carries no pharmacist name. The pharmacist in charge for these premises is Mr. Harish Chandra Yadav."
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

  /* ---------- licence conditions ---------- */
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

  /* ---------- open points ---------- */
  issues: [
    {
      title: "Form 20F — pharmacist name not printed on the licence",
      detail:
        "Point 4 of Form 20F (RLF20F2026UP000083) carries no pharmacist name. The pharmacist in charge for these premises is Mr. Harish Chandra Yadav (Member ID 20264571111), as recorded on Forms 20 and 21.",
      action:
        "Apply to the Licensing Authority for an amendment of Form 20F so the pharmacist name matches the other two licences and the register kept at the counter."
    }
  ],

  /* ---------- checklist ---------- */
  checklist: [
    { label: "Drug licences displayed prominently for public view", state: "ok" },
    { label: "Registered pharmacist present during sale hours", state: "ok" },
    { label: "Schedule H / H1 sales against valid prescription", state: "ok" },
    { label: "Cash memo / bill issued for every sale", state: "ok" },
    { label: "PTR–MRP price list maintained and published", state: "ok" },
    { label: "Stock list refreshed within the last 7 days", state: "auto" },
    { label: "Form 20F pharmacist-name amendment filed", state: "pending" }
  ],

  /* ---------- stock (list itself: stock.js) ---------- */
  stockUpdated: "2026-12-01",
  stockNote:
    "Stock is published from the outlet inventory export of 1 Dec 2026, covering 12 outlets. Expired batches are quarantined and excluded from this list.",

  /* ---------- misc ---------- */
  publicUrl: "https://lapetos-fsda.vercel.app",
  phone: "+91 00000 00000",
  email: "compliance@lapetos.example.com",
  nodalOfficer: "Mr. Devendra Singh (Director)",
  lastPublished: "2026-12-01"
};

if (typeof module !== "undefined") module.exports = PHARMACY;
