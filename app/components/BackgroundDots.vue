<template>
  <canvas ref="canvasRef" class="background-dots"></canvas>
</template>

<script setup>
import { ref } from 'vue';
import { useDotGrid } from '../composables/useDotGrid';

const canvasRef = ref(null);

useDotGrid(canvasRef);
</script>

<style scoped>
.background-dots {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
  background-image: radial-gradient(circle, rgba(255, 255, 255, 0.2) 1px, transparent 1px);
  background-size: 20px 20px;
  /* Центрируем сетку от середины экрана (W/2 ± 10px, ±30px, ...),
     чтобы точки всегда были идеально симметричны относительно центрированных рамок на любом разрешении */
  background-position: calc(50% + 10px) 0;
}
</style>
