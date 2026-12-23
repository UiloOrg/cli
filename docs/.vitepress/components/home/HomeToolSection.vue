<script setup lang="ts">
import { DocCode } from '@uilo/docs-theme/theme';

import { useLocalePath } from '../use-locale-path';

import HomeContext from './HomeContext.vue';
import HomeToolDemo from './HomeToolDemo.vue';
import HomeToolQuickStart from './HomeToolQuickStart.vue';

import type { HomeTool } from '../home-copy';

defineProps<{
  tool: HomeTool;
}>();

const localePath = useLocalePath();
const featureIndex = (index: number) => String(index + 1).padStart(2, '0');
</script>

<template>
  <section :id="`tool-${tool.key}`" class="block-home-tool">
    <header class="block-home-tool__header">
      <div class="block-home-tool__heading">
        <p class="home-eyebrow">{{ tool.index }} · {{ tool.eyebrow }}</p>
        <h2>{{ tool.title }}</h2>
        <p class="block-home-tool__body">{{ tool.body }}</p>
      </div>
      <div class="block-home-tool__actions">
        <a
          v-for="(action, index) in tool.actions"
          :key="action.label"
          :class="index === 0 ? 'home-button home-button--primary' : 'home-button'"
          :href="localePath(action.link)"
        >
          {{ action.label }}
        </a>
      </div>
    </header>

    <div class="block-home-tool__features">
      <article v-for="(feature, index) in tool.features" :key="feature.title" class="tool-feature">
        <span class="tool-feature__index">{{ featureIndex(index) }}</span>
        <h3>{{ feature.title }}</h3>
        <p>{{ feature.body }}</p>
      </article>
    </div>

    <div class="block-home-tool__pipeline">
      <div class="block-home-tool__install">
        <h3>{{ tool.install.label }}</h3>
        <p>{{ tool.install.note }}</p>
        <DocCode
          class="block-home-tool__install-code"
          :code="tool.install.code"
          language="bash"
          :copy-label="tool.install.copyLabel"
          :copied-label="tool.install.copiedLabel"
          wrap
        />
      </div>
      <div class="block-home-tool__flow">
        <header class="block-home-tool__flow-header">
          <h3>{{ tool.flow.title }}</h3>
          <p>{{ tool.flow.body }}</p>
        </header>
        <div class="block-home-flow__group">
          <span class="block-home-flow__label">{{ tool.flow.inputsLabel }}</span>
          <div class="block-home-flow__chips">
            <code v-for="input in tool.flow.inputs" :key="input">{{ input }}</code>
          </div>
        </div>
        <div class="block-home-flow__command">
          <span class="block-home-flow__prompt" aria-hidden="true">$</span>
          <code>{{ tool.flow.command }}</code>
        </div>
        <div class="block-home-flow__group">
          <span class="block-home-flow__label">{{ tool.flow.outputsLabel }}</span>
          <div class="block-home-flow__outputs">
            <div
              v-for="output in tool.flow.outputs"
              :key="output.name"
              class="block-home-flow__output"
            >
              <span class="block-home-flow__dot" aria-hidden="true" />
              <div>
                <code>{{ output.name }}</code>
                <p>{{ output.note }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <HomeContext v-if="tool.context" :copy="tool.context" />

    <HomeToolDemo :tool-key="tool.key" :copy="tool.demo" />
    <HomeToolQuickStart :copy="tool.quick" />
  </section>
</template>

<style scoped>
.block-home-tool {
  min-width: 0;
  margin-top: var(--uilo-space-16);
}

.block-home-tool + .block-home-tool {
  padding-top: var(--uilo-space-16);
  border-top: 1px solid var(--uilo-color-border-subtle);
}

.block-home-tool__header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--uilo-space-6);
}

.block-home-tool__heading {
  max-width: 680px;
}

.block-home-tool__heading h2 {
  margin: var(--uilo-space-2) 0 0;
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-24);
  font-weight: var(--uilo-font-weight-semibold);
  line-height: var(--uilo-line-height-tight);
}

.block-home-tool__body {
  margin: var(--uilo-space-2) 0 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-14);
  line-height: var(--uilo-line-height-relaxed);
}

.block-home-tool__actions {
  display: flex;
  flex: none;
  flex-wrap: wrap;
  gap: var(--uilo-space-3);
}

.block-home-tool__features {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: var(--uilo-space-4);
  margin-top: var(--uilo-space-6);
}

.tool-feature {
  min-width: 0;
  padding: var(--uilo-space-4);
  border: 1px solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-xl);
  background: var(--uilo-color-bg-surface);
  transition:
    border-color var(--uilo-duration-normal) var(--uilo-ease-out),
    box-shadow var(--uilo-duration-normal) var(--uilo-ease-out);
}

