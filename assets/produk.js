const kategoriList = ['Makanan', 'Camilan', 'Minuman'];

const produk = [
  { kategori: 'Camilan', nama: 'Cilok',      harga: 6000,  img: 'assets/img/images_(4).jpg.jpeg' },
  { kategori: 'Camilan', nama: 'Sempol',     harga: 6000,  img: 'assets/img/images_(3).jpg.jpeg' },
  { kategori: 'Camilan', nama: 'Tahu Krispi',harga: 6000,  img: 'assets/img/images_(1).jpg.jpeg' },
  { kategori: 'Camilan', nama: 'Risol',      harga: 3000,  img: 'assets/img/images_(2).jpg.jpeg' },
  { kategori: 'Camilan', nama: 'Martabak',   harga: 3000,  img: 'assets/img/images_(5).jpg.jpeg' },
  { kategori: 'Makanan', nama: 'Mie Ayam',   harga: 8000,  img: 'assets/img/images_(6).jpg.jpeg' },
  { kategori: 'Camilan', nama: 'Donat',      harga: 3000,  img: 'assets/img/images_(7).jpg.jpeg' },
  // Contoh minuman: ganti nama, harga, dan gambar sesuai data asli
  { kategori: 'Minuman', nama: 'Teh Kotak',    harga: 3000,  img: 'assets/img/images_).jpg' },
  { kategori: 'Minuman', nama: 'Susu Cimory Peanut Butter',  harga: 7000,  img: 'assets/img/variant_image_gQQxIi1701334295.jpg' },
  { kategori: 'Minuman', nama: 'Aqua', harga: 3000,  img: 'assets/img/TI4AwRV9M5bq5DrGbE5jS0Ztex9z5AYexbSfaeLF.jpg' },
  { kategori: 'Minuman', nama: 'Teh Pucuk', harga: 4000,  img: 'assets/img/download.jpg' },
  { kategori: 'Minuman', nama: 'Susu Ultra Milk Coklat', harga: 4000,  img: 'assets/img/apotek_online_k24klik_20200810091603359225_ULTRA-MILK-COKELAT.jpg' },
];

const rupiah = n => n.toLocaleString('id-ID');

const esc = s => String(s).replace(/[&<>"']/g, c => (
  { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
));

const kartuHTML = p => `
    <article class="card">
      <img src="${encodeURI(p.img)}" alt="${esc(p.nama)}">
      <h3>${esc(p.nama)}</h3>
      <div class="price"><small>Rp.</small><b>${rupiah(p.harga)}</b></div>
    </article>`;
