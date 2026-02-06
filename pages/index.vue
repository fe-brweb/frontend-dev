<template>
  <div style="padding: 2rem; text-align: center">
    <h1>Swiper 테스트</h1>
    <div
      style="
        display: flex;
        gap: 1rem;
        justify-content: center;
        margin-top: 2rem;
      "
    >
      <NuxtLink
        to="/swiper"
        style="
          padding: 1rem 2rem;
          background: #667eea;
          color: white;
          text-decoration: none;
          border-radius: 8px;
        "
      >
        Swiper 직접 사용
      </NuxtLink>
      <NuxtLink
        to="/nuxt-swiper"
        style="
          padding: 1rem 2rem;
          background: #f5576c;
          color: white;
          text-decoration: none;
          border-radius: 8px;
        "
      >
        Nuxt-Swiper 사용
      </NuxtLink>
    </div>
  </div>
</template>
