<script setup>
import { ref, onMounted, onBeforeUnmount, nextTick } from 'vue'

// Динамически получаем список видео с сервера
const { data: fetchedVideos } = await useFetch('/api/videos')

// Размеры:
// Теперь используем только симметричные блоки, чтобы не искажать пропорции вертикальных видео (9:16).
// large: 2x2 ячейки 
// small: 1x1 ячейки
const sizesDistribution = [
  'large', 'large', 'large', 'large', 
  'small', 'small', 'small', 'small', 
  'small', 'small', 'small', 'small'
]

const galleryItems = ref([])
const videoRefs = ref([])
const gallerySectionRef = ref(null)
const scrollWrapperRef = ref(null)
const isDragging = ref(false)

let observer = null
let sectionObserver = null
let rafId = null
let inertiaRafId = null
let resumeTimer = null
let lastFrameTime = 0
let scrollPos = 0
let scrollDir = 1
let isSectionVisible = false
let isHovered = false
let isTouchPaused = false
let prefersReducedMotion = false

// Состояние перетаскивания мышью (слайдер на десктопе)
let dragStartX = 0
let dragStartScrollLeft = 0
let lastDragX = 0
let lastDragTime = 0
let dragVelocity = 0

const SCROLL_SPEED_PX_PER_SEC = 32

function shouldAutoScroll() {
  return (
    !prefersReducedMotion &&
    isSectionVisible &&
    !isHovered &&
    !isTouchPaused &&
    !isDragging.value &&
    inertiaRafId === null &&
    !document.hidden
  )
}

function stopAutoScroll() {
  if (rafId !== null) {
    cancelAnimationFrame(rafId)
    rafId = null
  }
  lastFrameTime = 0
}

function stopInertia() {
  if (inertiaRafId !== null) {
    cancelAnimationFrame(inertiaRafId)
    inertiaRafId = null
  }
}

function stepAutoScroll(now) {
  rafId = null
  const el = scrollWrapperRef.value
  if (!el || !shouldAutoScroll()) return

  if (!lastFrameTime) {
    lastFrameTime = now
    scrollPos = el.scrollLeft
  }

  const dt = Math.min((now - lastFrameTime) / 1000, 0.05)
  lastFrameTime = now

  const maxScroll = el.scrollWidth - el.clientWidth
  if (maxScroll > 1) {
    if (Math.abs(el.scrollLeft - scrollPos) > 2) {
      scrollPos = el.scrollLeft
    }

    scrollPos += scrollDir * SCROLL_SPEED_PX_PER_SEC * dt

    if (scrollPos >= maxScroll) {
      scrollPos = maxScroll
      scrollDir = -1
    } else if (scrollPos <= 0) {
      scrollPos = 0
      scrollDir = 1
    }

    el.scrollLeft = scrollPos
  }

  rafId = requestAnimationFrame(stepAutoScroll)
}

function startAutoScroll() {
  if (rafId === null && shouldAutoScroll()) {
    lastFrameTime = 0
    rafId = requestAnimationFrame(stepAutoScroll)
  }
}

function runInertia() {
  inertiaRafId = null
  const el = scrollWrapperRef.value
  if (!el || isDragging.value) return

  if (Math.abs(dragVelocity) < 0.3) {
    dragVelocity = 0
    scrollPos = el.scrollLeft
    startAutoScroll()
    return
  }

  el.scrollLeft += dragVelocity
  scrollPos = el.scrollLeft
  dragVelocity *= 0.93

  const maxScroll = el.scrollWidth - el.clientWidth
  if (el.scrollLeft <= 0 || el.scrollLeft >= maxScroll) {
    dragVelocity = 0
    startAutoScroll()
    return
  }

  inertiaRafId = requestAnimationFrame(runInertia)
}

function onMouseDown(e) {
  if (e.button !== 0) return
  const el = scrollWrapperRef.value
  if (!el) return

  stopAutoScroll()
  stopInertia()

  isDragging.value = true
  dragStartX = e.clientX
  dragStartScrollLeft = el.scrollLeft
  lastDragX = e.clientX
  lastDragTime = performance.now()
  dragVelocity = 0

  window.addEventListener('mousemove', onWindowMouseMove)
  window.addEventListener('mouseup', onWindowMouseUp)
}

function onWindowMouseMove(e) {
  if (!isDragging.value) return
  const el = scrollWrapperRef.value
  if (!el) return

  const now = performance.now()
  const dx = e.clientX - dragStartX
  el.scrollLeft = dragStartScrollLeft - dx
  scrollPos = el.scrollLeft

  const dt = Math.max(now - lastDragTime, 1)
  const stepDx = lastDragX - e.clientX
  dragVelocity = (stepDx / dt) * 16
  lastDragX = e.clientX
  lastDragTime = now
}

