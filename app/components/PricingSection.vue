<template>
  <section id="prices" class="section pricing-section">
    <SectionHeading>Стоимость и абонементы</SectionHeading>

    <div class="container">
      <p class="pricing-lead">
        Прозрачные тарифы для начинающих танцоров в Краснодаре. Начни с пробной тренировки, выбери удобный абонемент в
        мини-группу или запишись на индивидуальные занятия по K-pop и cover dance.
      </p>

      <!-- Мобильный переключатель тарифов под один палец (на десктопе скрыт) -->
      <div class="mobile-plan-tabs" role="tablist" aria-label="Выбор тарифа">
        <button
          v-for="plan in plans"
          :key="`tab-${plan.id}`"
          type="button"
          role="tab"
          :aria-selected="activePlanId === plan.id"
          :aria-controls="`price-pass-${plan.id}`"
          class="plan-tab"
          :class="[
            `plan-tab--${plan.accent}`,
            { 'is-active': activePlanId === plan.id }
          ]"
          @click="activePlanId = plan.id"
        >
          <span class="plan-tab-bar" aria-hidden="true"></span>
          <span class="plan-tab-name">{{ plan.shortTitle }}</span>
          <span class="plan-tab-price">от {{ plan.price }} ₽</span>
        </button>
      </div>

      <!-- Сетка билетов-пропусков (на мобилке показывается активный, на десктопе — все 3 в ряд) -->
      <div class="pricing-grid">
        <article
          v-for="plan in plans"
          :id="`price-pass-${plan.id}`"
          :key="plan.id"
          class="pass-card"
          :class="[
            `pass-card--${plan.accent}`,
            {
              'pass-card--featured': plan.featured,
              'is-mobile-active': activePlanId === plan.id
            }
          ]"
        >
          <span class="pass-top-stripe" aria-hidden="true"></span>

          <header class="pass-header">
            <div class="pass-meta">
              <span class="pass-code">{{ plan.code }}</span>
              <span class="pass-badge">{{ plan.badge }}</span>
            </div>

            <h3 class="pass-title">{{ plan.title }}</h3>

            <p class="pass-amount">
              <span class="pass-prefix">от</span>
              <span class="pass-value">{{ plan.price }}</span>
              <span class="pass-currency">₽</span>
            </p>
            <p class="pass-period">{{ plan.subtitle }}</p>
          </header>

          <!-- Линия отрыва билета с боковыми вырезами -->
          <div class="pass-perforation" aria-hidden="true"></div>

          <ul class="pass-features">
            <li v-for="feature in plan.features" :key="feature" class="pass-feature">
              <span class="feature-check" aria-hidden="true">✦</span>
              <span>{{ feature }}</span>
            </li>
          </ul>

          <footer class="pass-footer">
            <StringWaveButton
              class="price-cta"
              :goal="`tg_price_${plan.id}`"
              :href="getTelegramUrl(plan.tgMessage)"
              target="_blank"
            >
              {{ plan.cta }}
            </StringWaveButton>
          </footer>
        </article>
      </div>

      <!-- Индивидуальные занятия: VIP Backstage Pass -->
      <article id="individual" class="vip-pass">
        <span class="pass-top-stripe pass-top-stripe--purple" aria-hidden="true"></span>

        <div class="vip-layout">
          <div class="vip-main">
            <header class="vip-header">
              <div class="pass-meta">
                <span class="pass-code pass-code--purple">VIP // 1-ON-1</span>
                <span class="pass-badge pass-badge--purple">Персональный формат</span>
              </div>
              <h3 class="vip-title">Индивидуальные занятия K-pop и cover dance</h3>
              <p class="vip-desc">
                Персональные тренировки с преподавателем в Краснодаре: полностью под твой темп, уровень и цель — от
                уверенного старта с нуля до разбора любимой хореографии или подготовки к съёмке.
              </p>
            </header>

            <ul class="vip-features">
              <li v-for="feature in individualPlan.features" :key="feature" class="pass-feature">
                <span class="feature-check feature-check--purple" aria-hidden="true">✦</span>
                <span>{{ feature }}</span>
              </li>
            </ul>
          </div>

          <!-- Отрывной корешок VIP-пропуска -->
          <footer class="vip-stub">
            <div class="vip-pricing">
              <p class="vip-price-label">Стоимость</p>
              <p class="vip-price-value">По договорённости</p>
              <p class="pass-period">Зависит от выбранного зала и графика</p>
            </div>

            <div class="vip-stub-bottom">
              <StringWaveButton
                class="price-cta"
                goal="tg_price_individual"
                :href="getTelegramUrl(individualPlan.tgMessage)"
                target="_blank"
              >
                Обсудить индивидуальные
              </StringWaveButton>
            </div>
          </footer>
        </div>
      </article>

      <p class="pricing-note">
        * Итоговая стоимость абонемента и расписание групп зависят от зала и выбранных дней тренировок, а цена
        индивидуальных занятий обсуждается по договорённости. Напиши нам в Telegram — подскажем свободные окна и
        подберём формат!
      </p>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue';

