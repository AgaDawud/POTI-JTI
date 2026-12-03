/* Dipakai di semua halaman: navbar, menu burger, dan kartu Rekomendasi Jajanan di beranda. */

/* Rekomendasi Jajanan (beranda): tampilkan sejumlah data-batas jajanan pertama, tanpa pencarian */
const grid = document.getElementById('grid');
if (grid && grid.dataset.batas) {
  grid.innerHTML = produk.slice(0, Number(grid.dataset.batas)).map(kartuHTML).join('');
}

const navbar = document.getElementById('navbar');
const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 20);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

const burger = document.getElementById('burger');
const menu = document.getElementById('menu');
burger.addEventListener('click', () => menu.classList.toggle('open'));
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.classList.remove('open')));