.tool-feature__index {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--uilo-control-height-lg);
  height: var(--uilo-control-height-lg);
  margin-bottom: var(--uilo-space-4);
  border-radius: var(--uilo-radius-lg);
  background: var(--uilo-color-bg-subtle);
  color: var(--uilo-color-action-primary);
  font-family: var(--uilo-font-mono);
  font-size: var(--uilo-font-size-12);
  font-weight: var(--uilo-font-weight-semibold);
}

.tool-feature h3 {
  margin: 0 0 var(--uilo-space-1);
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-14);
  font-weight: var(--uilo-font-weight-semibold);
}

.tool-feature p {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  line-height: var(--uilo-line-height-normal);
}

.block-home-tool__pipeline {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  gap: var(--uilo-space-8);
  align-items: start;
  margin-top: var(--uilo-space-6);
  padding: var(--uilo-space-8);
  border: 1px solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-xl);
  background: var(--uilo-color-bg-surface);
}

.block-home-tool__install {
  min-width: 0;
}

.block-home-tool__install h3,
.block-home-tool__flow-header h3 {
  margin: 0;
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-16);
  font-weight: var(--uilo-font-weight-semibold);
}

.block-home-tool__install > p {
  margin: var(--uilo-space-2) 0 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  line-height: var(--uilo-line-height-relaxed);
}

.block-home-tool__install-code {
  margin-top: var(--uilo-space-4);
}

.block-home-tool__flow {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-4);
  min-width: 0;
  padding: var(--uilo-space-4);
  border: 1px solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-lg);
  background: var(--uilo-color-bg-canvas);
}

.block-home-tool__flow-header p {
  margin: var(--uilo-space-1) 0 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
  line-height: var(--uilo-line-height-normal);
}

.block-home-flow__group {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-2);
}

.block-home-flow__label {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}

.block-home-flow__chips {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-2);
}

.block-home-flow__chips code {
  padding: var(--uilo-space-1) var(--uilo-space-2);
  border: 1px solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-sm);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-secondary);
  font-family: var(--uilo-font-mono);
  font-size: var(--uilo-font-size-12);
  overflow-wrap: anywhere;
}

.block-home-flow__command {
  display: flex;
  align-items: center;
  gap: var(--uilo-space-2);
  padding: var(--uilo-space-2) var(--uilo-space-3);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-code-bg);
  color: var(--uilo-color-media-fg);
  font-family: var(--uilo-font-mono);
  font-size: var(--uilo-font-size-12);
  overflow-wrap: anywhere;
}

.block-home-flow__prompt {
  flex: none;
  color: var(--uilo-color-brand-400);
}

.block-home-flow__outputs {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--uilo-space-2);
}

.block-home-flow__output {
  display: flex;
  align-items: flex-start;
  gap: var(--uilo-space-2);
  min-width: 0;
  padding: var(--uilo-space-2);
  border: 1px solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-sm);
  background: var(--uilo-color-bg-surface);
}

.block-home-flow__dot {
  flex: none;
  width: var(--uilo-size-6);
  height: var(--uilo-size-6);
  margin-top: var(--uilo-size-6);
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-state-success);
}

.block-home-flow__output code {
  color: var(--uilo-color-text-primary);
  font-family: var(--uilo-font-mono);
  font-size: var(--uilo-font-size-12);
  font-weight: var(--uilo-font-weight-medium);
  overflow-wrap: anywhere;
}

.block-home-flow__output p {
  margin: var(--uilo-space-1) 0 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
  line-height: var(--uilo-line-height-normal);
}

@media (hover: hover) and (pointer: fine) {
  .tool-feature:hover {
    border-color: var(--uilo-color-border-default);
    box-shadow: var(--uilo-shadow-sm);
  }
}

@media (max-width: 1024px) {
  .block-home-tool__header {
    align-items: flex-start;
    flex-direction: column;
    gap: var(--uilo-space-3);
  }

  .block-home-tool__features {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .block-home-tool__pipeline {
    grid-template-columns: 1fr;
    gap: var(--uilo-space-6);
  }
}

@media (max-width: 640px) {
  .block-home-tool {
    margin-top: var(--uilo-space-12);
  }

  .block-home-tool + .block-home-tool {
    padding-top: var(--uilo-space-12);
  }

  .block-home-tool__features {
    grid-template-columns: 1fr;
  }

  .block-home-tool__pipeline {
    padding: var(--uilo-space-4);
  }

  .block-home-flow__outputs {
    grid-template-columns: 1fr;
  }
}
</style>
