<template>
  <section id="format" class="section format-section">
    <SectionHeading>Как проходят занятия</SectionHeading>

    <div class="container">
      <p class="format-lead">
        Тренировки проходят в <strong>камерных мини-группах (5–8 человек)</strong> для подростков и молодежи
        <strong>от 12–14 до 25 лет</strong>, а также доступны <strong>индивидуальные занятия по K-pop и cover dance</strong>
        1-на-1 с преподавателем. Никакой толпы и стеснения — преподаватель видит каждого ученика и помогает разобраться в
        движениях с нуля.
      </p>

      <!-- Техническая строка спецификаций (архитектурный минимализм вместо пилюль) -->
      <dl class="spec-grid" aria-label="Ключевые особенности занятий">
        <div v-for="spec in specs" :key="spec.label" class="spec-cell">
          <dt class="spec-label">
            <span class="spec-dot" :class="`spec-dot--${spec.accent}`" aria-hidden="true"></span>
            {{ spec.label }}
          </dt>
          <dd class="spec-value">{{ spec.value }}</dd>
        </div>
      </dl>

      <!-- Интерактивный 60-минутный таймлайн + трек-лист занятия -->
      <div class="timeline-deck">
        <div class="timeline-bar-wrap">
          <div class="timeline-meta">
            <span class="timeline-code">
              <span class="rec-dot" aria-hidden="true"></span>
              {{ activeStep.range }}
            </span>
            <span class="timeline-total">60 МИН / 4 ЭТАПА</span>
          </div>

          <div class="timeline-track" role="tablist" aria-label="Этапы занятия по времени">
            <button
              v-for="(step, idx) in steps"
              :key="step.num"
              type="button"
              role="tab"
              :aria-selected="activeIndex === idx"
              :aria-label="`Этап ${step.num}: ${step.title} (${step.time})`"
              class="timeline-segment"
              :class="[
                `timeline-segment--${step.accent}`,
                { 'is-active': activeIndex === idx }
              ]"
              :style="{ flexGrow: step.weight }"
              @click="selectStep(idx)"
            >
              <span class="segment-fill" aria-hidden="true"></span>
              <span class="segment-num">{{ step.num }}</span>
            </button>
          </div>
        </div>

        <ol class="tracklist" aria-label="Структура тренировки">
          <li
            v-for="(step, idx) in steps"
            :key="step.num"
            class="track-row"
            :class="[
              `track-row--${step.accent}`,
              { 'is-active': activeIndex === idx }
            ]"
          >
            <span class="track-accent-bar" aria-hidden="true"></span>

            <h3 class="track-heading">
              <button
                type="button"
                class="track-trigger"
                :aria-expanded="activeIndex === idx"
                :aria-controls="`format-step-panel-${step.num}`"
                @click="selectStep(idx)"
              >
                <span class="track-num">{{ step.num }}</span>

                <span class="track-title-group">
                  <span class="track-title">{{ step.title }}</span>
                  <span class="track-time-mobile">{{ step.time }}</span>
                </span>

                <span class="track-right">
                  <span class="track-time-desktop">{{ step.time }}</span>

                  <span v-if="activeIndex === idx" class="mini-eq" aria-hidden="true">
                    <span class="eq-bar eq-bar--1"></span>
                    <span class="eq-bar eq-bar--2"></span>
                    <span class="eq-bar eq-bar--3"></span>
                  </span>

                  <span class="track-toggle" aria-hidden="true">
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6">
                      <path d="M4 6l4 4 4-4" stroke-linecap="square" />
                    </svg>
                  </span>
                </span>
              </button>
            </h3>

            <div
              :id="`format-step-panel-${step.num}`"
              class="track-panel"
              :class="{ 'is-open': activeIndex === idx }"
            >
              <div class="track-panel-inner">
                <p class="track-desc">{{ step.desc }}</p>
              </div>
            </div>
          </li>
        </ol>
      </div>
    </div>

    <!-- Кинетический лайнап K-pop групп (edge-to-edge двойной marquee) -->
    <div class="lineup-section">
      <div class="container lineup-header">
        <div class="lineup-copy">
          <h3 class="lineup-title">Хореографии каких K-pop групп мы разбираем</h3>
          <p class="lineup-subtitle">
            Яркие женские и мощные мужские связки — от главных хитов сцены до свежих камбэков
          </p>
        </div>

        <button
          type="button"
          class="marquee-control"
          :aria-label="isPaused ? 'Возобновить движение списка групп' : 'Поставить список групп на паузу'"
          @click="isPaused = !isPaused"
        >
          <span class="control-icon" aria-hidden="true">{{ isPaused ? '▶' : '❚❚' }}</span>
          <span class="control-text">{{ isPaused ? 'Старт' : 'Пауза' }}</span>
        </button>
      </div>

      <div
        class="marquee-stage"
        :class="{ 'is-paused': isPaused }"
        aria-label="Список K-pop групп, хореографии которых мы разбираем"
      >
        <!-- Лента 1: влево -->
        <div class="marquee-row">
          <ul class="marquee-track marquee-track--left">
            <li
              v-for="(group, idx) in rowOneGroups"
              :key="`r1-a-${group}`"
              class="marquee-item"
              :class="{ 'marquee-item--outline': idx % 2 === 1 }"
            >
              <span class="marquee-name">{{ group }}</span>
              <span class="marquee-sep" :class="`marquee-sep--${sepAccent(idx)}`" aria-hidden="true">✦</span>
            </li>
            <li
              v-for="(group, idx) in rowOneGroups"
              :key="`r1-b-${group}`"
              class="marquee-item marquee-clone"
              :class="{ 'marquee-item--outline': idx % 2 === 1 }"
              aria-hidden="true"
            >
              <span class="marquee-name">{{ group }}</span>
              <span class="marquee-sep" :class="`marquee-sep--${sepAccent(idx)}`" aria-hidden="true">✦</span>
            </li>
          </ul>
        </div>

        <!-- Лента 2: вправо -->
        <div class="marquee-row">
          <ul class="marquee-track marquee-track--right">
            <li
              v-for="(group, idx) in rowTwoGroups"
              :key="`r2-a-${group}`"
              class="marquee-item"
              :class="{ 'marquee-item--outline': idx % 2 === 0 }"
            >
              <span class="marquee-name">{{ group }}</span>
              <span class="marquee-sep" :class="`marquee-sep--${sepAccent(idx + 1)}`" aria-hidden="true">✦</span>
            </li>
            <li
              v-for="(group, idx) in rowTwoGroups"
              :key="`r2-b-${group}`"
              class="marquee-item marquee-clone"
              :class="{ 'marquee-item--outline': idx % 2 === 0 }"
              aria-hidden="true"
            >
              <span class="marquee-name">{{ group }}</span>
              <span class="marquee-sep" :class="`marquee-sep--${sepAccent(idx + 1)}`" aria-hidden="true">✦</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue';

