/* LAPETOS PHARMACY — FSDA compliance page renderer */
(function () {
  "use strict";

  var P = window.PHARMACY;
  if (!P) return;

  var $ = function (id) { return document.getElementById(id); };
  var set = function (id, text) { var el = $(id); if (el) el.textContent = text; };

  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  function parseDate(iso) {
    var p = String(iso).split("-");
    return new Date(+p[0], +p[1] - 1, +p[2]);
  }
  function fmtDate(iso) {
    var d = parseDate(iso);
    return d.getDate() + " " + MONTHS[d.getMonth()] + " " + d.getFullYear();
  }
  function today() {
    var d = new Date();
    return new Date(d.getFullYear(), d.getMonth(), d.getDate());
  }
  function daysBetween(a, b) {
    return Math.round((b - a) / 86400000);
  }
  function addDays(d, n) {
    var c = new Date(d.getTime());
    c.setDate(c.getDate() + n);
    return c;
  }
  function fmtDateObj(d) {
    return d.getDate() + " " + MONTHS[d.getMonth()] + " " + d.getFullYear();
  }
  function money(n) {
    return Number(n).toFixed(2);
  }
  function hhmm(h, m) {
    var suffix = h >= 12 ? "pm" : "am";
    var hh = h % 12; if (hh === 0) hh = 12;
    var mm = m < 10 ? "0" + m : "" + m;
    return hh + ":" + mm + " " + suffix;
  }

  /* ---------------- header ---------------- */
  set("tradeName", P.tradeName);
  set("subtitle", P.subtitle);
  set("pharmacyMark", P.mark);
  set("headAddress", P.premisesAddress);
  set("headGstin", P.gstin);
  set("circularNo", P.circular);
  set("circularNo2", P.circular);
  set("circularDate", fmtDate(P.circularInForceFrom));

  /* ---------------- company ---------------- */
  set("legalName", P.legalName);
  set("legalTradeName", P.tradeName);
  set("constitution", P.constitution);
  set("cin", P.cin);
  set("gstin", P.gstin);
  set("authority", P.issuingAuthority);

  var dl = $("directorList");
  P.directors.forEach(function (name) {
    var li = document.createElement("li");
    li.textContent = name;
    dl.appendChild(li);
  });

  /* ---------------- issues ---------------- */
  var issueList = $("issueList");
  P.issues.forEach(function (issue) {
    var box = document.createElement("article");
    box.className = "issue";

    var h = document.createElement("h3");
    h.innerHTML = '<span class="issue-flag">Needs action</span>';
    h.appendChild(document.createTextNode(issue.title));
    box.appendChild(h);

    if (issue.gst) {
      [["GST record", issue.gst], ["Licence record", issue.licence]].forEach(function (row) {
        var r = document.createElement("dl");
        r.className = "issue-row";
        r.innerHTML = "<dt>" + row[0] + "</dt><dd></dd>";
        r.querySelector("dd").textContent = row[1];
        box.appendChild(r);
      });
    }

    if (issue.detail) {
      var p = document.createElement("p");
      p.className = "issue-row";
      p.style.margin = "0 0 8px";
      p.style.display = "block";
      p.textContent = issue.detail;
      box.appendChild(p);
    }

    var a = document.createElement("p");
    a.className = "issue-action";
    a.innerHTML = "<strong>What to do:</strong> ";
    a.appendChild(document.createTextNode(issue.action));
    box.appendChild(a);

    issueList.appendChild(box);
  });

  /* ---------------- pharmacist ---------------- */
  var ph = P.pharmacist;
  set("pharmacistName", ph.name);
  set("pharmacistQual", ph.qualification);
  set("pharmMemberId", ph.registrationNo);
  set("pharmCouncil", ph.council);
  set("pharmShifts", ph.shifts.map(function (s) { return s.from + " – " + s.to; }).join(", "));

  var avatar = $("pharmacistAvatar");
  if (ph.photoAvailable && ph.photoUrl) {
    avatar.innerHTML = '<img src="' + ph.photoUrl + '" alt="' + ph.name + '">';
  } else {
    avatar.innerHTML = "";
    avatar.appendChild(document.createTextNode(ph.photoInitials));
    var cap = document.createElement("span");
    cap.textContent = "Photo";
    avatar.appendChild(cap);
    if ($("photoHint")) $("photoHint").hidden = false;
  }

  /* duty status */
  function dutyInfo() {
    if (ph.onDutyOverride === "present") return { on: true, text: "On duty — available at the counter" };
    if (ph.onDutyOverride === "absent") return { on: false, text: "Not on duty — pharmacist not present" };

    var now = new Date();
    var day = now.getDay();
    var mins = now.getHours() * 60 + now.getMinutes();
    var off = ph.daysOff || [];

    if (off.indexOf(day) === -1) {
      for (var i = 0; i < ph.shifts.length; i++) {
        var s = ph.shifts[i].from.split(":");
        var e = ph.shifts[i].to.split(":");
        var start = +s[0] * 60 + +s[1];
        var end = +e[0] * 60 + +e[1];
        if (mins >= start && mins < end) {
          return { on: true, text: "On duty now · till " + hhmm(+e[0], +e[1]) };
        }
      }
    }

    var next = null;
    for (var d = 0; d < 8 && !next; d++) {
      var probe = new Date(now.getTime());
      probe.setDate(probe.getDate() + d);
      if (off.indexOf(probe.getDay()) !== -1) continue;
      for (var j = 0; j < ph.shifts.length; j++) {
        var ps = ph.shifts[j].from.split(":");
        var st = +ps[0] * 60 + +ps[1];
        if (d === 0 && st <= mins) continue;
        next = { dayOffset: d, h: +ps[0], m: +ps[1] };
        break;
      }
    }
    if (!next) return { on: false, text: "Off duty — next shift to be declared" };

    var when = next.dayOffset === 0 ? "today" : next.dayOffset === 1 ? "tomorrow" : "in " + next.dayOffset + " days";
    return { on: false, text: "Off duty now · next shift " + when + " at " + hhmm(next.h, next.m) };
  }

  var duty = dutyInfo();
  var dutyEl = $("dutyStatus");
  dutyEl.innerHTML = "";
  var dot = document.createElement("span");
  dot.className = "dot " + (duty.on ? "dot-ok" : "dot-off");
  dutyEl.appendChild(dot);
  dutyEl.appendChild(document.createTextNode(duty.on ? "On duty — pharmacist present" : duty.text));

  /* ---------------- licences ---------------- */
  var licenceList = $("licenceList");
  var commonFile = "";

  P.licences.forEach(function (l) {
    if (!commonFile) commonFile = l.fileNo;

    var card = document.createElement("article");
    card.className = "licence";

    var top = document.createElement("div");
    top.className = "licence-top";
    var form = document.createElement("span");
    form.className = "licence-form";
    form.textContent = l.form;

    var valid = parseDate(l.validTill) >= today();
    var tag = document.createElement("span");
    tag.className = "tag " + (valid ? "tag-ok" : "tag-bad");
    tag.textContent = valid ? "Valid till " + fmtDate(l.validTill) : "Expired";
    top.appendChild(form);
    top.appendChild(tag);
    card.appendChild(top);

    var scope = document.createElement("p");
    scope.className = "licence-scope";
    scope.textContent = l.scope;
    card.appendChild(scope);

    var meta = document.createElement("dl");
    meta.className = "licence-meta";
    [
      ["Licence no.", l.licenceNo, "licence-no"],
      ["File no.", l.fileNo, ""],
      ["Issue date", fmtDate(l.issueDate), ""],
      ["Valid till", fmtDate(l.validTill), ""],
      ["Pharmacist", l.pharmacist, ""],
      ["Technical member", l.technicalMember, ""],
      ["Prop. / Director", l.proprietor, ""]
    ].forEach(function (row) {
      var div = document.createElement("div");
      var dt = document.createElement("dt");
      dt.textContent = row[0];
      var dd = document.createElement("dd");
      if (row[2]) dd.className = row[2];
      dd.textContent = row[1];
      div.appendChild(dt);
      div.appendChild(dd);
      meta.appendChild(div);
    });
    card.appendChild(meta);

    if (l.categories && l.categories.length) {
      var ul = document.createElement("ul");
      ul.className = "licence-cats";
      l.categories.forEach(function (c) {
        var li = document.createElement("li");
        li.textContent = c;
        ul.appendChild(li);
      });
      card.appendChild(ul);
    }

    if (l.note) {
      var note = document.createElement("p");
      note.className = "licence-warn";
      note.textContent = l.note;
      card.appendChild(note);
    }

    licenceList.appendChild(card);
  });

  set("commonFileNo", commonFile || "—");

  /* ---------------- stock freshness ---------------- */
  var updated = parseDate(P.stockUpdated);
  var ageDays = daysBetween(updated, today());
  var nextDue = addDays(updated, 7);

  var badge = $("refreshBadge");
  if (ageDays <= 7) {
    badge.className = "refresh-badge";
    badge.textContent = ageDays <= 0
      ? "Refreshed today"
      : "Refreshed " + ageDays + (ageDays === 1 ? " day" : " days") + " ago";
  } else if (ageDays <= 10) {
    badge.className = "refresh-badge warn";
    badge.textContent = "Refresh overdue by " + (ageDays - 7) + " day" + (ageDays - 7 === 1 ? "" : "s");
  } else {
    badge.className = "refresh-badge bad";
    badge.textContent = "Overdue — " + ageDays + " days old";
  }

  set("stockStamp",
    "Stock last verified on " + fmtDate(P.stockUpdated) + ". Next refresh due by " +
    fmtDateObj(nextDue) + ". " + P.stockNote);
  set("stockUpdatedFooter", fmtDate(P.stockUpdated));
  set("lastPublished", fmtDate(P.lastPublished));

  /* ---------------- stock table (stock.js) ---------------- */
  var S = window.STOCK;
  var tbody = $("stockBody");
  var PAGE_SIZE = 60;
  var shown = 0;
  var filtered = [];

  // rows: [brand, generic, type, outletCode, outletName, qty, ptr, mrp, expiry, band]
  var items = (S && S.rows ? S.rows : []).filter(function (r) {
    return r[9] !== "expired"; // expired batches are quarantined, not for sale
  });

  items.sort(function (a, b) {
    if (a[9] !== b[9]) return a[9] === "near" ? -1 : 1;
    return a[0].localeCompare(b[0]);
  });

  var expiredCount = (S && S.rows ? S.rows.length : 0) - items.length;

  /* filter controls */
  var searchEl = $("stockSearch");
  var outletEl = $("outletFilter");
  var typeEl = $("typeFilter");
  var nearEl = $("nearExpiryOnly");

  if (S && S.meta && S.meta.outlets) {
    var allOpt = document.createElement("option");
    allOpt.value = "";
    allOpt.textContent = "All outlets (" + S.meta.outlets.length + ")";
    outletEl.appendChild(allOpt);
    S.meta.outlets.forEach(function (o) {
      var opt = document.createElement("option");
      opt.value = o[0];
      opt.textContent = o[1] ? o[0] + " · " + o[1] : o[0];
      outletEl.appendChild(opt);
    });
  }

  [["", "All items"], ["medicine", "Medicines"], ["consumable", "Consumables"]].forEach(function (t) {
    var opt = document.createElement("option");
    opt.value = t[0];
    opt.textContent = t[1];
    typeEl.appendChild(opt);
  });

  function applyFilters() {
    var q = searchEl.value.trim().toLowerCase();
    var outlet = outletEl.value;
    var type = typeEl.value;
    var near = nearEl.checked;

    filtered = items.filter(function (r) {
      if (outlet && r[3] !== outlet) return false;
      if (type && r[2] !== type) return false;
      if (near && r[9] !== "near") return false;
      if (q) {
        var hay = (r[0] + " " + r[1] + " " + r[4]).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });

    tbody.innerHTML = "";
    shown = 0;
    renderMore();
  }

  function statusFor(r) {
    if (r[9] === "near") return { cls: "pill-low", text: "Near expiry" };
    if (r[5] <= 10) return { cls: "pill-low", text: "Low stock" };
    return { cls: "pill-ok", text: "Available" };
  }

  function renderMore() {
    var end = Math.min(shown + PAGE_SIZE, filtered.length);

    for (var i = shown; i < end; i++) {
      var r = filtered[i];
      var tr = document.createElement("tr");

      function cell(text, cls) {
        var td = document.createElement("td");
        if (cls) td.className = cls;
        td.textContent = text;
        tr.appendChild(td);
        return td;
      }

      cell(String(i + 1), "idx");

      var nameCell = cell(r[0]);
      if (r[2] === "consumable") {
        var kind = document.createElement("span");
        kind.className = "brandline";
        kind.textContent = "Consumable";
        nameCell.appendChild(kind);
      }
      if (r[4] && r[4] !== r[3]) {
        var outSpan = document.createElement("span");
        outSpan.className = "brandline";
        outSpan.textContent = r[4];
        nameCell.appendChild(outSpan);
      }

      cell(r[1] || "—");
      cell(r[3]);
      cell(String(r[5]), "num");
      cell(money(r[6]), "num");
      cell(money(r[7]), "num");
      cell(fmtDate(r[8]), r[9] === "near" ? "expiry-near" : "");

      var st = statusFor(r);
      var statusTd = document.createElement("td");
      var pill = document.createElement("span");
      pill.className = "pill " + st.cls;
      pill.textContent = st.text;
      statusTd.appendChild(pill);
      tr.appendChild(statusTd);

      tbody.appendChild(tr);
    }

    shown = end;
    updateCount();
  }

  function updateCount() {
    var label = "Showing " + shown + " of " + filtered.length + " items";
    if (filtered.length !== items.length) label += " (filtered from " + items.length + ")";
    label += " · near-expiry items listed first";
    if (expiredCount) {
      label += " · " + expiredCount + " expired batch" + (expiredCount === 1 ? "" : "es") +
        " quarantined and excluded";
    }
    set("stockCount", label);

    var btn = $("loadMoreBtn");
    btn.hidden = shown >= filtered.length;
    btn.textContent = "Show more items (" + (filtered.length - shown) + " left)";
  }

  [searchEl, outletEl, typeEl, nearEl].forEach(function (el) {
    el.addEventListener("input", applyFilters);
    el.addEventListener("change", applyFilters);
  });
  $("loadMoreBtn").addEventListener("click", renderMore);

  applyFilters();

  /* ---------------- checklist ---------------- */
  var cl = $("checklist");
  P.checklist.forEach(function (item) {
    var state = item.state === "auto"
      ? (ageDays <= 7 ? "ok" : "pending")
      : item.state;

    var li = document.createElement("li");
    var tick = document.createElement("span");
    tick.className = "tick " + (state === "ok" ? "tick-ok" : state === "pending" ? "tick-pending" : "tick-auto");
    tick.textContent = state === "ok" ? "✓" : state === "pending" ? "!" : "·";

    var label = document.createElement("span");
    label.className = "check-label";
    label.textContent = item.label;

    var stateEl = document.createElement("span");
    stateEl.className = "check-state";
    stateEl.textContent = state === "ok" ? "Done" : state === "pending" ? "Pending" : "Check";

    li.appendChild(tick);
    li.appendChild(label);
    li.appendChild(stateEl);
    cl.appendChild(li);
  });

  /* ---------------- conditions ---------------- */
  var condList = $("conditionList");
  P.conditions.forEach(function (c) {
    var li = document.createElement("li");
    var strong = document.createElement("strong");
    strong.textContent = c.title;
    li.appendChild(strong);
    li.appendChild(document.createTextNode(c.text));
    condList.appendChild(li);
  });

  /* ---------------- footer contact ---------------- */
  set("nodalOfficer", P.nodalOfficer);
  var phoneLink = $("phoneLink");
  phoneLink.textContent = P.phone;
  phoneLink.href = "tel:" + P.phone.replace(/\s/g, "");
  var mailLink = $("emailLink");
  mailLink.textContent = P.email;
  mailLink.href = "mailto:" + P.email;

  /* ---------------- poster ---------------- */
  set("posterName", P.tradeName);
  set("posterLegal", P.legalName + " · " + P.constitution);
  set("posterGstin", P.gstin);
  set("posterPharmacist", ph.name);
  set("posterPharmacistMeta", ph.qualification + " · Member ID " + ph.memberId);
  set("posterAddress", P.premisesAddress);
  set("posterUrl", P.publicUrl.replace(/^https?:\/\//, ""));
  set("posterUpdated", "Page last updated " + fmtDate(P.lastPublished) + ".");

  var posterLicences = $("posterLicences");
  P.licences.forEach(function (l) {
    var li = document.createElement("li");
    var f = document.createElement("span");
    f.className = "pf";
    f.textContent = l.form;
    var n = document.createElement("span");
    n.className = "pn";
    n.textContent = l.licenceNo;
    li.appendChild(f);
    li.appendChild(n);
    posterLicences.appendChild(li);
  });

  /* ---------------- QR codes ---------------- */
  // Served as a pre-rendered PNG (lapetos-counter-qr.png) so the page needs no
  // CDN, no JavaScript dependency and prints without a network connection.

  /* ---------------- poster print ---------------- */
  var printBtn = $("printPosterBtn");
  if (printBtn) {
    printBtn.addEventListener("click", function () {
      document.body.classList.add("print-poster");
      window.print();
      setTimeout(function () { document.body.classList.remove("print-poster"); }, 400);
    });
  }
})();