function onWindowMouseUp() {
  if (!isDragging.value) return
  isDragging.value = false

  window.removeEventListener('mousemove', onWindowMouseMove)
  window.removeEventListener('mouseup', onWindowMouseUp)

  if (Math.abs(dragVelocity) > 0.8) {
    inertiaRafId = requestAnimationFrame(runInertia)
  } else {
    if (scrollWrapperRef.value) {
      scrollPos = scrollWrapperRef.value.scrollLeft
    }
    startAutoScroll()
  }
}

function onMouseEnter() {
  isHovered = true
  stopAutoScroll()
}

function onMouseLeave() {
  isHovered = false
  if (!isDragging.value && scrollWrapperRef.value) {
    scrollPos = scrollWrapperRef.value.scrollLeft
  }
  startAutoScroll()
}

function onTouchStart() {
  isTouchPaused = true
  stopInertia()
  if (resumeTimer) {
    clearTimeout(resumeTimer)
    resumeTimer = null
  }
  stopAutoScroll()
}

function onTouchEnd() {
  if (resumeTimer) clearTimeout(resumeTimer)
  resumeTimer = setTimeout(() => {
    isTouchPaused = false
    if (scrollWrapperRef.value) {
      scrollPos = scrollWrapperRef.value.scrollLeft
    }
    startAutoScroll()
    resumeTimer = null
  }, 4000)
}

function onScroll() {
  if ((isHovered || isTouchPaused || isDragging.value) && scrollWrapperRef.value) {
    scrollPos = scrollWrapperRef.value.scrollLeft
  }
}

function onVisibilityChange() {
  if (document.hidden) {
    stopAutoScroll()
    stopInertia()
  } else {
    startAutoScroll()
  }
}

// Функция для перемешивания массива (Алгоритм Фишера-Йетса)
function shuffle(array) {
  let currentIndex = array.length, randomIndex;
  while (currentIndex !== 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;
    [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
  }
  return array;
}

onMounted(() => {
  // Получаем видео из запроса, если пусто — пустой массив
  const videosArray = fetchedVideos.value || []
  
  const shuffledVideos = shuffle([...videosArray]);
  const shuffledSizes = shuffle([...sizesDistribution]);
  prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  
  galleryItems.value = shuffledVideos.map((src, index) => {
    const fileName = src.split('/').pop() || '';
    const baseName = fileName.replace(/\.[^.]+$/, '');
    return {
      src,
      poster: baseName ? `/posters/${baseName}.jpg` : undefined,
      size: shuffledSizes[index % shuffledSizes.length]
    }
  });

  // Запускаем Observer после того, как DOM обновится
  nextTick(() => {
    if (prefersReducedMotion) return;

    observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.play().catch(() => {})
        } else {
          entry.target.pause()
        }
      })
    }, { threshold: 0.15 })

    videoRefs.value.forEach(video => {
      if (video) observer.observe(video)
    })

    if (gallerySectionRef.value) {
      sectionObserver = new IntersectionObserver((entries) => {
        const entry = entries[0]
        isSectionVisible = Boolean(entry && entry.isIntersecting)
        if (isSectionVisible) {
          startAutoScroll()
        } else {
          stopAutoScroll()
        }
      }, { threshold: 0.1 })

      sectionObserver.observe(gallerySectionRef.value)
    }

    document.addEventListener('visibilitychange', onVisibilityChange)
  })
})

onBeforeUnmount(() => {
  stopAutoScroll()
  stopInertia()
  window.removeEventListener('mousemove', onWindowMouseMove)
  window.removeEventListener('mouseup', onWindowMouseUp)
  if (resumeTimer) {
    clearTimeout(resumeTimer)
    resumeTimer = null
  }
  if (observer) {
    observer.disconnect()
    observer = null
  }
  if (sectionObserver) {
    sectionObserver.disconnect()
    sectionObserver = null
  }
  document.removeEventListener('visibilitychange', onVisibilityChange)
})
</script>