const specs = [
  { label: 'Длительность', value: '60 минут', accent: 'red' },
  { label: 'Мини-группа', value: '5–8 человек', accent: 'purple' },
  { label: 'Индивидуальные', value: '1-на-1 с тренером', accent: 'purple' },
  { label: 'Возраст', value: '12–25 лет', accent: 'green' },
  { label: 'Подготовка', value: 'С нуля', accent: 'red' }
];

const steps = [
  {
    num: '01',
    time: '15 мин',
    range: '00:00 — 15:00',
    weight: 25,
    accent: 'red',
    title: 'Разминка и разогрев',
    desc: 'Готовим суставы, связки и мышцы к активной работе, включаем базовую координацию, изоляцию корпуса и чувство ритма.'
  },
  {
    num: '02',
    time: '35–40 мин',
    range: '15:00 — 50:00',
    weight: 48,
    accent: 'purple',
    title: 'Разбор и отработка связки',
    desc: 'Пошагово учим хореографию выбранной K-pop группы в комфортном темпе: сначала под счет, затем соединяем движения под музыку.'
  },
  {
    num: '03',
    time: 'Видео-фиксация',
    range: '50:00 — 54:00',
    weight: 12,
    accent: 'green',
    title: 'Снимаем выученный фрагмент',
    desc: 'Записываем выученную связку на видео, чтобы ты видела свой прогресс и могла с комфортом повторять хореографию дома.'
  },
  {
    num: '04',
    time: '5–10 мин',
    range: '54:00 — 60:00',
    weight: 15,
    accent: 'red',
    title: 'Растяжка и подкачка',
    desc: 'В финале мягко тянем продольный шпагат и спину, качаем пресс и укрепляем мышцы для легких, пластичных и четких линий.'
  }
];

const activeIndex = ref(0);
const activeStep = computed(() => steps[activeIndex.value] || steps[0]);

