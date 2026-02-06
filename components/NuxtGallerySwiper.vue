<script setup lang="ts">
import { Autoplay } from "swiper/modules";
import { ref, watch, onMounted, onUnmounted, computed } from "vue";
import { Thumbs } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import type { SwiperOptions } from "swiper/types";

const props = defineProps<{
  slides: string[];
  autoplayDelay?: number;
  thumbSlidesPerView?: number;
  thumbCenteredSlides?: boolean;
  viewportThreshold?: number;
}>();

const thumbsSwiper = ref<SwiperType | null>(null);
const mainSwiper = ref<SwiperType | null>(null);
const mainActiveIndex = ref<number>(0);
const galleryContainer = ref<HTMLElement | null>(null);
const isInViewport = ref<boolean>(false);

// 썸네일 슬라이드 변경 시 메인 슬라이드 동기화
const onThumbSlideChange = (swiper: SwiperType) => {
  if (mainSwiper.value && swiper) {
    // loop 모드에서는 realIndex를 사용해야 실제 인덱스를 얻을 수 있음
    const realIndex = swiper.realIndex;
    // Autoplay를 일시 중지하지 않고 이동
    mainSwiper.value.slideToLoop(realIndex);
  }
};

// 메인 슬라이드 변경 시 썸네일 동기화 (양방향 동기화)
const onMainSlideChange = (swiper: SwiperType) => {
  if (thumbsSwiper.value && swiper) {
    const realIndex = swiper.realIndex;
    mainActiveIndex.value = realIndex;
    thumbsSwiper.value.slideTo(realIndex);
  }
};

// Swiper 인스턴스가 생성되면 초기 autoplay 중지
watch(
  () => mainSwiper.value,
  (swiper) => {
    if (swiper && swiper.autoplay && !isInViewport.value) {
      // 초기에는 autoplay 중지
      swiper.autoplay.stop();
    }
  }
);

// Intersection Observer로 뷰포트 진입 감지
onMounted(() => {
  if (!galleryContainer.value) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        isInViewport.value = entry.isIntersecting;

        if (entry.isIntersecting && mainSwiper.value) {
          // 뷰포트에 들어왔을 때 autoplay 시작
          if (mainSwiper.value.autoplay) {
            mainSwiper.value.autoplay.start();
          }
        } else if (!entry.isIntersecting && mainSwiper.value) {
          // 뷰포트를 벗어났을 때 autoplay 중지 (선택사항)
          if (mainSwiper.value.autoplay) {
            mainSwiper.value.autoplay.stop();
          }
        }
      });
    },
    {
      threshold: props.viewportThreshold ?? 0.3, // 30% 이상 보일 때 진입으로 간주
    }
  );

  observer.observe(galleryContainer.value);

  onUnmounted(() => {
    if (galleryContainer.value) {
      observer.unobserve(galleryContainer.value);
    }
    observer.disconnect();
  });
});

// 메인 Swiper 옵션 (loopedSlides 타입 문제 해결)
const mainSwiperOptions = computed(
  () =>
    ({
      modules: [Thumbs, Autoplay],
      autoplay: {
        delay: props.autoplayDelay ?? 3000,
        disableOnInteraction: false,
        pauseOnMouseEnter: false,
      },
      slidesPerView: 1,
      spaceBetween: 10,
      loop: true,
      loopedSlides: props.slides.length,
      thumbs: {
        swiper: thumbsSwiper.value,
      },
    } as SwiperOptions & { loopedSlides: number })
);
</script>
<template>
  <div ref="galleryContainer">
    <NuxtSwiper
      v-model="mainSwiper"
      :slides="slides"
      :options="mainSwiperOptions"
      @slideChange="onMainSlideChange"
    />
    <div style="margin-top: 16px">
      <NuxtSwiper
        v-model="thumbsSwiper"
        :slides="slides"
        :activeIndex="mainActiveIndex"
        :navigation="false"
        :pagination="false"
        :options="{
          slidesPerView: thumbSlidesPerView ?? 3,
          spaceBetween: 10,
          freeMode: true,
          watchSlidesProgress: true,
          modules: [Thumbs],
          allowTouchMove: thumbCenteredSlides ? true : false,
          centeredSlides: thumbCenteredSlides ? true : false,
          centeredSlidesBounds: thumbCenteredSlides ? false : true,
          initialSlide: thumbCenteredSlides ? 0 : undefined,
        }"
        @slideChange="onThumbSlideChange"
      />
    </div>
  </div>
</template>
