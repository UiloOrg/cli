<script setup lang="ts">
import { useLocalePath } from '../use-locale-path';

import type { HomeToolContext } from '../home-copy';

defineProps<{
  copy: HomeToolContext;
}>();

const localePath = useLocalePath();
</script>

<template>
  <section class="block-home-context">
    <header class="block-home-context__header">
      <div>
        <p class="home-eyebrow">{{ copy.eyebrow }}</p>
        <h3>{{ copy.title }}</h3>
        <p class="block-home-context__body">{{ copy.body }}</p>
      </div>
      <a class="block-home-context__link" :href="localePath(copy.link.link)">
        {{ copy.link.label }} →
      </a>
    </header>
    <div class="block-home-context__grid">
      <article v-for="level in copy.levels" :key="level.index" class="block-home-level">
        <header class="block-home-level__header">
          <span class="block-home-level__index">{{ level.index }}</span>
          <span class="block-home-level__label">{{ level.label }}</span>
        </header>
        <h4>{{ level.title }}</h4>
        <p class="block-home-level__retention">{{ level.retention }}</p>
        <p class="block-home-level__body">{{ level.body }}</p>
        <p class="block-home-level__best">{{ level.bestFor }}</p>
      </article>
    </div>
  </section>
</template>

<style scoped>
.block-home-context {
  margin-top: var(--uilo-space-16);
}

.block-home-context__header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--uilo-space-6);
}

.block-home-context__header h3 {
  margin: var(--uilo-space-2) 0 0;
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-24);
  font-weight: var(--uilo-font-weight-semibold);
  line-height: var(--uilo-line-height-tight);
}

.block-home-context__body {
  max-width: 640px;
  margin: var(--uilo-space-2) 0 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-14);
  line-height: var(--uilo-line-height-relaxed);
}

.block-home-context__link {
  flex: none;
  color: var(--uilo-color-action-primary);
  font-size: var(--uilo-font-size-13);
  text-decoration: none;
}

.block-home-context__link:focus-visible {
  outline: var(--uilo-focus-ring-width) solid var(--uilo-color-focus-ring);
  outline-offset: var(--uilo-focus-ring-offset);
}

.block-home-context__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--uilo-space-4);
  margin-top: var(--uilo-space-6);
}

.block-home-level {
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: var(--uilo-space-4);
  border: 1px solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-xl);
  background: var(--uilo-color-bg-surface);
}

.block-home-level__header {
  display: flex;
  align-items: center;
  gap: var(--uilo-space-2);
}

.block-home-level__index {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--uilo-control-height-lg);
  height: var(--uilo-control-height-lg);
  border-radius: var(--uilo-radius-lg);
  background: var(--uilo-color-bg-subtle);
  color: var(--uilo-color-action-primary);
  font-family: var(--uilo-font-mono);
  font-size: var(--uilo-font-size-12);
  font-weight: var(--uilo-font-weight-semibold);
}

.block-home-level__label {
  padding: var(--uilo-space-1) var(--uilo-space-2);
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-bg-subtle);
  color: var(--uilo-color-text-secondary);
  font-family: var(--uilo-font-mono);
  font-size: var(--uilo-font-size-12);
  font-weight: var(--uilo-font-weight-medium);
}

.block-home-level h4 {
  margin: var(--uilo-space-4) 0 0;
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-14);
  font-weight: var(--uilo-font-weight-semibold);
  line-height: var(--uilo-line-height-snug);
}

.block-home-level__retention {
  margin: var(--uilo-space-2) 0 0;
  padding: var(--uilo-space-2) var(--uilo-space-3);
  border-left: 2px solid var(--uilo-color-action-primary);
  border-radius: 0 var(--uilo-radius-sm) var(--uilo-radius-sm) 0;
  background: var(--uilo-color-bg-subtle);
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
  line-height: var(--uilo-line-height-normal);
}

.block-home-level__body {
  margin: var(--uilo-space-3) 0 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  line-height: var(--uilo-line-height-relaxed);
}

.block-home-level__best {
  margin: var(--uilo-space-3) 0 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
  line-height: var(--uilo-line-height-normal);
}

@media (hover: hover) and (pointer: fine) {
  .block-home-context__link:hover {
    text-decoration: underline;
  }
}

@media (max-width: 960px) {
  .block-home-context__header {
    align-items: flex-start;
    flex-direction: column;
    gap: var(--uilo-space-3);
  }

  .block-home-context__grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .block-home-context {
    margin-top: var(--uilo-space-12);
  }
}
</style>