<template>
  <section id="gallery" ref="gallerySectionRef" class="section section--gallery">
    <SectionHeading>Галерея</SectionHeading>
    <div class="container gallery-intro-wrap">
      <p class="gallery-intro">
        Фрагменты наших танцевальных связок, репетиций и cover dance постановок. На каждом занятии мы снимаем выученный
        кусочек хореографии на видео, чтобы ты видела свой рост и могла повторять движения дома.
      </p>
    </div>
    
    <!-- ClientOnly предотвращает ошибки гидратации (SSR), так как мы используем Math.random() -->
    <ClientOnly>
      <div
        ref="scrollWrapperRef"
        class="gallery-scroll-wrapper"
        :class="{ 'is-dragging': isDragging }"
        v-if="galleryItems.length > 0"
        @mousedown.prevent="onMouseDown"
        @mouseenter="onMouseEnter"
        @mouseleave="onMouseLeave"
        @touchstart.passive="onTouchStart"
        @touchend.passive="onTouchEnd"
        @touchcancel.passive="onTouchEnd"
        @scroll.passive="onScroll"
      >
        <div class="gallery-grid">
          <div 
            v-for="(item, index) in galleryItems" 
            :key="index"
            class="gallery-item"
            :class="`gallery-item--${item.size}`"
          >
            <video 
              ref="videoRefs"
              :src="item.src"
              :poster="item.poster"
              width="480"
              height="854"
              class="gallery-video"
              loop 
              muted 
              playsinline
              preload="none"
            ></video>
            <div class="gallery-item-overlay"></div>
          </div>
        </div>
      </div>
    </ClientOnly>
  </section>
</template>

<style scoped>
.section--gallery {
  z-index: 2;
  width: 100%;
  max-width: 100%;
  display: flex;
  flex-direction: column;
  background-color: transparent;
  overflow: hidden;
}

.gallery-intro-wrap {
  margin-block-end: 26px;
}

.gallery-intro {
  font-family: 'Manrope', sans-serif;
  font-size: clamp(0.96rem, 1.7vw, 1.12rem);
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.8);
  max-width: 780px;
}

.gallery-scroll-wrapper {
  width: 100%;
  max-width: 100%;
  min-width: 0;
  overflow-x: auto;
  overflow-y: hidden;
  padding-bottom: 30px;
  padding-top: 10px;
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;
  box-sizing: border-box;
  cursor: grab;
  user-select: none;
  -webkit-user-select: none;
  touch-action: pan-x pan-y;
}

.gallery-scroll-wrapper.is-dragging {
  cursor: grabbing;
}

.gallery-scroll-wrapper.is-dragging .gallery-item {
  cursor: grabbing;
}

.gallery-scroll-wrapper::-webkit-scrollbar {
  display: none;
}

.gallery-grid {
  display: grid;
  /* Высота мозаики - 2 ряда (максимальный размер большого формата) */
  grid-template-rows: repeat(2, 350px);
  /* Ширина базовой ячейки */
  grid-auto-columns: 218px;
  gap: 16px;
  width: max-content;
  /* Мозаика заполняется по колонкам (слева направо) */
  grid-auto-flow: column dense;
  padding-left: max(var(--container-padding-x), calc((100vw - var(--container-max-width)) / 2 + var(--container-padding-x)));
  padding-right: max(var(--container-padding-x), calc((100vw - var(--container-max-width)) / 2 + var(--container-padding-x)));
}

.gallery-item {
  position: relative;
  overflow: hidden;
  border-radius: 12px;
  background-color: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1), border-color 0.3s ease;
  cursor: grab;
  /* Для Safari баг-фикс с overflow: hidden и border-radius */
  -webkit-mask-image: -webkit-radial-gradient(white, black);
}

.gallery-item:hover {
  transform: scale(1.02);
  z-index: 2;
  border-color: var(--neon-red, #ff1053);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
}

.gallery-item:hover .gallery-item-overlay {
  opacity: 0;
}

.gallery-video {
  width: 100%;
  height: 100%;
  object-fit: cover; 
  display: block;
}

.gallery-item-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0.6) 100%);
  opacity: 1;
  transition: opacity 0.3s ease;
  pointer-events: none;
}

/* --- РАЗМЕРЫ МОЗАИКИ --- */
.gallery-item--small {
  grid-row: span 1;
  grid-column: span 1;
}

.gallery-item--large {
  grid-row: span 2;
  grid-column: span 2;
}

/* --- АДАПТИВ --- */
@media (max-width: 1200px) {
  .gallery-grid {
    grid-template-rows: repeat(2, 300px);
    grid-auto-columns: 186px;
  }
}

@media (max-width: 1024px) {
  .gallery-grid {
    grid-template-rows: repeat(2, 250px);
    grid-auto-columns: 155px;
  }
}

@media (max-width: 768px) {
  .gallery-grid {
    grid-template-rows: repeat(2, 200px);
    grid-auto-columns: 124px;
  }
}

@media (max-width: 480px) {
  .gallery-grid {
    grid-template-rows: repeat(2, 180px);
    grid-auto-columns: 112px;
  }
}

@media (max-width: 380px) {
  .gallery-grid {
    grid-template-rows: repeat(2, 160px);
    grid-auto-columns: 100px;
  }
}
</style>
