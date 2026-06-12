// Keysha Ivan Nurinhadi | 202432029 

function hitungNilaiAkhir(tugas, uts, uas) {
  return (tugas * 0.3) + (uts * 0.3) + (uas * 0.4);
}

function tentukanGrade(nilai) {
  if (nilai >= 80) return 'A';
  if (nilai >= 70) return 'B';
  if (nilai >= 60) return 'C';
  if (nilai >= 50) return 'D';
  return 'E';
}

function validasiInput(nilai, nama) {
  if (nilai === '' || nilai === null) {
    return `Nilai ${nama} tidak boleh kosong.`;
  }
  const num = Number(nilai);
  if (isNaN(num)) {
    return `Nilai ${nama} harus berupa angka.`;
  }
  if (num < 0 || num > 100) {
    return `Nilai ${nama} harus berada di rentang 0–100.`;
  }
  return null;
}

const gradeDesc = {
  A: 'Sangat Baik — Pertahankan prestasi ini!',
  B: 'Baik — Terus tingkatkan belajarmu.',
  C: 'Cukup — Masih ada ruang untuk berkembang.',
  D: 'Kurang — Perlu usaha lebih keras lagi.',
  E: 'Tidak Lulus — Jangan menyerah, coba lagi!',
};

const inputTugas  = document.getElementById('nilaiTugas');
const inputUTS    = document.getElementById('nilaiUTS');
const inputUAS    = document.getElementById('nilaiUAS');
const btnHitung   = document.getElementById('btnHitung');
const errorMsg    = document.getElementById('errorMsg');
const resultBox   = document.getElementById('resultBox');
const resultScore = document.getElementById('resultScore');
const resultGrade = document.getElementById('resultGrade');
const resultGradeText = document.getElementById('resultGradeText');

window.onload = function () {
  const banner = document.getElementById('welcomeBanner');
  if (banner) {
    banner.style.display = 'flex';
  }
};

btnHitung.addEventListener('click', function () {

  const rawTugas = inputTugas.value.trim();
  const rawUTS   = inputUTS.value.trim();
  const rawUAS   = inputUAS.value.trim();

  console.log('--- INPUT MENTAH ---');
  console.log('Tugas :', rawTugas);
  console.log('UTS   :', rawUTS);
  console.log('UAS   :', rawUAS);

  const errTugas = validasiInput(rawTugas, 'Tugas');
  const errUTS   = validasiInput(rawUTS, 'UTS');
  const errUAS   = validasiInput(rawUAS, 'UAS');

  const allErrors = [errTugas, errUTS, errUAS].filter(Boolean);

  if (allErrors.length > 0) {
    errorMsg.textContent = allErrors[0]; 
    errorMsg.classList.add('visible');
    resultBox.classList.remove('visible');
    return;
  }

  errorMsg.classList.remove('visible');

  const tugas = Number(rawTugas);
  const uts   = Number(rawUTS);
  const uas   = Number(rawUAS);

  const nilaiAkhir = hitungNilaiAkhir(tugas, uts, uas);
  const grade      = tentukanGrade(nilaiAkhir);

  console.log('--- HASIL AKHIR ---');
  console.log('Nilai Akhir:', nilaiAkhir.toFixed(2));
  console.log('Grade      :', grade);

  resultBox.className = 'result-box visible grade-' + grade;

  resultScore.textContent       = nilaiAkhir.toFixed(2);
  resultGrade.textContent       = grade;
  resultGradeText.textContent   = gradeDesc[grade];
});