function selectStep(idx) {
  activeIndex.value = idx;
}

const isPaused = ref(false);

const rowOneGroups = [
  'TWICE',
  'BLACKPINK',
  'aespa',
  'NewJeans',
  'BABYMONSTER',
  'ITZY',
  '(G)I-DLE',
  'ILLIT',
  'XG',
  'KATSEYE',
  'Dreamcatcher',
  'MAMAMOO',
  'Kep1er',
  'VIVIZ'
];

const rowTwoGroups = [
  'SEVENTEEN',
  'TXT',
  'ENHYPEN',
  'NCT',
  'ZEROBASEONE',
  'P1Harmony',
  'THE BOYZ',
  'MONSTA X',
  'GFriend',
  'LOONA',
  'YENA',
  'Hearts2Hearts',
  'XLOV'
];

const accents = ['red', 'purple', 'green'];
function sepAccent(idx) {
  return accents[idx % accents.length];
}
</script>

<style scoped>
.format-section {
  z-index: 2;
  overflow-x: clip;
  padding-top: clamp(48px, 6vh, 72px);
  padding-bottom: clamp(48px, 6vh, 72px);
}

.format-section :deep(.section-title) {
  margin-bottom: 20px;
}

.format-lead {
  font-family: 'Manrope', sans-serif;
  font-size: clamp(0.92rem, 1.45vw, 1.04rem);
  line-height: 1.55;
  color: rgba(255, 255, 255, 0.84);
  max-width: 820px;
  margin-block-end: 18px;
}

.format-lead strong {
  color: #fff;
  font-weight: 700;
}

/* --- Техническая спецификация (hairline-сетка без скруглений и blur) --- */
.spec-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(8, 8, 10, 0.92);
  margin-block-end: 20px;
}

.spec-cell {
  padding: 10px 14px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  border-inline-end: 1px solid rgba(255, 255, 255, 0.1);
}

.spec-cell:last-child {
  border-inline-end: none;
}

.spec-label {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-family: 'Tektur', sans-serif;
  font-size: 0.7rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: rgba(255, 255, 255, 0.52);
}

.spec-dot {
  inline-size: 6px;
  block-size: 6px;
  flex-shrink: 0;
}

.spec-dot--red {
  background: var(--neon-red);
}

.spec-dot--purple {
  background: var(--neon-purple);
}

.spec-dot--green {
  background: var(--neon-green);
}

.spec-value {
  font-family: 'Unbounded', sans-serif;
  font-size: 0.88rem;
  font-weight: 700;
  color: #fff;
  line-height: 1.25;
}

/* --- Интерактивный 60-минутный таймлайн-дек --- */
.timeline-deck {
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(8, 8, 10, 0.94);
  margin-block-end: 28px;
}

.timeline-bar-wrap {
  padding: 12px 18px 14px;
  border-block-end: 1px solid rgba(255, 255, 255, 0.1);
}

.timeline-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-block-end: 8px;
  font-family: 'Tektur', sans-serif;
  font-size: 0.74rem;
  font-weight: 600;
  letter-spacing: 1.4px;
  text-transform: uppercase;
}

.timeline-code {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: #fff;
}

.rec-dot {
  inline-size: 7px;
  block-size: 7px;
  border-radius: 50%;
  background: var(--neon-red);
}

@media (prefers-reduced-motion: no-preference) {
  .rec-dot {
    animation: rec-pulse 2.2s ease-in-out infinite;
  }
}

@keyframes rec-pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.35;
  }
}

.timeline-total {
  color: rgba(255, 255, 255, 0.48);
}

.timeline-track {
  display: flex;
  gap: 6px;
  inline-size: 100%;
}

.timeline-segment {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  min-inline-size: 46px;
  block-size: 28px;
  padding: 0 10px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(255, 255, 255, 0.03);
  color: rgba(255, 255, 255, 0.55);
  font-family: 'Tektur', sans-serif;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.8px;
  cursor: pointer;
  overflow: hidden;
  transition: border-color 0.25s ease, color 0.25s ease;
}

.timeline-segment:focus-visible {
  outline: 2px solid var(--neon-purple);
  outline-offset: 2px;
}

.segment-fill {
  position: absolute;
  inset: 0;
  transform: scaleX(0);
  transform-origin: left center;
  opacity: 0.22;
  pointer-events: none;
}

@media (prefers-reduced-motion: no-preference) {
  .segment-fill {
    transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.25s ease;
  }
}

