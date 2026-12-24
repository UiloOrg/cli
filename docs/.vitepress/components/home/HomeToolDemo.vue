<script setup lang="ts">
import { useData, withBase } from 'vitepress';
import { computed } from 'vue';

import { useLocalePath } from '../use-locale-path';

import type { HomeToolDemo } from '../home-copy';

type DemoLocale = 'zh-CN' | 'en-US';

const props = defineProps<{
  toolKey: 'rules' | 'docs';
  copy: HomeToolDemo;
}>();

const { lang } = useData();
const locale = computed<DemoLocale>(() => (lang.value.startsWith('zh') ? 'zh-CN' : 'en-US'));
const localePath = useLocalePath();
const assetStem = computed(() =>
  props.toolKey === 'rules' ? 'uilo-agents-md-demo' : 'uilo-press-demo',
);
const asset = (ext: string) => withBase(`/demos/${assetStem.value}-${locale.value}.${ext}`);
</script>

<template>
  <section class="block-home-tool-demo">
    <div class="block-home-tool-demo__copy">
      <header class="block-home-tool-demo__header">
        <p class="home-eyebrow">{{ copy.eyebrow }}</p>
        <h3>{{ copy.title }}</h3>
      </header>
      <p class="block-home-tool-demo__body">{{ copy.body }}</p>
      <span class="block-home-tool-demo__meta">{{ copy.meta }}</span>
      <footer class="block-home-tool-demo__footer">
        <a :href="localePath(copy.link.link)">{{ copy.link.label }} →</a>
      </footer>
    </div>

    <div class="block-home-tool-demo__frame">
      <video
        :key="locale"
        controls
        preload="metadata"
        playsinline
        width="1280"
        height="720"
        :poster="asset('poster.jpg')"
        :aria-label="`${copy.eyebrow} · ${locale}`"
      >
        <source :src="asset('mp4')" type="video/mp4" />
      </video>
    </div>
  </section>
</template>

<style scoped>
.block-home-tool-demo {
  display: grid;
  grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
  gap: var(--uilo-space-8);
  align-items: center;
  min-width: 0;
  margin-top: var(--uilo-space-12);
  padding: var(--uilo-space-8);
  border: 1px solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-xl);
  background: var(--uilo-color-bg-surface);
}

.block-home-tool-demo__copy {
  min-width: 0;
}

.block-home-tool-demo__header h3 {
  margin: var(--uilo-space-2) 0 0;
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-20);
  font-weight: var(--uilo-font-weight-semibold);
  line-height: var(--uilo-line-height-tight);
}

.block-home-tool-demo__body {
  margin: var(--uilo-space-4) 0 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-14);
  line-height: var(--uilo-line-height-relaxed);
}

.block-home-tool-demo__meta {
  display: inline-block;
  margin-top: var(--uilo-space-3);
  padding: var(--uilo-space-1) var(--uilo-space-2);
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-bg-subtle);
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}

.block-home-tool-demo__footer {
  margin-top: var(--uilo-space-4);
}

.block-home-tool-demo__footer a {
  color: var(--uilo-color-action-primary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
  text-decoration: none;
}

.block-home-tool-demo__frame {
  overflow: hidden;
  aspect-ratio: 16 / 10;
  border: 1px solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-lg);
  background: var(--uilo-color-code-bg);
}

.block-home-tool-demo__frame video {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.block-home-tool-demo__footer a:focus-visible {
  outline: var(--uilo-focus-ring-width) solid var(--uilo-color-focus-ring);
  outline-offset: var(--uilo-focus-ring-offset);
}

@media (hover: hover) and (pointer: fine) {
  .block-home-tool-demo__footer a:hover {
    text-decoration: underline;
  }
}

@media (max-width: 960px) {
  .block-home-tool-demo {
    grid-template-columns: 1fr;
    gap: var(--uilo-space-6);
  }
}

@media (max-width: 640px) {
  .block-home-tool-demo {
    margin-top: var(--uilo-space-10);
    padding: var(--uilo-space-4);
  }
}
</style>
