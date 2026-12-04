/* =========================================================
   SISTEM PAKAR CABAI — app.js
   ========================================================= */

window.SPC = window.SPC || {};

/* --- 1. BASIS PENGETAHUAN (DATA) --- */
SPC.GEJALA_LIST = [
  { kode: "G01", teks: "Buah bercak cekung kehitaman" },
  { kode: "G02", teks: "Buah membusuk" },
  { kode: "G03", teks: "Buah rontok" },
  { kode: "G04", teks: "Tanaman layu siang hari tapi segar sore" },
  { kode: "G05", teks: "Daun menguning dari bagian bawah" },
  { kode: "G06", teks: "Batang cokelat jika dibelah" },
  { kode: "G07", teks: "Layu mendadak, daun tetap hijau" },
  { kode: "G08", teks: "Batang dipotong mengeluarkan cairan keruh" },
  { kode: "G09", teks: "Bercak bulat abu-abu dengan tepi cokelat" },
  { kode: "G10", teks: "Daun menguning lalu gugur" },
  { kode: "G11", teks: "Daun menguning cerah" },
  { kode: "G12", teks: "Daun mengerut/keriting" },
  { kode: "G13", teks: "Tanaman kerdil" },
  { kode: "G14", teks: "Buah busuk lunak berlendir" },
  { kode: "G15", teks: "Busuk dimulai dari tangkai buah" }
];

SPC.PENYAKIT_LIST = [
  { id: "antraknosa", no: 1, nama: "Antraknosa (Patek)", penyebab: "Cendawan Colletotrichum spp.", gejalaKunci: ["G01", "G02", "G03"], gejalaKunciTeks: "Buah bercak cekung kehitaman, buah membusuk, buah rontok", saran: "Sanitasi buah terserang, musnahkan, fungisida sistemik, hindari percikan air", img: "antraknosa.jpg" },
  { id: "layu-fusarium", no: 2, nama: "Layu Fusarium", penyebab: "Cendawan Fusarium oxysporum", gejalaKunci: ["G04", "G05", "G06"], gejalaKunciTeks: "Tanaman layu siang hari tapi segar sore, daun menguning dari bawah, batang cokelat jika dibelah", saran: "Cabut tanaman sakit, perbaiki drainase, agens hayati Trichoderma", img: "layu-fusarium.jpg" },
  { id: "layu-bakteri", no: 3, nama: "Layu Bakteri (Ralstonia)", penyebab: "Bakteri Ralstonia solanacearum", gejalaKunci: ["G07", "G08"], gejalaKunciTeks: "Layu mendadak, daun tetap hijau, batang dipotong mengeluarkan cairan keruh", saran: "Cabut dan musnahkan, rotasi tanaman, hindari genangan", img: "layu-bakteri.jpg" },
  { id: "cercospora", no: 4, nama: "Bercak Daun Cercospora", penyebab: "Cendawan Cercospora capsici", gejalaKunci: ["G09", "G10"], gejalaKunciTeks: "Bercak bulat abu-abu dengan tepi cokelat (seperti mata kodok), daun menguning lalu gugur", saran: "Pemupukan berimbang, fungisida, ekstrak daun mindi", img: "bercak-daun.jpg" },
  { id: "virus-kuning", no: 5, nama: "Virus Kuning (Gemini)", penyebab: "Virus Gemini via kutu kebul", gejalaKunci: ["G11", "G12", "G13"], gejalaKunciTeks: "Daun menguning cerah, mengerut/keriting, tanaman kerdil", saran: "Kendalikan kutu kebul, gunakan varietas tahan, sanitasi", img: "kuning-gemini.jpg" },
  { id: "busuk-bakteri", no: 6, nama: "Busuk Bakteri", penyebab: "Bakteri Erwinia", gejalaKunci: ["G14", "G15"], gejalaKunciTeks: "Buah busuk lunak berlendir, dimulai dari tangkai", saran: "Hindari luka mekanis, sanitasi, bakterisida sesuai anjuran", img: "busuk-bakteri.jpg" }
];

SPC.getGejalaTeks = function (kode) {
  var g = SPC.GEJALA_LIST.find(function (x) { return x.kode === kode; });
  return g ? g.teks : "";
};

