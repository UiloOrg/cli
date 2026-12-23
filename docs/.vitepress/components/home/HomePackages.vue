<script setup lang="ts">
import { useLocalePath } from '../use-locale-path';

import type { HomeCopy } from '../home-copy';

defineProps<{
  copy: HomeCopy['packages'];
}>();

const localePath = useLocalePath();
</script>

<template>
  <section class="block-home-packages">
    <header class="block-home-packages__header">
      <div>
        <p class="block-home-packages__eyebrow">{{ copy.eyebrow }}</p>
        <h2>{{ copy.title }}</h2>
        <p class="block-home-packages__body">{{ copy.body }}</p>
      </div>
      <a class="block-home-packages__all" :href="localePath(copy.allLink.link)">
        {{ copy.allLink.label }} →
      </a>
    </header>
    <div class="block-home-packages__grid">
      <a
        v-for="item in copy.items"
        :key="item.name"
        class="block-home-package"
        :href="localePath(item.link.link)"
      >
        <span class="block-home-package__tag">{{ item.tag }}</span>
        <code class="block-home-package__name">{{ item.name }}</code>
        <p class="block-home-package__body">{{ item.body }}</p>
        <span class="block-home-package__link">{{ item.link.label }} →</span>
      </a>
    </div>
  </section>
</template>

<style scoped>
.block-home-packages {
  margin-top: var(--uilo-space-16);
}

.block-home-packages__header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--uilo-space-6);
}

.block-home-packages__eyebrow {
  margin: 0 0 var(--uilo-space-2);
  color: var(--uilo-color-action-primary);
  font-size: var(--uilo-font-size-12);
  font-weight: var(--uilo-font-weight-semibold);
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.block-home-packages__header h2 {
  margin: 0;
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-24);
  font-weight: var(--uilo-font-weight-semibold);
  line-height: var(--uilo-line-height-tight);
}

.block-home-packages__body {
  max-width: 620px;
  margin: var(--uilo-space-2) 0 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-14);
  line-height: var(--uilo-line-height-relaxed);
}

.block-home-packages__all {
  flex: none;
  color: var(--uilo-color-action-primary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
  text-decoration: none;
}

.block-home-packages__all:focus-visible,
.block-home-package:focus-visible {
  outline: var(--uilo-focus-ring-width) solid var(--uilo-color-focus-ring);
  outline-offset: var(--uilo-focus-ring-offset);
}

.block-home-packages__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--uilo-space-3);
  margin-top: var(--uilo-space-6);
}

.block-home-package {
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: var(--uilo-space-4);
  border: 1px solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-xl);
  background: var(--uilo-color-bg-surface);
  text-decoration: none;
  transition:
    border-color var(--uilo-duration-normal) var(--uilo-ease-out),
    box-shadow var(--uilo-duration-normal) var(--uilo-ease-out);
}

.block-home-package__tag {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}

.block-home-package__name {
  margin-top: var(--uilo-space-1);
  color: var(--uilo-color-text-primary);
  font-family: var(--uilo-font-mono);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-semibold);
  overflow-wrap: anywhere;
}

.block-home-package__body {
  flex: 1;
  margin: var(--uilo-space-2) 0 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
  line-height: var(--uilo-line-height-relaxed);
}

.block-home-package__link {
  margin-top: var(--uilo-space-3);
  color: var(--uilo-color-action-primary);
  font-size: var(--uilo-font-size-12);
  font-weight: var(--uilo-font-weight-medium);
}

@media (hover: hover) and (pointer: fine) {
  .block-home-packages__all:hover {
    text-decoration: underline;
  }

  .block-home-package:hover {
    border-color: var(--uilo-color-border-default);
    box-shadow: var(--uilo-shadow-sm);
  }
}

@media (max-width: 767px) {
  .block-home-packages__header {
    align-items: flex-start;
    flex-direction: column;
    gap: var(--uilo-space-3);
  }
}

@media (min-width: 768px) {
  .block-home-packages__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 1024px) {
  .block-home-packages__grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}
</style>
