<template>
  <section id="location" class="section location-section">
    <SectionHeading>Где проходят занятия</SectionHeading>

    <div class="container">
      <article class="location-deck">
        <!-- Левая колонка (на мобилке — нижняя): адрес, детали, кнопки -->
        <div class="location-main">
          <div class="location-meta">
            <span class="meta-chip meta-chip--red">Центральный округ</span>
            <span class="meta-chip meta-chip--green">Рядом с ТРЦ «Галерея»</span>
          </div>

          <div class="address-row">
            <h3 class="location-address">
              г. Краснодар, ул. Володи Головатого, 274
            </h3>

            <button
              type="button"
              class="copy-btn"
              :class="{ 'is-copied': copied }"
              :aria-label="copied ? 'Адрес скопирован' : 'Скопировать адрес студии'"
              @click="copyAddress"
            >
              <svg v-if="!copied" class="copy-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true">
                <rect x="9" y="9" width="13" height="13" />
                <path d="M5 15H4V4h11v1" />
              </svg>
              <svg v-else class="copy-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="square" aria-hidden="true">
                <path d="M20 6L9 17l-5-5" />
              </svg>
              <span>{{ copied ? 'Скопировано' : 'Копировать' }}</span>
            </button>
          </div>

          <p class="location-desc">
            Студия расположена в самом центре Краснодара (пересечение ул. Володи Головатого и ул. Аэродромной, в
            нескольких кварталах от ТРЦ «Галерея»). Легко добираться после школы, университета или работы на трамвае,
            троллейбусе или автобусе.
          </p>

          <dl class="location-specs">
            <div class="spec-item">
              <dt>Формат зала</dt>
              <dd>Просторный зал с большими зеркалами и комфортным покрытием</dd>
            </div>
            <div class="spec-item">
              <dt>Как попасть на урок</dt>
              <dd>По предварительной записи в Telegram — подскажем точный вход и этаж</dd>
            </div>
          </dl>

          <footer class="location-actions">
            <div class="map-btns-row">
              <a
                href="https://yandex.ru/maps/?text=%D0%9A%D1%80%D0%B0%D1%81%D0%BD%D0%BE%D0%B4%D0%B0%D1%80%2C%20%D1%83%D0%BB%D0%B8%D1%86%D0%B0%20%D0%92%D0%BE%D0%BB%D0%BE%D0%B4%D0%B8%20%D0%93%D0%BE%D0%BB%D0%BE%D0%B2%D0%B0%D1%82%D0%BE%D0%B3%D0%BE%2C%20274"
                target="_blank"
                rel="noopener noreferrer"
                class="map-btn map-btn--yandex"
                @click="trackGoal('click_map', { service: 'yandex' })"
              >
                <svg class="map-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>Яндекс Карты</span>
              </a>

              <a
                href="https://2gis.ru/krasnodar/search/%D0%92%D0%BE%D0%BB%D0%BE%D0%B4%D0%B8%20%D0%93%D0%BE%D0%BB%D0%BE%D0%B2%D0%B0%D1%82%D0%BE%D0%B3%D0%BE%20274"
                target="_blank"
                rel="noopener noreferrer"
                class="map-btn map-btn--2gis"
                @click="trackGoal('click_map', { service: '2gis' })"
              >
                <svg class="map-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" />
                  <line x1="9" y1="3" x2="9" y2="18" />
                  <line x1="15" y1="6" x2="15" y2="21" />
                </svg>
                <span>Маршрут в 2ГИС</span>
              </a>
            </div>

            <StringWaveButton
              class="location-tg-btn"
              goal="tg_location"
              :href="'https://t.me/jsmjm?text=' + encodeURIComponent('Здравствуйте! Подскажите, пожалуйста, расписание групп на Володи Головатого, 274.')"
              target="_blank"
            >
              Записаться в Telegram
            </StringWaveButton>
          </footer>
        </div>

        <!-- Правая колонка (на мобилке — компактная верхняя карта Краснодара) -->
        <div class="radar-panel" aria-hidden="true">
          <div class="radar-topbar">
            <span class="radar-tag">KRD // OSM-VECTOR</span>
            <span class="radar-coords">45.0403° N · 38.9643° E</span>
          </div>

          <div class="radar-map">
            <img
              src="/images/krasnodar-map.svg"
              alt=""
              width="640"
              height="440"
              loading="lazy"
              decoding="async"
              class="radar-svg"
            />

            <!-- Пульсирующий маркер точно на здании ул. Володи Головатого, 274 (центр 50% / 50%) -->
            <div class="studio-pin">
              <span class="pin-pulse"></span>
              <span class="pin-core"></span>
              <span class="pin-label">VEYRAUCH · 274</span>
            </div>

            <span class="map-direction">ТРЦ «ГАЛЕРЕЯ» →</span>
          </div>

          <div class="radar-footer">
            <span>УЛ. В. ГОЛОВАТОГО × ЧКАЛОВА</span>
            <span class="radar-status">
              <span class="status-dot"></span>
              ЦЕНТР
            </span>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup>
