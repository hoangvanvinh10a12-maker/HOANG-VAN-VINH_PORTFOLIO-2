const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;
const userTheme = localStorage.getItem('preferredTheme');
const galleryModal = document.getElementById('galleryModal');
const modalImage = document.getElementById('modalImage');
const modalCaption = document.getElementById('modalCaption');
const closeModal = document.getElementById('closeModal');
const modalBackdrop = document.getElementById('modalBackdrop');
const prevSlide = document.getElementById('prevSlide');
const nextSlide = document.getElementById('nextSlide');
const showcaseGallery = document.getElementById('showcaseGallery');
const modalButtons = document.querySelectorAll('.open-modal');

const galleries = {
  bookmark: [
    {
      src: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80',
      caption: 'Bookmark app với cấu trúc đơn giản, dễ nhớ.'
    },
    {
      src: 'https://images.unsplash.com/photo-1517142089942-ba376ce32a1e?auto=format&fit=crop&w=1200&q=80',
      caption: 'Giao diện ấm áp, thân thiện với màu sắc dịu nhẹ.'
    },
    {
      src: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=1200&q=80',
      caption: 'Thiết kế trải nghiệm người dùng rõ ràng và trực quan.'
    }
  ],
  model3d: [
    {
      src: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
      caption: 'Mô hình 3D tông trầm tạo chiều sâu cho giao diện.'
    },
    {
      src: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1200&q=80',
      caption: 'Chi tiết thiết kế sắc nét và hiện đại.'
    },
    {
      src: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
      caption: 'Cảm giác cinematic với đèn sáng ấm và chiều sâu mạnh mẽ.'
    }
  ]
};

let activeGallery = null;
let activeIndex = 0;
let scrollPosition = 0;
let isHovering = false;

function setTheme(mode) {
  html.setAttribute('data-theme', mode);
  themeToggle.textContent = mode === 'dark' ? 'Light' : 'Dark';
  localStorage.setItem('preferredTheme', mode);
}

if (userTheme) {
  setTheme(userTheme);
} else {
  setTheme(window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
}

themeToggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  setTheme(current === 'dark' ? 'light' : 'dark');
});

function openGallery(key) {
  activeGallery = galleries[key];
  activeIndex = 0;
  updateModal();
  galleryModal.classList.add('show');
  galleryModal.setAttribute('aria-hidden', 'false');
}

function closeGallery() {
  galleryModal.classList.remove('show');
  galleryModal.setAttribute('aria-hidden', 'true');
}

function updateModal() {
  if (!activeGallery || activeGallery.length === 0) return;
  const item = activeGallery[activeIndex];
  modalImage.src = item.src;
  modalCaption.textContent = item.caption;
}

modalButtons.forEach(button => {
  button.addEventListener('click', () => {
    const galleryKey = button.dataset.gallery;
    openGallery(galleryKey);
  });
});

closeModal.addEventListener('click', closeGallery);
modalBackdrop.addEventListener('click', closeGallery);

prevSlide.addEventListener('click', () => {
  if (!activeGallery) return;
  activeIndex = (activeIndex - 1 + activeGallery.length) % activeGallery.length;
  updateModal();
});

nextSlide.addEventListener('click', () => {
  if (!activeGallery) return;
  activeIndex = (activeIndex + 1) % activeGallery.length;
  updateModal();
});

window.addEventListener('keydown', (event) => {
  if (galleryModal.classList.contains('show')) {
    if (event.key === 'Escape') closeGallery();
    if (event.key === 'ArrowLeft') prevSlide.click();
    if (event.key === 'ArrowRight') nextSlide.click();
  }
});

if (showcaseGallery) {
  showcaseGallery.addEventListener('mouseenter', () => { isHovering = true; });
  showcaseGallery.addEventListener('mouseleave', () => { isHovering = false; });
}

setInterval(() => {
  if (!showcaseGallery || isHovering) return;
  const maxScroll = showcaseGallery.scrollWidth - showcaseGallery.clientWidth;
  scrollPosition += 340;
  if (scrollPosition > maxScroll) scrollPosition = 0;
  showcaseGallery.scrollTo({ left: scrollPosition, behavior: 'smooth' });
}, 4200);