.timeline-segment--red .segment-fill {
  background: var(--neon-red);
}

.timeline-segment--purple .segment-fill {
  background: var(--neon-purple);
}

.timeline-segment--green .segment-fill {
  background: var(--neon-green);
}

.timeline-segment.is-active {
  color: #fff;
}

.timeline-segment--red.is-active {
  border-color: var(--neon-red);
}

.timeline-segment--purple.is-active {
  border-color: var(--neon-purple);
}

.timeline-segment--green.is-active {
  border-color: var(--neon-green);
}

.timeline-segment.is-active .segment-fill {
  transform: scaleX(1);
  opacity: 0.28;
}

.segment-num {
  position: relative;
  z-index: 1;
}

/* --- Трек-лист этапов --- */
.tracklist {
  list-style: none;
  margin: 0;
  padding: 0;
}

.track-row {
  position: relative;
  border-block-end: 1px solid rgba(255, 255, 255, 0.1);
  transition: background-color 0.25s ease;
}

.track-row:last-child {
  border-block-end: none;
}

.track-row.is-active {
  background: rgba(255, 255, 255, 0.03);
}

.track-accent-bar {
  position: absolute;
  inset-block: 0;
  inset-inline-start: 0;
  inline-size: 3px;
  transform: scaleY(0);
  transform-origin: top center;
  pointer-events: none;
}

@media (prefers-reduced-motion: no-preference) {
  .track-accent-bar {
    transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
  }
}

.track-row--red .track-accent-bar {
  background: var(--neon-red);
}

.track-row--purple .track-accent-bar {
  background: var(--neon-purple);
}

.track-row--green .track-accent-bar {
  background: var(--neon-green);
}

.track-row.is-active .track-accent-bar {
  transform: scaleY(1);
}

.track-heading {
  margin: 0;
  font-size: inherit;
  font-weight: inherit;
}

.track-trigger {
  inline-size: 100%;
  min-block-size: 52px;
  padding: 12px 18px;
  background: transparent;
  border: none;
  color: inherit;
  display: flex;
  align-items: center;
  gap: 18px;
  text-align: left;
  cursor: pointer;
}

.track-trigger:focus-visible {
  outline: 2px solid var(--neon-purple);
  outline-offset: -2px;
}

.track-num {
  font-family: 'Unbounded', sans-serif;
  font-size: 1.25rem;
  font-weight: 900;
  color: rgba(255, 255, 255, 0.32);
  flex-shrink: 0;
  min-inline-size: 2.2ch;
  transition: color 0.25s ease, text-shadow 0.25s ease;
}

.track-row:hover .track-num,
.track-row.is-active .track-num {
  color: #fff;
  text-shadow: -1.5px 0 var(--neon-red), 1.5px 0 var(--neon-green);
}

.track-title-group {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-inline-size: 0;
  flex: 1;
}

.track-title {
  font-family: 'Unbounded', sans-serif;
  font-size: clamp(0.95rem, 1.7vw, 1.15rem);
  font-weight: 700;
  line-height: 1.3;
  color: rgba(255, 255, 255, 0.78);
  transition: color 0.25s ease;
}

.track-row:hover .track-title,
.track-row.is-active .track-title {
  color: #fff;
}

.track-time-mobile {
  display: none;
  font-family: 'Tektur', sans-serif;
  font-size: 0.74rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: rgba(255, 255, 255, 0.5);
}

.track-row--red.is-active .track-time-mobile {
  color: var(--neon-red);
}

.track-row--purple.is-active .track-time-mobile {
  color: var(--neon-purple);
}

.track-row--green.is-active .track-time-mobile {
  color: var(--neon-green);
}

.track-right {
  display: inline-flex;
  align-items: center;
  gap: 14px;
  flex-shrink: 0;
}

.track-time-desktop {
  font-family: 'Tektur', sans-serif;
  font-size: 0.78rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: rgba(255, 255, 255, 0.62);
  padding: 4px 10px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  transition: color 0.25s ease, border-color 0.25s ease;
}

.track-row--red.is-active .track-time-desktop {
  color: var(--neon-red);
  border-color: rgba(255, 16, 83, 0.5);
}

.track-row--purple.is-active .track-time-desktop {
  color: var(--neon-purple);
  border-color: rgba(176, 38, 255, 0.5);
}

.track-row--green.is-active .track-time-desktop {
  color: var(--neon-green);
  border-color: rgba(0, 255, 115, 0.45);
}