const activePlanId = ref('pack8');

const plans = [
  {
    id: 'trial',
    code: 'PASS // 01',
    accent: 'green',
    shortTitle: 'Пробное',
    badge: 'Для знакомства',
    title: 'Пробное занятие',
    price: '400',
    subtitle: 'Разовая тренировка • 60 минут',
    featured: false,
    features: [
      'Знакомство с преподавателем и форматом студии',
      'Разминка, изучение первой K-pop связки с нуля',
      'Комфортная мини-группа без стресса и спешки',
      'Поможем подобрать группу под твой график'
    ],
    cta: 'Записаться на пробное',
    tgMessage: 'Здравствуйте! Хочу записаться на пробное занятие по K-pop танцам.'
  },
  {
    id: 'pack8',
    code: 'PASS // 02',
    accent: 'red',
    shortTitle: '8 занятий ★',
    badge: 'Популярный выбор',
    title: 'Абонемент на 8 занятий',
    price: '3 000',
    subtitle: 'Оптимально на месяц (2 раза в неделю)',
    featured: true,
    features: [
      'Выгодная цена за урок в абонементе',
      'Полноценный разбор и отработка K-pop хореографий',
      'Съемка выученных связок на видео для практики дома',
      'Растяжка на шпагат, гибкость спины и подкачка в конце урока'
    ],
    cta: 'Выбрать 8 занятий',
    tgMessage: 'Здравствуйте! Хочу узнать расписание и записаться на абонемент 8 занятий.'
  },
  {
    id: 'pack4',
    code: 'PASS // 03',
    accent: 'purple',
    shortTitle: '4 занятия',
    badge: 'Лёгкий старт',
    title: 'Абонемент на 4 занятия',
    price: '1 600',
    subtitle: 'Удобный график (1 раз в неделю)',
    featured: false,
    features: [
      'Отличный вариант при плотной учебе или работе',
      'Камерная группа 5–8 человек и внимание тренера',
      'Видео-разбор изученного фрагмента после тренировки',
      'Бережная растяжка и укрепление мышц кора'
    ],
    cta: 'Выбрать 4 занятия',
    tgMessage: 'Здравствуйте! Хочу узнать расписание и записаться на абонемент 4 занятия.'
  }
];

const individualPlan = {
  features: [
    'Любая K-pop или cover dance хореография на твой выбор',
    '100% внимания преподавателя к технике, пластике и деталям',
    'Гибкий график тренировок без привязки к расписанию группы',
    'Подходит для старта с нуля, съёмки кавера или выступления'
  ],
  tgMessage: 'Здравствуйте! Интересуют индивидуальные занятия по K-pop / cover dance. Подскажите, пожалуйста, условия и свободное время.'
};

function getTelegramUrl(message) {
  return `https://t.me/jsmjm?text=${encodeURIComponent(message)}`;
}
</script>

<style scoped>
.pricing-section {
  z-index: 2;
  padding-top: clamp(48px, 6vh, 72px);
  padding-bottom: clamp(48px, 6vh, 72px);
}

.pricing-section :deep(.section-title) {
  margin-bottom: 20px;
}

.pricing-lead {
  font-family: 'Manrope', sans-serif;
  font-size: clamp(0.92rem, 1.45vw, 1.04rem);
  line-height: 1.55;
  color: rgba(255, 255, 255, 0.82);
  max-width: 780px;
  margin-block-end: 26px;
}

/* --- Мобильный переключатель тарифов --- */
.mobile-plan-tabs {
  display: none;
}

