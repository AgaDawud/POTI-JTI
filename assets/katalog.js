/* Halaman katalog_jajanan.html: semua jajanan + filter kategori + pencarian */
const cari = document.getElementById('search');
const empty = document.getElementById('empty');
const jumlah = document.getElementById('jumlah');
const filterBox = document.getElementById('kategori');

const SEMUA = 'Semua';
// urutan dari kategoriList (produk.js); kategori lain yang ada di data ikut ditambahkan
const daftarKategori = [SEMUA, ...new Set([...kategoriList, ...produk.map(p => p.kategori)])];
let aktif = SEMUA;

// tombol kategori dibuat otomatis dari data produk
filterBox.innerHTML = daftarKategori.map(k => {
  const n = k === SEMUA ? produk.length : produk.filter(p => p.kategori === k).length;
  return `<button type="button" class="chip" data-k="${esc(k)}" aria-pressed="false">${esc(k)} <span>${n}</span></button>`;
}).join('');

function tandaiAktif() {
  filterBox.querySelectorAll('.chip').forEach(b => {
    const on = b.dataset.k === aktif;
    b.classList.toggle('active', on);
    b.setAttribute('aria-pressed', String(on));
  });
}

function render() {
  const q = cari.value.trim().toLowerCase();
  const list = produk.filter(p =>
    (aktif === SEMUA || p.kategori === aktif) &&
    (p.nama + ' ' + p.kategori).toLowerCase().includes(q)
  );

  grid.innerHTML = list.map(kartuHTML).join('');
  empty.hidden = list.length > 0;
  empty.textContent = (!q && aktif !== SEMUA)
    ? `Belum ada jajanan di kategori ${aktif}.`
    : 'Jajanan tidak ditemukan.';

  let teks = (q || aktif !== SEMUA) ? `${list.length} jajanan ditemukan` : `Menampilkan semua ${list.length} jajanan`;
  if (aktif !== SEMUA) teks += ` di kategori ${aktif}`;
  if (q) teks += ` untuk "${cari.value.trim()}"`;
  jumlah.textContent = teks;
}

filterBox.addEventListener('click', e => {
  const b = e.target.closest('.chip');
  if (!b) return;
  aktif = b.dataset.k;
  tandaiAktif();
  render();
});
cari.addEventListener('input', render);

tandaiAktif();
render();
