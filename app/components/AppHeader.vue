<template>
  <header class="app-header" :class="{ 'is-scrolled': isScrolled, 'is-menu-open': isMenuOpen }">
    <a href="#" class="logo" aria-label="Школа K-pop танцев Veyrauch — наверх" @click="isMenuOpen = false">VEYRAUCH</a>

    <nav class="header-nav" aria-label="Навигация по разделам">
      <a v-for="item in navItems" :key="item.href" :href="item.href" class="nav-link">{{ item.label }}</a>
    </nav>

    <div class="header-actions">
      <a href="tel:+79058583082" class="header-phone" aria-label="Позвонить: +7 905 858-30-82" @click="trackGoal('click_phone', { placement: 'header' })">
        <svg class="phone-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
        </svg>
        <span class="phone-text">+7 905 858-30-82</span>
      </a>
      <StringWaveButton class="book-btn" goal="tg_header" :href="'https://t.me/jsmjm?text=' + encodeURIComponent('Здравствуйте! Хочу записаться на пробное занятие.')" target="_blank">Записаться</StringWaveButton>

      <button
        type="button"
        class="menu-toggle"
        :aria-expanded="isMenuOpen"
        aria-controls="mobile-nav-drawer"
        :aria-label="isMenuOpen ? 'Закрыть меню разделов' : 'Открыть меню разделов'"
        @click="isMenuOpen = !isMenuOpen"
      >
        <span class="menu-line" aria-hidden="true"></span>
        <span class="menu-line" aria-hidden="true"></span>
      </button>
    </div>

    <nav
      v-if="isMenuOpen"
      id="mobile-nav-drawer"
      class="mobile-nav"
      aria-label="Мобильная навигация по разделам"
    >
      <a
        v-for="item in navItems"
        :key="`mob-${item.href}`"
        :href="item.href"
        class="mobile-nav-link"
        @click="isMenuOpen = false"
      >
        {{ item.label }}
      </a>
    </nav>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import StringWaveButton from './StringWaveButton.vue';
import { useAnalytics } from '../composables/useAnalytics';

const { trackGoal } = useAnalytics();

const navItems = [
  { href: '#about', label: 'О тренере' },
  { href: '#format', label: 'Формат и группы' },
  { href: '#prices', label: 'Цены' },
  { href: '#location', label: 'Адрес' },
  { href: '#faq', label: 'Вопросы' }
];

const isScrolled = ref(false);
const isMenuOpen = ref(false);

const handleScroll = () => {
  isScrolled.value = window.scrollY > 50;
};

const handleKeyDown = (e) => {
  if (e.key === 'Escape' && isMenuOpen.value) {
    isMenuOpen.value = false;
  }
};

onMounted(() => {
  handleScroll();
  window.addEventListener('scroll', handleScroll, { passive: true });
  window.addEventListener('keydown', handleKeyDown);
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
  window.removeEventListener('keydown', handleKeyDown);
});
</script>

<style scoped>
.app-header {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  max-width: 100%;
  box-sizing: border-box;
  padding-top: 40px;
  padding-bottom: 40px;
  padding-left: var(--container-padding-x);
  padding-right: var(--container-padding-x);
  display: flex;
  justify-content: space-between;
  align-items: center;
  z-index: 50;
  background: linear-gradient(to bottom, rgba(0, 0, 0, 0.9) 0%, rgba(0, 0, 0, 0.4) 60%, rgba(0, 0, 0, 0) 100%);
  transition: padding-top 0.6s cubic-bezier(0.25, 1, 0.5, 1), padding-bottom 0.6s cubic-bezier(0.25, 1, 0.5, 1), background 0.6s cubic-bezier(0.25, 1, 0.5, 1), opacity 1.5s ease-out, filter 1.5s ease-out, transform 1.5s ease-out;
}

.app-header.is-scrolled,
.app-header.is-menu-open {
  padding-top: 15px;
  padding-bottom: 15px;
  background: rgba(5, 5, 8, 0.96);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.logo {
  font-family: 'Unbounded', sans-serif;
  font-size: 1.8rem;
  font-weight: 900;
  letter-spacing: 2px;
  color: var(--text-color);
  text-decoration: none;
  text-transform: uppercase;
  text-shadow: 0 0 15px rgba(255, 16, 83, 0.4);
  cursor: pointer;
  transition: font-size 0.6s cubic-bezier(0.25, 1, 0.5, 1);
  white-space: nowrap;
  flex-shrink: 0;
}

.header-nav {
  display: flex;
  align-items: center;
  gap: 22px;
}

.nav-link {
  font-family: 'Manrope', sans-serif;
  font-size: 0.92rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.78);
  text-decoration: none;
  transition: color 0.25s ease, text-shadow 0.25s ease;
  white-space: nowrap;
}