/* --- 2. CONTROLLER UI --- */
(function () {
  "use strict";

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  function escapeHtml(str) {
    return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function showPage(pageId) {
    $$(".section").forEach(function (s) { s.classList.toggle("active", s.id === "page-" + pageId); });
    $$(".nav-btn").forEach(function (b) { b.classList.toggle("active", b.dataset.page === pageId); });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderHomeDiseases() {
    var container = $("#home-disease-grid");
    container.innerHTML = SPC.PENYAKIT_LIST.map(function (p) {
      return '<article class="card disease-card">' +
        '<img src="assets/images/' + p.img + '" alt="Penyakit ' + escapeHtml(p.nama) + '" class="img-penyakit">' +
        '<h3>' + escapeHtml(p.nama) + '</h3>' +
        '<p><strong>Penyebab:</strong> ' + escapeHtml(p.penyebab) + '</p>' +
        '<p><strong>Gejala kunci:</strong> ' + escapeHtml(p.gejalaKunciTeks) + '</p>' +
        '</article>';
    }).join("");
  }

  function renderDiseasePage() {
    var container = $("#disease-page-grid");
    container.innerHTML = SPC.PENYAKIT_LIST.map(function (p) {
      return '<article class="card disease-card" id="penyakit-' + escapeHtml(p.id) + '">' +
        '<div class="disease-number">No. ' + p.no + '</div>' +
        '<img src="assets/images/' + p.img + '" alt="Penyakit ' + escapeHtml(p.nama) + '" class="img-penyakit">' +
        '<h3>' + escapeHtml(p.nama) + '</h3>' +
        '<p><strong>Penyebab:</strong> ' + escapeHtml(p.penyebab) + '</p>' +
        '<p><strong>Gejala Kunci:</strong> ' + escapeHtml(p.gejalaKunciTeks) + '</p>' +
        '<p><strong>Saran Penanganan Awal:</strong> ' + escapeHtml(p.saran) + '</p>' +
        '</article>';
    }).join("");
  }

  function renderSymptoms() {
    var container = $("#symptom-list");
    container.innerHTML = SPC.GEJALA_LIST.map(function (g) {
      var id = g.kode.toLowerCase();
      return '<label class="symptom-item" for="' + id + '">' +
        '<input type="checkbox" id="' + id + '" value="' + escapeHtml(g.kode) + '">' +
        '<span><strong>' + escapeHtml(g.kode) + '</strong> - ' + escapeHtml(g.teks) + '</span>' +
        '</label>';
    }).join("");
  }

  function renderResults(result, selectedCodes) {
    var container = $("#hasil-diagnosa");

    if (selectedCodes.length === 0) {
      container.innerHTML = '<div class="notice">Silakan pilih minimal satu gejala yang terlihat pada tanaman cabai.</div>';
      container.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    var gejalaHtml = selectedCodes.map(function (kode) {
      return '<li><strong>' + escapeHtml(kode) + '</strong> - ' + escapeHtml(SPC.getGejalaTeks(kode)) + '</li>';
    }).join("");

    var hasilHtml = "";

    if (result.results.length === 0) {
      hasilHtml = '<div class="notice">Tidak ada penyakit yang cocok dengan gejala yang dipilih.</div>';
    } else {
      // Tampilkan maksimal 3 hasil teratas (persentase tertinggi)
      var topResults = result.results.slice(0, 3);

      hasilHtml = topResults.map(function (r, index) {
        var cocokHtml = r.matchedCodes.map(function (kode) {
          return '<li><strong>' + escapeHtml(kode) + '</strong> - ' + escapeHtml(SPC.getGejalaTeks(kode)) + '</li>';
        }).join("");

        // Label Kemungkinan Terbesar untuk peringkat 1
        var badgeLabel = index === 0 ? '<span class="badge">Kemungkinan Terbesar</span>' : '<span class="badge badge-secondary">Alternatif</span>';

        return '<article class="result-card">' +
          badgeLabel +
          '<h3>' + escapeHtml(r.disease.nama) + '</h3>' +

          // Tampilan Progress Bar Fuzzy
          '<div class="fuzzy-score-container">' +
          '<div class="fuzzy-score-text">Tingkat Kecocokan: <strong>' + r.score + '%</strong></div>' +
          '<div class="fuzzy-progress-bg">' +
          '<div class="fuzzy-progress-fill" style="width: ' + r.score + '%;"></div>' +
          '</div>' +
          '</div>' +

          '<p><strong>Penyebab:</strong> ' + escapeHtml(r.disease.penyebab) + '</p>' +
          '<p><strong>Gejala Kunci yang cocok (' + r.matchCount + '/' + r.totalCount + '):</strong></p>' +
          '<ul class="result-list">' + cocokHtml + '</ul>' +
          '<p class="mt-14"><strong>Saran Penanganan Awal:</strong> ' + escapeHtml(r.disease.saran) + '</p>' +
          '</article>';
      }).join("");
    }

    container.innerHTML = '<div class="panel" style="margin-top:24px;">' +
      '<h2>Hasil Diagnosa (Logika Fuzzy)</h2>' +
      '<h3>Daftar gejala yang dipilih pengguna (Input Crisp)</h3>' +
      '<ul class="result-list">' + gejalaHtml + '</ul>' +
      '<h3 style="margin-top:22px;">Hasil Defuzzifikasi (Persentase)</h3>' +
      hasilHtml +
      '<p class="disclaimer">Output sistem berupa persentase kemungkinan berdasarkan aturan IF-THEN, bukan diagnosis mutlak.</p>' +
      '<div class="actions">' +
      '<button class="btn primary" type="button" data-action="reset">Diagnosa Ulang</button>' +
      '<button class="btn secondary" type="button" data-action="detail">Lihat Detail Penyakit</button>' +
      '</div>' +
      '</div>';

    container.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function handleDiagnose() {
    var checked = $$("#symptom-list input[type='checkbox']:checked");
    var selectedCodes = checked.map(function (cb) { return cb.value; });
    var result = SPC.Inference.fuzzyInference(selectedCodes);
    renderResults(result, selectedCodes);
  }

  function handleReset() {
    $$("#symptom-list input[type='checkbox']").forEach(function (cb) { cb.checked = false; });
    $("#hasil-diagnosa").innerHTML = "";
    showPage("diagnosa");
  }

  function bindEvents() {
    $$(".nav-btn").forEach(function (btn) {
      btn.addEventListener("click", function () { showPage(btn.dataset.page); });
    });
    $$("[data-goto]").forEach(function (btn) {
      btn.addEventListener("click", function () { showPage(btn.dataset.goto); });
    });
    $("main").addEventListener("click", function (e) {
      var actionBtn = e.target.closest("[data-action]");
      if (!actionBtn) return;
      var action = actionBtn.dataset.action;
      if (action === "diagnose") handleDiagnose();
      if (action === "reset") handleReset();
      if (action === "detail") showPage("penyakit");
    });
  }

  function init() {
    renderHomeDiseases();
    renderDiseasePage();
    renderSymptoms();
    bindEvents();
    showPage("beranda");
  }

  document.addEventListener("DOMContentLoaded", init);
})();