/* Мини-эквалайзер (чистый compositor scaleY) */
.mini-eq {
  display: inline-flex;
  align-items: flex-end;
  gap: 2px;
  block-size: 14px;
}

.eq-bar {
  inline-size: 2px;
  block-size: 100%;
  transform-origin: bottom center;
  transform: scaleY(0.5);
}

.eq-bar--1 {
  background: var(--neon-red);
  transform: scaleY(0.85);
}

.eq-bar--2 {
  background: var(--neon-purple);
  transform: scaleY(0.55);
}

.eq-bar--3 {
  background: var(--neon-green);
  transform: scaleY(0.7);
}

@media (prefers-reduced-motion: no-preference) {
  .eq-bar--1 {
    animation: eq-bounce 0.75s ease-in-out infinite alternate;
  }
  .eq-bar--2 {
    animation: eq-bounce 0.55s ease-in-out 0.15s infinite alternate;
  }
  .eq-bar--3 {
    animation: eq-bounce 0.68s ease-in-out 0.3s infinite alternate;
  }
}

@keyframes eq-bounce {
  0% {
    transform: scaleY(0.22);
  }
  100% {
    transform: scaleY(1);
  }
}

.track-toggle {
  inline-size: 20px;
  block-size: 20px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: rgba(255, 255, 255, 0.45);
}

@media (prefers-reduced-motion: no-preference) {
  .track-toggle {
    transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), color 0.25s ease;
  }
}

.track-row.is-active .track-toggle {
  transform: rotate(180deg);
  color: #fff;
}

.track-panel {
  display: grid;
  grid-template-rows: 0fr;
}

@media (prefers-reduced-motion: no-preference) {
  .track-panel {
    transition: grid-template-rows 0.32s cubic-bezier(0.22, 1, 0.36, 1);
  }
}

.track-panel.is-open {
  grid-template-rows: 1fr;
}

.track-panel-inner {
  overflow: hidden;
}

.track-desc {
  padding: 0 18px 14px calc(18px + 2.2ch + 18px);
  font-family: 'Manrope', sans-serif;
  font-size: 0.94rem;
  line-height: 1.55;
  color: rgba(255, 255, 255, 0.78);
  max-width: 72ch;
}

/* --- Кинетический лайнап K-pop групп (двойной marquee) --- */
.lineup-section {
  padding-block-start: 0;
}

.lineup-header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  margin-block-end: 14px;
}

.lineup-title {
  font-family: 'Unbounded', sans-serif;
  font-size: clamp(1rem, 1.9vw, 1.25rem);
  font-weight: 800;
  color: #fff;
  line-height: 1.25;
  margin-block-end: 4px;
}

.lineup-subtitle {
  font-family: 'Manrope', sans-serif;
  font-size: 0.9rem;
  line-height: 1.45;
  color: rgba(255, 255, 255, 0.68);
}

.marquee-control {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: rgba(8, 8, 10, 0.9);
  color: rgba(255, 255, 255, 0.78);
  font-family: 'Tektur', sans-serif;
  font-size: 0.72rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
  cursor: pointer;
  flex-shrink: 0;
  transition: border-color 0.2s ease, color 0.2s ease;
}

.marquee-control:hover,
.marquee-control:focus-visible {
  border-color: var(--neon-purple);
  color: #fff;
  outline: none;
}

.control-icon {
  font-size: 0.68rem;
  line-height: 1;
}

