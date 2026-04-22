// ========== Swayampak - Daily Home Kitchen App ==========

// Cart State
const cart = { items: [], total: 0 };

// Navbar scroll effect
window.addEventListener('scroll', () => {
  const nav = document.querySelector('.navbar');
  nav.classList.toggle('scrolled', window.scrollY > 50);
});

// Mobile menu toggle
document.addEventListener('DOMContentLoaded', () => {
  const menuBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');
  if (menuBtn) {
    menuBtn.addEventListener('click', () => {
      mobileNav.classList.toggle('open');
      menuBtn.textContent = mobileNav.classList.contains('open') ? '✕' : '☰';
    });
  }

  // Close mobile nav on link click
  document.querySelectorAll('.mobile-nav a').forEach(a => {
    a.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      menuBtn.textContent = '☰';
    });
  });

  // Cart sidebar
  const cartBtn = document.getElementById('cartBtn');
  const cartOverlay = document.getElementById('cartOverlay');
  const cartSidebar = document.getElementById('cartSidebar');
  const cartClose = document.getElementById('cartClose');

  const openCart = () => { cartOverlay.classList.add('open'); cartSidebar.classList.add('open'); document.body.style.overflow = 'hidden'; };
  const closeCart = () => { cartOverlay.classList.remove('open'); cartSidebar.classList.remove('open'); document.body.style.overflow = ''; };

  if (cartBtn) cartBtn.addEventListener('click', openCart);
  if (cartClose) cartClose.addEventListener('click', closeCart);
  if (cartOverlay) cartOverlay.addEventListener('click', closeCart);

  // Add to cart buttons
  document.querySelectorAll('.btn-add').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const card = btn.closest('.meal-card');
      const name = card.querySelector('h4').textContent;
      const price = parseInt(card.querySelector('.meal-price').textContent.replace(/[^\d]/g, ''));
      const img = card.querySelector('img').src;
      addToCart({ name, price, img, qty: 1 });
      
      // Button animation
      const orig = btn.textContent;
      btn.textContent = '✓ Added';
      btn.style.background = 'linear-gradient(135deg, #4CAF50, #388E3C)';
      setTimeout(() => { btn.textContent = orig; btn.style.background = ''; }, 1200);
    });
  });

  // Scroll animations
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

  // Smooth scroll for nav links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Search functionality
  const searchForm = document.querySelector('.hero-search');
  if (searchForm) {
    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const query = searchForm.querySelector('input').value;
      if (query.trim()) {
        showToast(`🔍 Searching for "${query}" near you...`);
      }
    });
  }

  // Category card clicks
  document.querySelectorAll('.cat-card').forEach(card => {
    card.addEventListener('click', () => {
      const category = card.querySelector('h3').textContent;
      showToast(`🍽️ Showing ${category} options...`);
      document.getElementById('specials')?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Plan subscription buttons
  document.querySelectorAll('.btn-plan').forEach(btn => {
    btn.addEventListener('click', () => {
      const plan = btn.closest('.plan-card').querySelector('h3').textContent;
      showToast(`📋 ${plan} plan selected! Setting up your subscription...`);
    });
  });

  // Login button
  document.querySelectorAll('.btn-login, .btn-cta').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      showToast('👋 Login feature coming soon!');
    });
  });

  initCounters();
});

function addToCart(item) {
  const existing = cart.items.find(i => i.name === item.name);
  if (existing) {
    existing.qty++;
  } else {
    cart.items.push({ ...item });
  }
  updateCart();
  showToast(`🛒 ${item.name} added to cart!`);
}

function removeFromCart(index) {
  cart.items.splice(index, 1);
  updateCart();
}

function updateQty(index, delta) {
  cart.items[index].qty += delta;
  if (cart.items[index].qty <= 0) {
    cart.items.splice(index, 1);
  }
  updateCart();
}

function updateCart() {
  const cartItemsEl = document.getElementById('cartItems');
  const cartBadge = document.querySelector('.cart-badge');
  const cartTotalEl = document.getElementById('cartTotal');
  const totalCount = cart.items.reduce((sum, i) => sum + i.qty, 0);
  cart.total = cart.items.reduce((sum, i) => sum + (i.price * i.qty), 0);

  if (cartBadge) cartBadge.textContent = totalCount;

  if (cartItemsEl) {
    if (cart.items.length === 0) {
      cartItemsEl.innerHTML = `<div class="cart-empty"><div class="icon">🛒</div><p>Your cart is empty</p><p style="font-size:0.82rem;margin-top:8px;">Add some delicious homemade meals!</p></div>`;
    } else {
      cartItemsEl.innerHTML = cart.items.map((item, i) => `
        <div class="cart-item">
          <div class="cart-item-img"><img src="${item.img}" alt="${item.name}"></div>
          <div class="cart-item-info">
            <h4>${item.name}</h4>
            <p>Home-cooked with love</p>
            <div class="cart-item-qty">
              <button onclick="updateQty(${i},-1)">−</button>
              <span>${item.qty}</span>
              <button onclick="updateQty(${i},1)">+</button>
            </div>
          </div>
          <div class="cart-item-price">₹${item.price * item.qty}</div>
        </div>
      `).join('');
    }
  }

  if (cartTotalEl) cartTotalEl.textContent = `₹${cart.total}`;
}

// Toast notification
function showToast(message) {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  toast.style.cssText = `position:fixed;bottom:30px;left:50%;transform:translateX(-50%) translateY(20px);background:#2D1B0E;color:#fff;padding:14px 28px;border-radius:50px;font-size:0.92rem;font-family:'Inter',sans-serif;z-index:9999;box-shadow:0 8px 32px rgba(0,0,0,0.2);opacity:0;transition:all 0.4s cubic-bezier(0.4,0,0.2,1);white-space:nowrap;`;
  document.body.appendChild(toast);
  requestAnimationFrame(() => { toast.style.opacity = '1'; toast.style.transform = 'translateX(-50%) translateY(0)'; });
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-50%) translateY(20px)';
    setTimeout(() => toast.remove(), 400);
  }, 2500);
}

// Animated counters
function initCounters() {
  const counters = document.querySelectorAll('.hero-stat .num');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = parseInt(entry.target.dataset.target);
        animateCounter(entry.target, target);
        observer.unobserve(entry.target);
      }
    });
  });
  counters.forEach(c => observer.observe(c));
}

function animateCounter(el, target) {
  let current = 0;
  const step = Math.ceil(target / 60);
  const suffix = el.dataset.suffix || '';
  const timer = setInterval(() => {
    current += step;
    if (current >= target) { current = target; clearInterval(timer); }
    el.textContent = current.toLocaleString() + suffix;
  }, 25);
}
