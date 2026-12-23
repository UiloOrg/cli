<script setup lang="ts">
import { DocCode } from '@uilo/docs-theme/theme';

import { useLocalePath } from '../use-locale-path';

import type { HomeToolQuickStart } from '../home-copy';

defineProps<{
  copy: HomeToolQuickStart;
}>();

const localePath = useLocalePath();
</script>

<template>
  <section class="block-home-tool-quick">
    <header class="block-home-tool-quick__header">
      <div>
        <p class="home-eyebrow">{{ copy.eyebrow }}</p>
        <h3>{{ copy.title }}</h3>
        <p class="block-home-tool-quick__body">{{ copy.body }}</p>
      </div>
      <a class="block-home-tool-quick__link" :href="localePath(copy.link.link)">
        {{ copy.link.label }} →
      </a>
    </header>
    <ol class="block-home-tool-quick__steps">
      <li v-for="step in copy.steps" :key="step.index" class="block-home-tool-step">
        <span class="block-home-tool-step__index">{{ step.index }}</span>
        <h4>{{ step.title }}</h4>
        <p class="block-home-tool-step__body">{{ step.body }}</p>
        <DocCode class="block-home-tool-step__code" :code="step.code" language="bash" wrap />
      </li>
    </ol>
  </section>
</template>

<style scoped>
.block-home-tool-quick {
  min-width: 0;
  margin-top: var(--uilo-space-12);
  padding: var(--uilo-space-8);
  border: 1px solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-xl);
  background: var(--uilo-color-bg-surface);
}

.block-home-tool-quick__header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--uilo-space-6);
}

.block-home-tool-quick__header h3 {
  margin: var(--uilo-space-2) 0 0;
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-24);
  font-weight: var(--uilo-font-weight-semibold);
  line-height: var(--uilo-line-height-tight);
}

.block-home-tool-quick__body {
  max-width: 520px;
  margin: var(--uilo-space-2) 0 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-14);
  line-height: var(--uilo-line-height-relaxed);
}

.block-home-tool-quick__link {
  flex: none;
  color: var(--uilo-color-action-primary);
  font-size: var(--uilo-font-size-13);
  text-decoration: none;
}

.block-home-tool-quick__steps {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--uilo-space-4);
  margin: var(--uilo-space-6) 0 0;
  padding: 0;
  list-style: none;
}

.block-home-tool-step {
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: var(--uilo-space-4);
  border: 1px solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-lg);
  background: var(--uilo-color-bg-canvas);
}

.block-home-tool-step__index {
  color: var(--uilo-color-text-muted);
  font-family: var(--uilo-font-mono);
  font-size: var(--uilo-font-size-12);
}

.block-home-tool-step h4 {
  margin: var(--uilo-space-2) 0 0;
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-14);
  font-weight: var(--uilo-font-weight-semibold);
}

.block-home-tool-step__body {
  margin: var(--uilo-space-1) 0 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
  line-height: var(--uilo-line-height-normal);
}

.block-home-tool-step__code {
  margin-top: var(--uilo-space-3);
}

.block-home-tool-quick__link:focus-visible {
  outline: var(--uilo-focus-ring-width) solid var(--uilo-color-focus-ring);
  outline-offset: var(--uilo-focus-ring-offset);
}

@media (hover: hover) and (pointer: fine) {
  .block-home-tool-quick__link:hover {
    text-decoration: underline;
  }
}

@media (max-width: 960px) {
  .block-home-tool-quick__steps {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .block-home-tool-quick {
    margin-top: var(--uilo-space-10);
    padding: var(--uilo-space-4);
  }

  .block-home-tool-quick__header {
    align-items: flex-start;
    flex-direction: column;
    gap: var(--uilo-space-3);
  }
}
</style>
