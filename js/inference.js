/* =========================================================
   SISTEM PAKAR CABAI — inference.js
   Mesin Inferensi Logika Fuzzy (Fuzzifikasi, Inferensi, Defuzzifikasi)
   ========================================================= */

window.SPC = window.SPC || {};

SPC.Inference = (function () {
    "use strict";

    function fuzzyInference(selectedCodes) {
        if (!selectedCodes || selectedCodes.length === 0) {
            return { results: [] };
        }

        var selectedSet = new Set(selectedCodes);
        var diseases = SPC.PENYAKIT_LIST;
        var results = [];

        diseases.forEach(function (disease) {
            var totalGejalaKunci = disease.gejalaKunci.length;
            var gejalaCocok = [];

            // 1. Fuzzifikasi & Inferensi: Hitung derajat keanggotaan
            disease.gejalaKunci.forEach(function (kode) {
                if (selectedSet.has(kode)) {
                    gejalaCocok.push(kode);
                }
            });

            var derajatKecocokan = gejalaCocok.length / totalGejalaKunci;

            // 2. Defuzzifikasi: Ubah ke persentase (0-100)
            var persentase = Math.round(derajatKecocokan * 100);

            if (persentase > 0) {
                results.push({
                    disease: disease,
                    matchCount: gejalaCocok.length,
                    totalCount: totalGejalaKunci,
                    score: persentase,
                    matchedCodes: gejalaCocok
                });
            }
        });

        // Urutkan dari persentase tertinggi ke terendah
        results.sort(function (a, b) {
            return b.score - a.score;
        });

        return { results: results };
    }

    return {
        fuzzyInference: fuzzyInference
    };
})();