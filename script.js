// ===== DATA FORMAT =====
// jam: waktu ideal per minggu, level: pengalaman minimal
// porsi: Riset, Materi, Desain, Pemasaran (total 100)
const format = {
  ebook: {
    nama: "📘 E-book", jam: 2, level: 1, media: ["tulis"],
    tujuan: { audiens: 20, uang: 12, reputasi: 14 },
    porsi: [25, 45, 15, 15],
    judul: (k, t) => `Panduan ${k} untuk ${t}`,
    rencana: ["Riset masalah target", "Susun daftar isi", "Tulis dan desain", "Terbitkan dan promosikan"]
  },
  webinar: {
    nama: "🎤 Webinar", jam: 4, level: 2, media: ["bicara"],
    tujuan: { audiens: 16, uang: 14, reputasi: 20 },
    porsi: [20, 35, 15, 30],
    judul: (k, t) => `Kelas Live: ${k} untuk ${t}`,
    rencana: ["Tentukan topik", "Buat slide", "Buka pendaftaran dan latihan", "Gelar dan minta masukan"]
  },
  course: {
    nama: "🎓 Mini Course", jam: 8, level: 2, media: ["video"],
    tujuan: { audiens: 10, uang: 20, reputasi: 16 },
    porsi: [15, 40, 30, 15],
    judul: (k, t) => `7 Hari Belajar ${k} bagi ${t}`,
    rencana: ["Susun modul", "Rekam video", "Edit dan uji coba", "Luncurkan kelas"]
  },
  template: {
    nama: "🧩 Template / Toolkit", jam: 2, level: 1, media: ["tulis"],
    tujuan: { audiens: 16, uang: 16, reputasi: 8 },
    porsi: [20, 30, 35, 15],
    judul: (k, t) => `Paket Template ${k} untuk ${t}`,
    rencana: ["Cari tugas yang sering diulang", "Buat template", "Tulis cara pakai", "Jual dan kumpulkan masukan"]
  },
  coaching: {
    nama: "🤝 Coaching 1-on-1", jam: 3, level: 3, media: ["bicara"],
    tujuan: { audiens: 6, uang: 20, reputasi: 16 },
    porsi: [30, 30, 5, 35],
    judul: (k, t) => `Pendampingan ${k} untuk ${t}`,
    rencana: ["Tentukan paket sesi", "Buat formulir pendaftaran", "Coba dengan 2 klien", "Minta testimoni asli"]
  },
  komunitas: {
    nama: "👥 Komunitas Belajar", jam: 6, level: 2, media: ["bicara", "tulis"],
    tujuan: { audiens: 20, uang: 14, reputasi: 12 },
    porsi: [15, 30, 10, 45],
    judul: (k, t) => `Klub ${k} untuk ${t}`,
    rencana: ["Pilih platform grup", "Susun agenda mingguan", "Undang anggota pertama", "Adakan diskusi rutin"]
  }
};

// Keahlian: kata kunci, format yang cocok, porsi posisi
// Posisi: Kreator Konten, Pengajar, Konsultan, Pemasar
const kategori = [
  { kata: ["tulis", "keuangan", "akuntansi", "resep"], cocok: ["ebook", "template"], peran: [35, 25, 30, 10] },
  { kata: ["desain", "foto", "video", "gambar", "musik", "seni"], cocok: ["course", "template"], peran: [45, 25, 15, 15] },
  { kata: ["coding", "program", "website", "data", "excel", "komputer"], cocok: ["course", "coaching"], peran: [15, 35, 40, 10] },
  { kata: ["speaking", "bahasa", "inggris", "mengajar"], cocok: ["webinar", "coaching"], peran: [20, 50, 20, 10] },
  { kata: ["bisnis", "marketing", "pemasaran", "jualan"], cocok: ["webinar", "komunitas"], peran: [15, 15, 30, 40] },
  { kata: ["masak", "kue", "jahit", "kerajinan", "olahraga", "yoga", "rias"], cocok: ["course", "komunitas"], peran: [40, 40, 10, 10] }
];
const kategoriUmum = { cocok: [], peran: [25, 25, 25, 25] };