/* --- Сетка билетов-пропусков (десктоп: 3 колонки с единой геометрией) --- */
.pricing-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
  align-items: stretch;
}

.pass-card {
  position: relative;
  display: flex;
  flex-direction: column;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: #08080a;
  transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.25s ease;
}

@media (hover: hover) {
  .pass-card:hover {
    transform: translateY(-4px);
    border-color: rgba(255, 255, 255, 0.32);
  }
}

.pass-card--featured {
  border-color: rgba(255, 16, 83, 0.52);
  background: linear-gradient(180deg, rgba(28, 8, 16, 0.96) 0%, #08080a 42%);
}

@media (hover: hover) {
  .pass-card--featured:hover {
    border-color: var(--neon-red);
  }
}

.pass-top-stripe {
  display: block;
  inline-size: 100%;
  block-size: 2px;
  background: rgba(255, 255, 255, 0.18);
}

.pass-card--red .pass-top-stripe {
  background: var(--neon-red);
}

.pass-card--green .pass-top-stripe {
  background: var(--neon-green);
}

.pass-card--purple .pass-top-stripe,
.pass-top-stripe--purple {
  background: var(--neon-purple);
}

.pass-header {
  padding: 20px 22px 18px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.pass-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}

.pass-code {
  font-family: 'Tektur', sans-serif;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 1.4px;
  color: rgba(255, 255, 255, 0.45);
}

.pass-card--red .pass-code {
  color: var(--neon-red);
}

.pass-card--green .pass-code {
  color: var(--neon-green);
}

.pass-card--purple .pass-code,
.pass-code--purple {
  color: var(--neon-purple);
}

.pass-badge {
  font-family: 'Tektur', sans-serif;
  font-size: 0.7rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
  padding: 3px 9px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  color: rgba(255, 255, 255, 0.86);
  background: rgba(255, 255, 255, 0.04);
}

.pass-card--featured .pass-badge {
  border-color: rgba(255, 16, 83, 0.6);
  background: rgba(255, 16, 83, 0.16);
  color: #fff;
}

.pass-badge--purple {
  border-color: rgba(176, 38, 255, 0.55);
  background: rgba(176, 38, 255, 0.16);
  color: #fff;
}

.pass-title {
  font-family: 'Unbounded', sans-serif;
  font-size: 1.08rem;
  font-weight: 800;
  line-height: 1.3;
  color: #fff;
  margin-block-start: 4px;
}

.pass-amount {
  display: flex;
  align-items: baseline;
  gap: 6px;
  margin-block-start: 2px;
}

.pass-prefix {
  font-family: 'Manrope', sans-serif;
  font-size: 0.94rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.58);
}

.pass-value {
  font-family: 'Unbounded', sans-serif;
  font-size: clamp(1.8rem, 2.8vw, 2.3rem);
  font-weight: 900;
  color: #fff;
  letter-spacing: -1px;
  line-height: 1.1;
}

.pass-card--featured .pass-value {
  text-shadow: -1.5px 0 rgba(255, 16, 83, 0.75), 1.5px 0 rgba(0, 255, 115, 0.45);
}

.pass-currency {
  font-family: 'Unbounded', sans-serif;
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--neon-red);
}

.pass-card--green .pass-currency {
  color: var(--neon-green);
}

.pass-card--purple .pass-currency {
  color: var(--neon-purple);
}

.pass-period {
  font-family: 'Manrope', sans-serif;
  font-size: 0.86rem;
  color: rgba(255, 255, 255, 0.6);
  line-height: 1.4;
}

/* --- Перфорация билета (линия отрыва + полукруглые вырезы) --- */
.pass-perforation {
  position: relative;
  block-size: 1px;
  border-block-start: 1px dashed rgba(255, 255, 255, 0.16);
  margin-inline: 0;
}

