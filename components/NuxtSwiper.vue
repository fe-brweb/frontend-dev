<script setup lang="ts">
import { Swiper, SwiperSlide } from "swiper/vue";
import { Navigation, Pagination } from "swiper/modules";
import type { SwiperOptions } from "swiper/types";
import type { Swiper as SwiperType } from "swiper";

const props = defineProps<{
  slides: string[];
  options?: SwiperOptions;
  modelValue?: SwiperType | null;
  activeIndex?: number;
}>();

const emit = defineEmits<{
  "update:modelValue": [value: SwiperType | null];
  slideChange: [swiper: SwiperType];
}>();

// 기본 옵션과 props로 받은 옵션을 병합
const defaultOptions: SwiperOptions = {
  modules: [Navigation, Pagination],
  navigation: true,
  pagination: { clickable: true },
};

const swiperInstance = ref<SwiperType | null>(null);

const swiperOptions = computed(() => ({
  ...defaultOptions,
  ...props.options,
  modules: [Navigation, Pagination, ...(props.options?.modules || [])],
}));

// activeIndex prop이 변경될 때 Swiper 인스턴스 업데이트
watch(
  () => props.activeIndex,
  (newIndex) => {
    if (
      swiperInstance.value !== null &&
      newIndex !== undefined &&
      newIndex !== null
    ) {
      swiperInstance.value.slideTo(newIndex);
    }
  },
  { immediate: true }
);

const onSwiper = (swiper: SwiperType) => {
  swiperInstance.value = swiper;
  emit("update:modelValue", swiper);
};

const onSlideChange = (swiper: SwiperType) => {
  emit("slideChange", swiper);
};
</script>
<template>
  <client-only>
    <Swiper
      v-bind="(swiperOptions as any)"
      @swiper="onSwiper"
      @slideChange="onSlideChange"
      class="swiper-container"
    >
      <SwiperSlide
        v-for="(slide, index) in slides"
        :key="slide"
        :class="{ '------real-index': activeIndex === index }"
        >{{ slide }}</SwiperSlide
      >
    </Swiper>
  </client-only>
</template>

<style scoped>
.swiper-container {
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
  box-sizing: border-box;
}

/* .swiper-slide.swiper-slide-thumb-active {
  border: 5px solid yellow;
} */

.------real-index {
  border: 5px solid yellow;
}
</style>