const aturanTarget = [
  { kata: ["umkm", "karyawan", "pekerja", "sibuk"], cocok: ["ebook", "template"] },
  { kata: ["profesional", "pengusaha", "manajer"], cocok: ["webinar", "coaching"] },
  { kata: ["pemula", "pelajar", "mahasiswa", "anak"], cocok: ["course", "komunitas"] }
];

const namaPeran = ["Kreator Konten", "Pengajar / Mentor", "Konsultan", "Pemasar"];
const namaTahap = ["Riset", "Membuat materi", "Desain & edit", "Pemasaran"];
const warna = ["#4f46e5", "#a855f7", "#ec4899", "#f59e0b"];

// ===== ELEMEN =====
const form = document.getElementById("form-produk");
const hasil = document.getElementById("hasil");
const aksi = document.getElementById("aksi");
const daftarRiwayat = document.getElementById("riwayat");
let ringkasan = "";

// ===== LOGIKA =====
const ada = (teks, daftar) => daftar.some(kata => teks.includes(kata));
const nilai = id => document.getElementById(id).value.trim();

function hitungSkor(kunci, input, kat) {
  const f = format[kunci];
  const target = input.target.toLowerCase();
  const rincian = {
    "Waktu (maks 30)": Math.round(Math.min(input.jam / f.jam, 1) * 30),
    "Cara berbagi (maks 25)": f.media.includes(input.cara) ? 25 : 8,
    "Tujuan (maks 20)": f.tujuan[input.tujuan],
    "Pengalaman (maks 15)": 15 - Math.max(f.level - input.level, 0) * 6,
    "Keahlian & target (maks 10)":
      (kat.cocok.includes(kunci) ? 5 : 0) +
      (aturanTarget.some(a => ada(target, a.kata) && a.cocok.includes(kunci)) ? 5 : 0)
  };
  const total = Object.values(rincian).reduce((a, b) => a + b, 0);
  return { kunci, rincian, total };
}

// ===== TAMPILAN =====
function tambah(induk, tag, teks = "", kelas = "") {
  const el = document.createElement(tag);
  el.textContent = teks;
  if (kelas) el.className = kelas;
  induk.appendChild(el);
  return el;
}

function batang(induk, label, angka, satuan) {
  const baris = tambah(induk, "div", "", "baris");
  const judul = tambah(baris, "div", "", "baris-label");
  tambah(judul, "span", label);
  tambah(judul, "strong", angka + satuan);
  const jalur = tambah(baris, "div", "", "jalur");
  tambah(jalur, "div", "", "isi").style.width = angka + "%";
}

function donat(induk, porsi, jam) {
  const wrap = tambah(induk, "div", "", "donat-wrap");
  let awal = 0;
  const potongan = porsi.map((p, i) => {
    const bagian = `${warna[i]} ${awal}% ${awal + p}%`;
    awal += p;
    return bagian;
  });
  tambah(wrap, "div", "", "donat").style.background = `conic-gradient(${potongan.join(",")})`;

  const legenda = tambah(wrap, "ul", "", "legenda");
  porsi.forEach((p, i) => {
    const li = tambah(legenda, "li");
    tambah(li, "span", "", "titik").style.background = warna[i];
    li.append(`${namaTahap[i]}: ${p}% (±${(jam * p / 100).toFixed(1)} jam/minggu)`);
  });
}

function kartu(skor, unggulan, input) {
  const f = format[skor.kunci];
  const el = tambah(hasil, "article", "", unggulan ? "kartu unggulan" : "kartu");
  if (unggulan) tambah(el, "span", "⭐ Paling disarankan", "label-unggulan");
  tambah(el, "h2", f.nama);
  batang(el, "Skor kecocokan", skor.total, "/100");

  tambah(el, "h3", "Rincian skor");
  const rinci = tambah(el, "ul");
  Object.entries(skor.rincian).forEach(([k, v]) => tambah(rinci, "li", `${k}: ${v}`));

  if (input.jam < f.jam) {
    tambah(el, "p", `⚠️ Idealnya ${f.jam} jam per minggu, jadi pengerjaannya bisa lebih lama.`);
  }

  tambah(el, "h3", "Porsi kerja");
  donat(el, f.porsi, input.jam);

  tambah(el, "h3", "Ide judul");
  tambah(el, "p", f.judul(input.keahlian, input.target));

  tambah(el, "h3", "Rencana 4 minggu");
  const daftar = tambah(el, "ol");
  f.rencana.forEach(r => tambah(daftar, "li", r));
}