import { ref, onUnmounted } from 'vue';
import { useAnalytics } from '../composables/useAnalytics';

const { trackGoal } = useAnalytics();

const copied = ref(false);
let copyTimer = null;

async function copyAddress() {
  const address = 'г. Краснодар, ул. Володи Головатого, 274';
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(address);
    } else {
      const textarea = document.createElement('textarea');
      textarea.value = address;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    copied.value = true;
    trackGoal('copy_address');
    if (copyTimer) clearTimeout(copyTimer);
    copyTimer = setTimeout(() => {
      copied.value = false;
      copyTimer = null;
    }, 2200);
  } catch {
    // Без падений в ограниченных режимах браузера
  }
}

onUnmounted(() => {
  if (copyTimer) {
    clearTimeout(copyTimer);
    copyTimer = null;
  }
});
</script>

<style scoped>
.location-section {
  z-index: 2;
  padding-top: clamp(48px, 6vh, 72px);
  padding-bottom: clamp(48px, 6vh, 72px);
}

.location-section :deep(.section-title) {
  margin-bottom: 20px;
}

.location-deck {
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: #08080a;
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) minmax(300px, 1fr);
  align-items: stretch;
}

/* --- Основная колонка --- */
.location-main {
  padding: 28px 30px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.location-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.meta-chip {
  font-family: 'Tektur', sans-serif;
  font-size: 0.72rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
  padding: 4px 10px;
  border: 1px solid rgba(255, 255, 255, 0.16);
}

.meta-chip--red {
  color: #fff;
  background: rgba(255, 16, 83, 0.16);
  border-color: rgba(255, 16, 83, 0.52);
}

.meta-chip--green {
  color: var(--neon-green);
  background: rgba(0, 255, 115, 0.08);
  border-color: rgba(0, 255, 115, 0.34);
}

.address-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px 16px;
}

.location-address {
  font-family: 'Unbounded', sans-serif;
  font-size: clamp(1.15rem, 2.2vw, 1.6rem);
  font-weight: 800;
  line-height: 1.3;
  color: #fff;
}

.copy-btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 7px 12px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  background: rgba(255, 255, 255, 0.04);
  color: rgba(255, 255, 255, 0.85);
  font-family: 'Tektur', sans-serif;
  font-size: 0.72rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.9px;
  cursor: pointer;
  flex-shrink: 0;
  transition: border-color 0.2s ease, color 0.2s ease, background-color 0.2s ease;
}

.copy-btn:hover,
.copy-btn:focus-visible {
  border-color: var(--neon-purple);
  color: #fff;
  outline: none;
}

.copy-btn.is-copied {
  border-color: var(--neon-green);
  color: var(--neon-green);
  background: rgba(0, 255, 115, 0.1);
}

.copy-icon {
  inline-size: 13px;
  block-size: 13px;
  flex-shrink: 0;
}

.location-desc {
  font-family: 'Manrope', sans-serif;
  font-size: 0.95rem;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.78);
}

.location-specs {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  border-block: 1px solid rgba(255, 255, 255, 0.1);
}

.spec-item {
  padding: 14px 16px 14px 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.spec-item:last-child {
  padding: 14px 0 14px 16px;
  border-inline-start: 1px solid rgba(255, 255, 255, 0.1);
}

.spec-item dt {
  font-family: 'Tektur', sans-serif;
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: rgba(255, 255, 255, 0.5);
}

.spec-item dd {
  font-family: 'Manrope', sans-serif;
  font-size: 0.9rem;
  line-height: 1.45;
  color: rgba(255, 255, 255, 0.9);
}

/* --- Кнопки маршрутов и Telegram --- */
.location-actions {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-block-start: auto;
}

.map-btns-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.map-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-block-size: 46px;
  padding: 10px 14px;
  font-family: 'Manrope', sans-serif;
  font-size: 0.88rem;
  font-weight: 700;
  text-decoration: none;
  color: #fff;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.16);
  transition: background-color 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
}

@media (hover: hover) {
  .map-btn:hover {
    transform: translateY(-2px);
  }
}

.map-btn--yandex:hover,
.map-btn--yandex:focus-visible {
  background: rgba(255, 16, 83, 0.14);
  border-color: var(--neon-red);
  outline: none;
}

