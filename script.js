// ========================
// 1. Переключение темы
// ========================
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

// Проверка сохраненной темы
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
  body.classList.add('dark');
  themeToggle.textContent = 'Светлая';
} else {
  themeToggle.textContent = 'Тёмная';
}

themeToggle.addEventListener('click', () => {
  body.classList.toggle('dark');
  const isDark = body.classList.contains('dark');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
  themeToggle.textContent = isDark ? 'Светлая' : 'Тёмная';
});

// ========================
// 2. Корзина (счетчик)
// ========================
let cartTotal = 0;
const cartCountSpan = document.getElementById('cartCount');

function updateCartDisplay() {
  cartCountSpan.textContent = cartTotal;
}

// Обработчики для кнопок "Купить" и "Минус"
document.querySelectorAll('.product-card').forEach(card => {
  const addBtn = card.querySelector('.btn--add-to-cart');
  const removeBtn = card.querySelector('.btn--remove-from-cart');

  addBtn.addEventListener('click', () => {
    cartTotal++;
    updateCartDisplay();
  });

  removeBtn.addEventListener('click', () => {
    if (cartTotal > 0) {
      cartTotal--;
      updateCartDisplay();
    }
  });
});

// ========================
// 3. Слайдер отзывов
// ========================
const slides = document.querySelectorAll('.slider__slide');
const prevBtn = document.querySelector('.slider__btn--prev');
const nextBtn = document.querySelector('.slider__btn--next');
let currentSlide = 0;

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle('active', i === index);
  });
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}

function prevSlide() {
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  showSlide(currentSlide);
}

nextBtn.addEventListener('click', nextSlide);
prevBtn.addEventListener('click', prevSlide);

// ========================
// 4. Кнопка "Подробнее" (обложка)
// ========================
const heroBtn = document.getElementById('heroBtn');
heroBtn.addEventListener('click', () => {
  alert('Здесь может быть ваше уникальное предложение или дополнительная информация о магазине.');
});

// ========================
// 5. Форма (5 вопросов)
// ========================
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const city = document.getElementById('city').value.trim();
  const product = document.getElementById('product').value;
  const message = document.getElementById('message').value.trim();

  if (!name || !email) {
    formMessage.textContent = 'Пожалуйста, заполните имя и email.';
    formMessage.style.color = '#ef4444';
    return;
  }

  // Имитация отправки
  formMessage.textContent = `Спасибо, ${name}! Ваш вопрос отправлен. Мы свяжемся с вами в ближайшее время.`;
  formMessage.style.color = '#10b981';

  contactForm.reset();
  setTimeout(() => {
    formMessage.textContent = '';
  }, 5000);
});