.nav-link:hover {
  color: #fff;
  text-shadow: 0 0 10px rgba(176, 38, 255, 0.65);
}

.app-header.is-scrolled .logo {
  font-size: 1.4rem;
}

/* При желании можно немного уменьшить кнопку для хедера */
.app-header .book-btn {
  font-size: 0.88rem !important;
  padding: 10px 24px !important;
  flex-shrink: 0 !important;
  white-space: nowrap !important;
  width: auto !important;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 25px;
  flex-shrink: 0;
}

.header-phone {
  color: var(--text-color);
  text-decoration: none;
  font-weight: 600;
  font-size: 1rem;
  transition: color 0.3s ease, text-shadow 0.3s ease, background 0.3s ease, border-color 0.3s ease;
  white-space: nowrap;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.phone-icon {
  display: none;
}

.header-phone:hover {
  color: #ff1053;
  text-shadow: 0 0 10px rgba(255, 16, 83, 0.4);
}

.menu-toggle {
  display: none;
  width: 36px;
  height: 36px;
  padding: 0;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: rgba(255, 255, 255, 0.04);
  cursor: pointer;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 5px;
  flex-shrink: 0;
  transition: border-color 0.2s ease, background-color 0.2s ease;
}

.menu-toggle:hover,
.menu-toggle:focus-visible {
  border-color: var(--neon-purple);
  outline: none;
}

.menu-line {
  display: block;
  width: 16px;
  height: 1.5px;
  background: #fff;
  transition: transform 0.22s ease;
}

.app-header.is-menu-open .menu-line:first-child {
  transform: translateY(3.25px) rotate(45deg);
}

.app-header.is-menu-open .menu-line:last-child {
  transform: translateY(-3.25px) rotate(-45deg);
}

.mobile-nav {
  position: absolute;
  top: 100%;
  left: 0;
  width: 100%;
  background: rgba(6, 6, 8, 0.98);
  border-bottom: 1px solid rgba(255, 255, 255, 0.12);
  display: flex;
  flex-direction: column;
  padding: 8px var(--container-padding-x) 16px;
}

.mobile-nav-link {
  padding: 13px 4px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.07);
  font-family: 'Unbounded', sans-serif;
  font-size: 0.9rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.85);
  text-decoration: none;
  transition: color 0.2s ease;
}

.mobile-nav-link:last-child {
  border-bottom: none;
}

.mobile-nav-link:hover,
.mobile-nav-link:focus-visible {
  color: var(--neon-red);
  outline: none;
}

@media (max-width: 1120px) {
  .header-nav {
    display: none;
  }

  .menu-toggle {
    display: inline-flex;
  }
}

@media (max-width: 1024px) {
  .app-header {
    padding-top: 26px;
    padding-bottom: 26px;
  }
  .header-actions {
    gap: 18px;
  }
}

@media (max-width: 768px) {
  .app-header {
    padding-top: 16px;
    padding-bottom: 16px;
  }
  .logo {
    font-size: 1.3rem;
    letter-spacing: 1px;
  }
  .app-header.is-scrolled .logo {
    font-size: 1.15rem;
  }
  .header-actions {
    gap: 10px;
  }
  .header-phone {
    font-size: 0.9rem;
  }
  .app-header .book-btn {
    height: 36px !important;
    padding: 0 14px !important;
    font-size: 0.78rem !important;
    line-height: 1 !important;
  }
  .menu-toggle {
    width: 36px;
    height: 36px;
  }
}

@media (max-width: 640px) {
  .phone-text {
    display: none;
  }
  .phone-icon {
    display: block;
    width: 16px;
    height: 16px;
  }
  .header-phone {
    width: 36px;
    height: 36px;
    border-radius: 0;
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid rgba(255, 255, 255, 0.16);
    justify-content: center;
    padding: 0;
  }
  .header-phone:hover,
  .header-phone:active {
    background: rgba(255, 16, 83, 0.2);
    border-color: var(--neon-red);
    color: #fff;
  }
}

@media (max-width: 480px) {
  .app-header {
    padding-top: 12px;
    padding-bottom: 12px;
  }
  .logo {
    font-size: 1.05rem;
    letter-spacing: 0.3px;
  }
  .app-header.is-scrolled .logo {
    font-size: 0.95rem;
  }
  .header-actions {
    gap: 8px;
    flex-direction: row;
    align-items: center;
  }
  .header-phone,
  .menu-toggle {
    width: 34px;
    height: 34px;
    border-radius: 0;
  }
  .phone-icon {
    width: 15px;
    height: 15px;
  }
  .app-header .book-btn {
    height: 34px !important;
    padding: 0 11px !important;
    font-size: 0.72rem !important;
    letter-spacing: 0.4px !important;
  }
}
</style>
