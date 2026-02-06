<script setup lang="ts">
import { Autoplay } from "swiper/modules";
import type { SwiperOptions } from "swiper/types";

// 썸네일 Swiper를 위한 thumbsSwiper 상태와 Thumbs 모듈 import가 필요합니다.
// 자동 삽입이 필요한 경우, 아래 코드를 해당 파일 <script setup> 상단에 추가하세요:

const slides = [
  "Slide 1 (Nuxt-Swiper 사용)",
  "Slide 2 (Nuxt-Swiper 사용)",
  "Slide 3 (Nuxt-Swiper 사용)",
  "Slide 4 (Nuxt-Swiper 사용)",
  "Slide 5 (Nuxt-Swiper 사용)",
];
</script>
<template>
  <main>
    <!-- 1. 기본 버전 -->
    <section>
      <h2>기본 버전</h2>
      <NuxtSwiper :slides="slides" />
    </section>
    <!-- 2. loop 버전 -->
    <section>
      <h2>loop 버전</h2>
      <NuxtSwiper
        :slides="slides"
        :options="{
          loop: true,
        }"
      />
    </section>

    <!-- 3. slidePerView 3 버전 -->
    <section>
      <h2>slidePerView 3</h2>
      <NuxtSwiper
        :slides="slides"
        :options="{
          slidesPerView: 3,
          spaceBetween: 16,
        }"
      />
    </section>

    <!-- 4. slidePerView 3 + loop 버전 -->
    <section>
      <h2>slidePerView 3 + loop</h2>
      <NuxtSwiper
        :slides="slides"
        :options="{
          slidesPerView: 3,
          loop: true,
          spaceBetween: 16,
        }"
      />
    </section>

    <!-- 5. autoplay 버전 -->
    <section>
      <h2>autoplay 버전</h2>
      <NuxtSwiper
        :slides="slides"
        :options="{
          modules: [Autoplay],
          autoplay: { delay: 3000, disableOnInteraction: false },
        }"
      />
    </section>
    <!-- 6. autoplay + loop 버전 -->
    <section>
      <h2>autoplay + loop 버전</h2>
      <NuxtSwiper
        :slides="slides"
        :options="{
          modules: [Autoplay],
          autoplay: { delay: 3000, disableOnInteraction: false },
          loop: true,
        }"
      />
    </section>
    <!-- 7. 썸네일 갤러리 형태 버전 -->
    <section>
      <h2>썸네일 갤러리 형태 버전</h2>
      <NuxtGallerySwiper
        :slides="slides"
        :options="{ allowTouchMove: false }"
      />
    </section>
    <!-- 8. 썸네일 갤러리 형태 버전 (썸네일 센터링) -->
    <section>
      <h2>썸네일 갤러리 형태 버전 (썸넴 센터링)</h2>
      <NuxtGallerySwiper :slides="slides" thumbCenteredSlides />
    </section>
  </main>
</template>
<style scoped>
main {
  display: flex;
  flex-direction: column;
  gap: 80px;
}
h2 {
  color: #fff;
}
section {
  padding: 40px;
  background-color: #000;
}
</style>
