<template>
  <div class="swiper">
    <div class="swiper-wrapper">
      <div class="swiper-slide">Slide 1 (Swiper 직접 사용)</div>
      <div class="swiper-slide">Slide 2 (Swiper 직접 사용)</div>
      <div class="swiper-slide">Slide 3 (Swiper 직접 사용)</div>
    </div>
    <div class="swiper-pagination"></div>
    <div class="swiper-button-next"></div>
    <div class="swiper-button-prev"></div>
  </div>
</template>

<script setup lang="ts">
import { Swiper } from "swiper";
import { Navigation, Pagination } from "swiper/modules";

onMounted(() => {
  new Swiper(".swiper", {
    modules: [Navigation, Pagination],
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    pagination: {
      el: ".swiper-pagination",
    },
  });
});
</script>

<style scoped>
.swiper {
  width: 100%;
  height: 400px;
}
.swiper-slide {
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  font-size: 24px;
}
</style>
