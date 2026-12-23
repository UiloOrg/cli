<script setup lang="ts">
import { useLocalePath } from '../use-locale-path';

import type { HomeCopy } from '../home-copy';

defineProps<{
  copy: HomeCopy['cta'];
}>();

const localePath = useLocalePath();
</script>

<template>
  <section class="home-cta">
    <div class="home-cta__copy">
      <h2>{{ copy.title }}</h2>
      <p>{{ copy.body }}</p>
    </div>
    <div class="home-cta__actions">
      <a class="home-button home-button--primary" :href="localePath(copy.guide.link)">
        {{ copy.guide.label }}
      </a>
      <a class="home-button" :href="copy.github.link" target="_blank" rel="noreferrer">
        {{ copy.github.label }} ↗
      </a>
    </div>
  </section>
</template>

<style scoped>
.home-cta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--uilo-space-6);
  margin-top: var(--uilo-space-16);
  padding: var(--uilo-space-8);
  border: 1px solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-xl);
  background:
    radial-gradient(
      80% 140% at 100% 0%,
      color-mix(in oklch, var(--uilo-color-action-primary) 10%, transparent),
      transparent 60%
    ),
    var(--uilo-color-bg-surface);
}

.home-cta__copy h2 {
  margin: 0;
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-24);
  font-weight: var(--uilo-font-weight-semibold);
  line-height: var(--uilo-line-height-tight);
}

.home-cta__copy p {
  max-width: 520px;
  margin: var(--uilo-space-2) 0 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-14);
  line-height: var(--uilo-line-height-relaxed);
}

.home-cta__actions {
  display: flex;
  flex: none;
  flex-wrap: wrap;
  gap: var(--uilo-space-3);
}

@media (max-width: 960px) {
  .home-cta {
    align-items: flex-start;
    flex-direction: column;
  }
}

@media (max-width: 640px) {
  .home-cta {
    margin-top: var(--uilo-space-12);
    padding: var(--uilo-space-4);
  }
}
</style>