function tampilkan(input) {
  const kat = kategori.find(k => ada(input.keahlian.toLowerCase(), k.kata)) || kategoriUmum;
  const semua = Object.keys(format).map(k => hitungSkor(k, input, kat));
  const peringkat = [...semua].sort((a, b) => b.total - a.total);
  const terbaik = peringkat[0];

  hasil.hidden = true;
  hasil.innerHTML = "";

  tambah(hasil, "h2", `HALO ${input.nama}!`, "sapaan");

  const papan = tambah(hasil, "article", "", "kartu");
  tambah(papan, "h2", "Peringkat 6 format");
  peringkat.forEach(s => batang(papan, format[s.kunci].nama, s.total, "/100"));

  // Selalu tampilkan 3 format utama, tambah pemenang jika berbeda
  const detail = ["ebook", "webinar", "course"];
  if (!detail.includes(terbaik.kunci)) detail.push(terbaik.kunci);
  detail.forEach(k =>
    kartu(semua.find(s => s.kunci === k), k === terbaik.kunci, input)
  );

  const posisi = tambah(hasil, "article", "", "kartu");
  tambah(posisi, "h2", "Peluang posisi");
  kat.peran.forEach((p, i) => batang(posisi, namaPeran[i], p, "%"));

  tambah(hasil, "p", "*Skor, persentase, dan jam adalah simulasi aplikasi, bukan data pasar.", "catatan");

  ringkasan = `${input.keahlian} untuk ${input.target}: ` +
    peringkat.slice(0, 3).map(s => `${format[s.kunci].nama} ${s.total}/100`).join(", ");

  void hasil.offsetWidth;
  hasil.hidden = false;
  aksi.hidden = false;
  hasil.scrollIntoView({ behavior: "smooth" });
  simpanRiwayat(ringkasan);
}

// ===== RIWAYAT =====
function bacaRiwayat() {
  try {
    return JSON.parse(localStorage.getItem("riwayat")) || [];
  } catch {
    return [];
  }
}

function simpanRiwayat(teks) {
  const data = [teks, ...bacaRiwayat()].slice(0, 5);
  try { localStorage.setItem("riwayat", JSON.stringify(data)); } catch {}
  tampilkanRiwayat(data);
}

function tampilkanRiwayat(data) {
  daftarRiwayat.innerHTML = "";
  if (data.length === 0) tambah(daftarRiwayat, "li", "Belum ada riwayat.");
  data.forEach(item => tambah(daftarRiwayat, "li", item));
}

// ===== EVENT =====
form.addEventListener("submit", event => {
  event.preventDefault();
  const input = {
    nama: nilai("nama"),
    keahlian: nilai("keahlian"),
    target: nilai("target"),
    jam: Number(nilai("waktu")),
    level: Number(nilai("pengalaman")),
    cara: nilai("cara"),
    tujuan: nilai("tujuan")
  };

  if (!input.nama || !input.keahlian || !input.target) {
    alert("Isian tidak boleh hanya berisi spasi.");
    return;
  }
  tampilkan(input);
});

document.getElementById("salin").addEventListener("click", () => {
  navigator.clipboard.writeText(ringkasan)
    .then(() => alert("Hasil disalin!"))
    .catch(() => alert("Gagal menyalin."));
});

document.getElementById("ulang").addEventListener("click", () => {
  form.reset();
  hasil.hidden = true;
  aksi.hidden = true;
  window.scrollTo({ top: 0, behavior: "smooth" });
});

tampilkanRiwayat(bacaRiwayat());