.pass-perforation::before,
.pass-perforation::after {
  content: '';
  position: absolute;
  inset-block-start: 50%;
  inline-size: 14px;
  block-size: 14px;
  border-radius: 50%;
  background: var(--bg-color, #050505);
  border: 1px solid rgba(255, 255, 255, 0.14);
  transform: translateY(-50%);
}

.pass-perforation::before {
  inset-inline-start: -8px;
  clip-path: inset(0 0 0 50%);
}

.pass-perforation::after {
  inset-inline-end: -8px;
  clip-path: inset(0 50% 0 0);
}

.pass-card--featured .pass-perforation {
  border-block-start-color: rgba(255, 16, 83, 0.35);
}

.pass-card--featured .pass-perforation::before,
.pass-card--featured .pass-perforation::after {
  border-color: rgba(255, 16, 83, 0.52);
}

/* --- Список преимуществ --- */
.pass-features {
  list-style: none;
  margin: 0;
  padding: 18px 22px 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  flex: 1;
}

.pass-feature {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  font-family: 'Manrope', sans-serif;
  font-size: 0.9rem;
  line-height: 1.48;
  color: rgba(255, 255, 255, 0.84);
}

.feature-check {
  color: var(--neon-green);
  font-size: 0.78rem;
  line-height: 1.65;
  flex-shrink: 0;
}

.pass-card--red .feature-check {
  color: var(--neon-red);
}

.pass-card--purple .feature-check,
.feature-check--purple {
  color: var(--neon-purple);
}

/* --- Корешок билета: CTA --- */
.pass-footer {
  padding: 0 22px 20px;
  display: flex;
  flex-direction: column;
  margin-block-start: auto;
}

.price-cta {
  inline-size: 100%;
  padding: 13px 18px !important;
  font-size: 0.82rem !important;
  letter-spacing: 1.2px !important;
}

/* --- VIP Backstage Pass (Индивидуальные занятия) --- */
.vip-pass {
  position: relative;
  margin-block-start: 22px;
  border: 1px solid rgba(176, 38, 255, 0.42);
  background: linear-gradient(135deg, rgba(22, 10, 34, 0.96) 0%, #08080a 58%);
  scroll-margin-top: 100px;
  transition: border-color 0.25s ease;
}

@media (hover: hover) {
  .vip-pass:hover {
    border-color: var(--neon-purple);
  }
}

.vip-layout {
  display: grid;
  grid-template-columns: minmax(0, 1.65fr) minmax(270px, 0.95fr);
  align-items: stretch;
}

.vip-main {
  padding: 22px 26px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.vip-header {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.vip-title {
  font-family: 'Unbounded', sans-serif;
  font-size: clamp(1.1rem, 2vw, 1.32rem);
  font-weight: 800;
  line-height: 1.3;
  color: #fff;
  margin-block-start: 2px;
}

.vip-desc {
  font-family: 'Manrope', sans-serif;
  font-size: 0.93rem;
  line-height: 1.55;
  color: rgba(255, 255, 255, 0.78);
  max-width: 64ch;
}

.vip-features {
  list-style: none;
  margin: 0;
  padding-block-start: 14px;
  border-block-start: 1px solid rgba(255, 255, 255, 0.08);
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px 20px;
}

.vip-stub {
  position: relative;
  padding: 22px 24px;
  border-inline-start: 1px dashed rgba(176, 38, 255, 0.35);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 18px;
}

.vip-stub::before,
.vip-stub::after {
  content: '';
  position: absolute;
  inset-inline-start: -8px;
  inline-size: 14px;
  block-size: 14px;
  border-radius: 50%;
  background: var(--bg-color, #050505);
  border: 1px solid rgba(176, 38, 255, 0.42);
}

.vip-stub::before {
  inset-block-start: -8px;
  clip-path: inset(50% 0 0 0);
}

.vip-stub::after {
  inset-block-end: -8px;
  clip-path: inset(0 0 50% 0);
}

.vip-pricing {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.vip-price-label {
  font-family: 'Tektur', sans-serif;
  font-size: 0.72rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1.2px;
  color: rgba(255, 255, 255, 0.55);
}

.vip-price-value {
  font-family: 'Unbounded', sans-serif;
  font-size: clamp(1.2rem, 2vw, 1.5rem);
  font-weight: 800;
  line-height: 1.25;
  color: #fff;
  text-shadow: -1px 0 rgba(176, 38, 255, 0.75), 1px 0 rgba(0, 255, 115, 0.35);
}

.vip-stub-bottom {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.pricing-note {
  margin-block-start: 18px;
  font-family: 'Manrope', sans-serif;
  font-size: 0.84rem;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.52);
  max-width: 760px;
}

/* --- Адаптив: Планшет и Мобильный (Mobile-First Ticket Deck) --- */
@media (max-width: 900px) {
  .pricing-section {
    padding-top: 40px;
    padding-bottom: 40px;
  }

  .pricing-section :deep(.section-title) {
    margin-bottom: 14px;
  }

  .pricing-lead {
    margin-block-end: 18px;
    font-size: 0.9rem;
    line-height: 1.5;
  }

  /* Включаем компактный таб-переключатель */
  .mobile-plan-tabs {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    border: 1px solid rgba(255, 255, 255, 0.14);
    border-block-end: none;
    background: #08080a;
  }

  .plan-tab {
    position: relative;
    min-block-size: 56px;
    padding: 10px 6px;
    background: transparent;
    border: none;
    border-inline-end: 1px solid rgba(255, 255, 255, 0.1);
    color: rgba(255, 255, 255, 0.55);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 3px;
    cursor: pointer;
    transition: background-color 0.2s ease, color 0.2s ease;
  }

  .plan-tab:last-child {
    border-inline-end: none;
  }

  .plan-tab:focus-visible {
    outline: 2px solid var(--neon-purple);
    outline-offset: -2px;
  }

  .plan-tab-bar {
    position: absolute;
    inset-block-start: 0;
    inset-inline: 0;
    block-size: 2px;
    transform: scaleX(0);
    transform-origin: center;
  }

  @media (prefers-reduced-motion: no-preference) {
    .plan-tab-bar {
      transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
    }
  }

  .plan-tab--red .plan-tab-bar {
    background: var(--neon-red);
  }

  .plan-tab--green .plan-tab-bar {
    background: var(--neon-green);
  }

  .plan-tab--purple .plan-tab-bar {
    background: var(--neon-purple);
  }

  .plan-tab.is-active {
    background: rgba(255, 255, 255, 0.05);
    color: #fff;
  }

  .plan-tab.is-active .plan-tab-bar {
    transform: scaleX(1);
  }

  .plan-tab-name {
    font-family: 'Unbounded', sans-serif;
    font-size: 0.72rem;
    font-weight: 700;
    line-height: 1.2;
  }

  .plan-tab-price {
    font-family: 'Tektur', sans-serif;
    font-size: 0.72rem;
    font-weight: 600;
    letter-spacing: 0.5px;
    color: rgba(255, 255, 255, 0.48);
  }

  .plan-tab--red.is-active .plan-tab-price {
    color: var(--neon-red);
  }

  .plan-tab--green.is-active .plan-tab-price {
    color: var(--neon-green);
  }

  .plan-tab--purple.is-active .plan-tab-price {
    color: var(--neon-purple);
  }

  /* Показываем только выбранный билет */
  .pricing-grid {
    grid-template-columns: 1fr;
    gap: 0;
  }

  .pass-card {
    display: none;
  }

  .pass-card.is-mobile-active {
    display: flex;
  }

  @media (prefers-reduced-motion: no-preference) {
    .pass-card.is-mobile-active {
      animation: pass-switch 0.24s cubic-bezier(0.22, 1, 0.36, 1);
    }
  }

  @keyframes pass-switch {
    0% {
      opacity: 0;
      transform: translateY(6px);
    }
    100% {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .pass-header {
    padding: 16px 16px 14px;
  }

  .pass-features {
    padding: 14px 16px 16px;
    gap: 9px;
  }

  .pass-footer {
    padding: 0 16px 16px;
  }

  /* VIP-пропуск на мобилке */
  .vip-pass {
    margin-block-start: 18px;
  }

  .vip-layout {
    grid-template-columns: 1fr;
  }

  .vip-main {
    padding: 16px;
    gap: 12px;
  }

  .vip-features {
    grid-template-columns: 1fr;
    gap: 8px;
    padding-block-start: 12px;
  }

  .vip-stub {
    padding: 16px;
    border-inline-start: none;
    border-block-start: 1px dashed rgba(176, 38, 255, 0.35);
    gap: 14px;
  }

  .vip-stub::before,
  .vip-stub::after {
    inset-block-start: -8px;
    inset-block-end: auto;
  }

  .vip-stub::before {
    inset-inline-start: -8px;
    clip-path: inset(0 0 0 50%);
  }

  .vip-stub::after {
    inset-inline-start: auto;
    inset-inline-end: -8px;
    clip-path: inset(0 50% 0 0);
  }
}
</style>