.map-btn--2gis:hover,
.map-btn--2gis:focus-visible {
  background: rgba(0, 255, 115, 0.1);
  border-color: var(--neon-green);
  outline: none;
}

.map-icon {
  inline-size: 16px;
  block-size: 16px;
  flex-shrink: 0;
}

.location-tg-btn {
  inline-size: 100%;
  padding: 13px 20px !important;
  font-size: 0.84rem !important;
  letter-spacing: 1.2px !important;
}

/* --- Координатный радар-экран --- */
.radar-panel {
  border-inline-start: 1px solid rgba(255, 255, 255, 0.12);
  background: #060608;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: relative;
  overflow: hidden;
}

.radar-topbar,
.radar-footer {
  padding: 11px 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  font-family: 'Tektur', sans-serif;
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 1.1px;
  color: rgba(255, 255, 255, 0.55);
  z-index: 2;
}

.radar-topbar {
  border-block-end: 1px solid rgba(255, 255, 255, 0.08);
}

.radar-footer {
  border-block-start: 1px solid rgba(255, 255, 255, 0.08);
}

.radar-tag {
  color: var(--neon-red);
}

.radar-map {
  position: relative;
  flex: 1;
  min-block-size: 240px;
  overflow: hidden;
}

.radar-svg {
  position: absolute;
  inset: 0;
  inline-size: 100%;
  block-size: 100%;
  object-fit: cover;
  object-position: center;
  display: block;
}

.studio-pin {
  position: absolute;
  inset-inline-start: 50%;
  inset-block-start: 50%;
  transform: translate(-50%, -50%);
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
  z-index: 3;
}

.map-direction {
  position: absolute;
  inset-inline-end: 12px;
  inset-block-end: 10px;
  padding: 3px 8px;
  background: rgba(6, 6, 8, 0.88);
  border: 1px solid rgba(0, 255, 115, 0.4);
  color: var(--neon-green);
  font-family: 'Tektur', sans-serif;
  font-size: 0.64rem;
  font-weight: 600;
  letter-spacing: 0.9px;
  pointer-events: none;
  z-index: 2;
}

.pin-core {
  inline-size: 10px;
  block-size: 10px;
  border-radius: 50%;
  background: var(--neon-red);
  box-shadow: 0 0 12px var(--neon-red);
  position: relative;
  z-index: 2;
}

.pin-pulse {
  position: absolute;
  inline-size: 36px;
  block-size: 36px;
  border-radius: 50%;
  border: 1.5px solid var(--neon-red);
  opacity: 0.5;
}

@media (prefers-reduced-motion: no-preference) {
  .pin-pulse {
    animation: radar-ping 2.6s cubic-bezier(0, 0, 0.2, 1) infinite;
  }
}

@keyframes radar-ping {
  0% {
    transform: scale(0.35);
    opacity: 0.85;
  }
  100% {
    transform: scale(2.1);
    opacity: 0;
  }
}

.pin-label {
  position: absolute;
  inset-block-end: 16px;
  inset-inline-start: 12px;
  white-space: nowrap;
  padding: 3px 8px;
  background: rgba(8, 8, 10, 0.92);
  border: 1px solid rgba(255, 16, 83, 0.65);
  color: #fff;
  font-family: 'Tektur', sans-serif;
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 1px;
}

.radar-status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--neon-green);
}

.status-dot {
  inline-size: 6px;
  block-size: 6px;
  border-radius: 50%;
  background: var(--neon-green);
}

/* --- Адаптив (Mobile-First: радар сверху, кнопки рядом) --- */
@media (max-width: 900px) {
  .location-section {
    padding-top: 40px;
    padding-bottom: 40px;
  }

  .location-section :deep(.section-title) {
    margin-bottom: 14px;
  }

  .location-deck {
    grid-template-columns: 1fr;
  }

  .radar-panel {
    order: -1;
    border-inline-start: none;
    border-block-end: 1px solid rgba(255, 255, 255, 0.12);
  }

  .radar-map {
    min-block-size: 145px;
  }

  .location-main {
    padding: 18px 16px;
    gap: 14px;
  }

  .location-address {
    font-size: 1.05rem;
  }

  .location-desc {
    font-size: 0.88rem;
    line-height: 1.5;
  }

  .location-specs {
    grid-template-columns: 1fr;
  }

  .spec-item {
    padding: 10px 0;
  }

  .spec-item:last-child {
    padding: 10px 0;
    border-inline-start: none;
    border-block-start: 1px solid rgba(255, 255, 255, 0.08);
  }

  .map-btn {
    font-size: 0.82rem;
    padding: 10px 8px;
    gap: 6px;
  }
}
</style>
