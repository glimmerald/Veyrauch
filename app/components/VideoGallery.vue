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
let observer = null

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
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  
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
  })
})

onBeforeUnmount(() => {
  if (observer) {
    observer.disconnect()
    observer = null
  }
})
</script>

<template>
  <section id="gallery" class="section section--gallery">
    <SectionHeading>Галерея</SectionHeading>
    <div class="container gallery-intro-wrap">
      <p class="gallery-intro">
        Фрагменты наших танцевальных связок, репетиций и cover dance постановок. На каждом занятии мы снимаем выученный
        кусочек хореографии на видео, чтобы ты видела свой рост и могла повторять движения дома.
      </p>
    </div>
    
    <!-- ClientOnly предотвращает ошибки гидратации (SSR), так как мы используем Math.random() -->
    <ClientOnly>
      <div class="gallery-scroll-wrapper" v-if="galleryItems.length > 0">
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
  cursor: pointer;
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
