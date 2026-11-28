const menuBtn = document.getElementById('menuBtn');
const sideMenu = document.getElementById('sideMenu');
const closeBtn = document.getElementById('closeBtn');
const navLinks = document.querySelectorAll('.side-menu a');

// Fungsi untuk buka menu
function openMenu() {
  menuBtn.classList.add('active');
  sideMenu.classList.add('active');
}

// Fungsi untuk tutup menu
function closeMenu() {
  menuBtn.classList.remove('active');
  sideMenu.classList.remove('active');
}

// Toggle menu saat hamburger diklik
menuBtn.addEventListener('click', function(e) {
  e.stopPropagation();
  if (sideMenu.classList.contains('active')) {
    closeMenu();
  } else {
    openMenu();
  }
});

// Tutup menu saat close button diklik
closeBtn.addEventListener('click', function() {
  closeMenu();
});

// Tutup menu saat link di menu diklik
navLinks.forEach(function(link) {
  link.addEventListener('click', function() {
    closeMenu();
  });
});

// Tutup menu saat klik di area luar menu
document.addEventListener('click', function(e) {
  if (!menuBtn.contains(e.target) && !sideMenu.contains(e.target)) {
    if (sideMenu.classList.contains('active')) {
      closeMenu();
    }
  }
});

// Tutup menu saat tekan tombol ESC
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape' && sideMenu.classList.contains('active')) {
    closeMenu();
  }
});