.marquee-stage {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-block: 12px;
  border-block: 1px solid rgba(255, 255, 255, 0.1);
  background: #08080a;
  -webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 7%, #000 93%, transparent 100%);
  mask-image: linear-gradient(90deg, transparent 0%, #000 7%, #000 93%, transparent 100%);
}

.marquee-row {
  overflow: hidden;
  inline-size: 100%;
}

.marquee-track {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  align-items: center;
  inline-size: max-content;
}

@media (prefers-reduced-motion: no-preference) {
  .marquee-track {
    will-change: transform;
  }

  .marquee-track--left {
    animation: marquee-left 36s linear infinite;
  }

  .marquee-track--right {
    animation: marquee-right 40s linear infinite;
  }

  .marquee-stage:hover .marquee-track,
  .marquee-stage.is-paused .marquee-track {
    animation-play-state: paused;
  }
}

@media (prefers-reduced-motion: reduce) {
  .marquee-stage {
    -webkit-mask-image: none;
    mask-image: none;
    padding-inline: var(--container-padding-x);
  }

  .marquee-track {
    inline-size: 100%;
    flex-wrap: wrap;
    gap: 8px 14px;
  }

  .marquee-clone,
  .marquee-control {
    display: none;
  }
}

@keyframes marquee-left {
  0% {
    transform: translate3d(0, 0, 0);
  }
  100% {
    transform: translate3d(-50%, 0, 0);
  }
}

@keyframes marquee-right {
  0% {
    transform: translate3d(-50%, 0, 0);
  }
  100% {
    transform: translate3d(0, 0, 0);
  }
}

.marquee-item {
  display: inline-flex;
  align-items: center;
  gap: 18px;
  padding-inline-end: 18px;
  font-family: 'Unbounded', sans-serif;
  font-size: clamp(1.05rem, 2.2vw, 1.55rem);
  font-weight: 800;
  letter-spacing: 0.5px;
  line-height: 1.2;
  color: rgba(255, 255, 255, 0.9);
  user-select: none;
}

.marquee-item--outline .marquee-name {
  /* paint-order: stroke fill рисует обводку ПОД заливкой фона,
     полностью скрывая внутренние пересечения контуров variable-шрифта Unbounded */
  color: #08080a;
  paint-order: stroke fill;
  -webkit-text-stroke: 2px rgba(255, 255, 255, 0.48);
  transition: color 0.25s ease, -webkit-text-stroke-color 0.25s ease;
}

.marquee-item:hover .marquee-name {
  color: #fff;
  -webkit-text-stroke-color: transparent;
}

.marquee-sep {
  font-size: 0.72rem;
  line-height: 1;
}

.marquee-sep--red {
  color: var(--neon-red);
}

.marquee-sep--purple {
  color: var(--neon-purple);
}

.marquee-sep--green {
  color: var(--neon-green);
}

/* --- Адаптив (Mobile-first полировка) --- */
@media (max-width: 960px) {
  .spec-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .spec-cell {
    border-block-end: 1px solid rgba(255, 255, 255, 0.1);
  }

  .spec-cell:nth-child(3n) {
    border-inline-end: none;
  }

  .spec-cell:nth-child(4),
  .spec-cell:nth-child(5) {
    border-block-end: none;
  }
}

@media (max-width: 640px) {
  .format-section {
    padding-top: 40px;
    padding-bottom: 40px;
  }

  .format-section :deep(.section-title) {
    margin-bottom: 14px;
  }

  .format-lead {
    margin-block-end: 14px;
    font-size: 0.9rem;
    line-height: 1.5;
  }

  .spec-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    margin-block-end: 16px;
  }

  .spec-cell {
    padding: 9px 11px;
    border-inline-end: 1px solid rgba(255, 255, 255, 0.1);
    border-block-end: 1px solid rgba(255, 255, 255, 0.1);
  }

  .spec-cell:nth-child(3n) {
    border-inline-end: 1px solid rgba(255, 255, 255, 0.1);
  }

  .spec-cell:nth-child(2n) {
    border-inline-end: none;
  }

  .spec-cell:last-child {
    grid-column: 1 / -1;
    border-inline-end: none;
    border-block-end: none;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }

  .spec-value {
    font-size: 0.8rem;
  }

  .timeline-deck {
    margin-block-end: 24px;
  }

  .timeline-bar-wrap {
    padding: 11px 12px 12px;
  }

  .timeline-meta {
    font-size: 0.68rem;
    letter-spacing: 1px;
  }

  .timeline-segment {
    min-inline-size: 38px;
    block-size: 32px;
    padding: 0 8px;
  }

  .track-trigger {
    padding: 12px 12px;
    gap: 12px;
    min-block-size: 54px;
  }

  .track-num {
    font-size: 1rem;
  }

  .track-title {
    font-size: 0.88rem;
  }

  .track-time-desktop {
    display: none;
  }

  .track-time-mobile {
    display: inline-block;
  }

  .track-right {
    gap: 10px;
  }

  .track-desc {
    padding: 0 12px 14px 12px;
    font-size: 0.88rem;
    line-height: 1.55;
  }

  .lineup-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
    margin-block-end: 12px;
  }

  .marquee-stage {
    gap: 8px;
    padding-block: 10px;
  }

  .marquee-item {
    font-size: 1.05rem;
    gap: 14px;
    padding-inline-end: 14px;
  }
}
</style>
