
function scrollRow(dir) {
  const row = document.getElementById('carouselRow');
  const scrollAmount = row.querySelector('.movie-card').offsetWidth + 32; // card width + gap
  row.scrollBy({ left: dir * scrollAmount * 2, behavior: 'smooth' });
}
