<script setup lang="ts">
import type { Guide } from '@utpost/shared'
import { formatDifficulty } from '../lib/format'
import { heroSrc, heroSrcset } from '../lib/images'

defineProps<{ guide: Guide }>()
</script>

<template>
  <article class="card">
    <img
      v-if="guide.hero_image"
      :src="heroSrc(guide.hero_image)"
      :srcset="heroSrcset(guide.hero_image)"
      sizes="(max-width: 600px) 100vw, 300px"
      width="400"
      height="267"
      alt=""
    />
    <h3>
      <RouterLink :to="`/guider/${guide.slug}`">{{ guide.title }}</RouterLink>
    </h3>
    <p class="muted">
      {{ guide.region }} · {{ formatDifficulty(guide.difficulty) }} · {{ guide.length_km }} km
    </p>
  </article>
</template>

<style scoped>
.card {
  border: 1px solid #ddd;
  padding: 12px;
  border-radius: 4px;
}
.card img {
  width: 100%;
  height: auto;
  border-radius: 4px;
}
.muted {
  color: #777;
  font-size: 14px;
}
</style>
