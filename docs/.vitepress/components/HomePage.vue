<script setup lang="ts">
import { useData } from 'vitepress';
import { computed } from 'vue';

import HomeCta from './home/HomeCta.vue';
import HomeHero from './home/HomeHero.vue';
import HomePackages from './home/HomePackages.vue';
import HomeToolSection from './home/HomeToolSection.vue';
import { homeCopy } from './home-copy';

const { lang } = useData();
const copy = computed(() => (lang.value.startsWith('zh') ? homeCopy.zh : homeCopy.en));
</script>

<template>
  <div class="page-home">
    <HomeHero :copy="copy.intro" />
    <HomeToolSection v-for="tool in copy.tools" :key="tool.key" :tool="tool" />
    <HomePackages :copy="copy.packages" />
    <HomeCta :copy="copy.cta" />
  </div>
</template>

<style scoped>
.page-home {
  position: relative;
  max-width: calc(1152 * var(--uilo-unit));
  margin: 0 auto;
  padding: 0 var(--uilo-space-4) var(--uilo-space-16);
}

@media (min-width: 768px) {
  .page-home {
    padding: 0 var(--uilo-space-6) var(--uilo-space-16);
  }
}
</style>
