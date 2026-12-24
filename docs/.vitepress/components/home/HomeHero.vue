<script setup lang="ts">
import { docsSiteBrand } from '@uilo/docs-theme/brand';

import cliPackage from '../../../../package.json';
import { useLocalePath } from '../use-locale-path';

import type { HomeCopy } from '../home-copy';

defineProps<{
  copy: HomeCopy['intro'];
}>();

const localePath = useLocalePath();
const { logo } = docsSiteBrand('cli');
const markLight = logo.light;
const markDark = logo.dark;
const version = cliPackage.version;
</script>

<template>
  <section class="home-hero">
    <div class="home-hero__copy">
      <div class="home-hero__eyebrow-row">
        <img
          class="home-hero__mark home-hero__mark--light"
          :src="markLight"
          alt=""
          aria-hidden="true"
          width="24"
          height="24"
        />
        <img
          class="home-hero__mark home-hero__mark--dark"
          :src="markDark"
          alt=""
          aria-hidden="true"
          width="24"
          height="24"
        />
        <p class="home-eyebrow">{{ copy.eyebrow }}</p>
        <span class="home-hero__version">v{{ version }}</span>
      </div>
      <h1 class="home-hero__title">{{ copy.title }}</h1>
      <p class="home-hero__lead">{{ copy.body }}</p>
      <div class="home-hero__actions">
        <a class="home-button home-button--primary" :href="copy.primary.link">
          {{ copy.primary.label }}
        </a>
        <a class="home-button" :href="copy.secondary.link">{{ copy.secondary.label }}</a>
        <a class="home-hero__link" :href="localePath(copy.guide.link)">
          {{ copy.guide.label }} →
        </a>
        <a class="home-hero__link" :href="copy.github.link" target="_blank" rel="noreferrer">
          {{ copy.github.label }} ↗
        </a>
      </div>
      <ul class="home-hero__meta">
        <li v-for="fact in copy.facts" :key="fact">{{ fact }}</li>
      </ul>
    </div>

    <div class="home-hero__preview">
      <div class="home-hero__card">
        <header class="home-hero__card-header">
          <div>
            <p class="home-hero__card-title">{{ copy.directoryLabel }}</p>
            <p class="home-hero__card-body">{{ copy.directoryBody }}</p>
          </div>
          <span class="home-hero__badge">{{ copy.badge }}</span>
        </header>
        <nav class="home-hero__directory" :aria-label="copy.directoryLabel">
          <a v-for="link in copy.links" :key="link.link" class="home-hero__entry" :href="link.link">
            <span class="home-hero__entry-top">
              <span class="home-hero__index">{{ link.index }}</span>
              <span class="home-hero__entry-copy">
                <code>{{ link.label }}</code>
                <span>{{ link.body }}</span>
              </span>
              <span class="home-hero__arrow" aria-hidden="true">↓</span>
            </span>
            <span class="home-hero__command">
              <span aria-hidden="true">$</span>
              <code>{{ link.command }}</code>
            </span>
          </a>
        </nav>
      </div>
    </div>
  </section>
</template>

<style scoped>
.home-hero {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
  gap: var(--uilo-space-12);
  align-items: center;
  padding: calc(var(--uilo-space-16) + var(--uilo-space-2)) 0 var(--uilo-space-16);
}

.home-hero__copy {
  min-width: 0;
}

.home-hero__eyebrow-row {
  display: flex;
  align-items: center;
  gap: var(--uilo-space-3);
  margin-bottom: var(--uilo-space-4);
}

.home-hero__mark {
  flex: none;
  width: var(--uilo-icon-size-24);
  height: var(--uilo-icon-size-24);
}

.home-hero__mark--dark {
  display: none;
}

:global(html.dark) .home-hero__mark--light {
  display: none;
}

:global(html.dark) .home-hero__mark--dark {
  display: inline-block;
}

.home-hero__version {
  padding: var(--uilo-space-1) var(--uilo-space-2);
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-full);
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
  line-height: var(--uilo-line-height-normal);
}

.home-hero__title {
  margin: 0;
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-32);
  font-weight: var(--uilo-font-weight-semibold);
  line-height: 1.12;
  white-space: pre-line;
}

.home-hero__lead {
  max-width: 500px;
  margin: var(--uilo-space-4) 0 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-16);
  line-height: var(--uilo-line-height-relaxed);
}

.home-hero__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-3);
  margin-top: var(--uilo-space-6);
}

.home-hero__link {
  margin-left: var(--uilo-space-1);
  color: var(--uilo-color-action-primary);
  font-size: var(--uilo-font-size-13);
  text-decoration: none;
}

.home-hero__link:focus-visible,
.home-hero__entry:focus-visible {
  outline: var(--uilo-focus-ring-width) solid var(--uilo-color-focus-ring);
  outline-offset: var(--uilo-focus-ring-offset);
}

.home-hero__meta {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-3);
  margin: var(--uilo-space-4) 0 0;
  padding: 0;
  list-style: none;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}

.home-hero__meta li {
  max-width: 100%;
  overflow-wrap: anywhere;
}

.home-hero__meta li::before {
  margin-right: var(--uilo-space-1);
  content: '·';
}

.home-hero__meta li:first-child::before {
  display: none;
}

.home-hero__preview {
  min-width: 0;
}

.home-hero__card {
  padding: var(--uilo-space-6);
  border: 1px solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-xl);
  background: var(--uilo-color-bg-surface);
  box-shadow: var(--uilo-shadow-md);
}

.home-hero__card-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--uilo-space-4);
}

.home-hero__card-title {
  margin: 0 0 var(--uilo-space-1);
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-14);
  font-weight: var(--uilo-font-weight-semibold);
}

.home-hero__card-body {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
  line-height: var(--uilo-line-height-normal);
}

.home-hero__badge {
  flex: none;
  padding: var(--uilo-space-1) var(--uilo-space-2);
  border: 1px solid color-mix(in oklch, var(--uilo-color-action-primary) 22%, transparent);
  border-radius: var(--uilo-radius-full);
  background: color-mix(in oklch, var(--uilo-color-action-primary) 10%, transparent);
  color: var(--uilo-color-action-primary);
  font-size: var(--uilo-font-size-12);
  font-weight: var(--uilo-font-weight-medium);
  line-height: var(--uilo-line-height-normal);
}

.home-hero__directory {
  display: grid;
  gap: var(--uilo-space-3);
  margin-top: var(--uilo-space-4);
}

.home-hero__entry {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-3);
  padding: var(--uilo-space-3);
  border: 1px solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-lg);
  background: var(--uilo-color-bg-canvas);
  text-decoration: none;
  transition: border-color var(--uilo-duration-normal) var(--uilo-ease-out);
}

.home-hero__entry-top {
  display: grid;
  grid-template-columns: var(--uilo-size-32) minmax(0, 1fr) auto;
  align-items: center;
  gap: var(--uilo-space-3);
}

.home-hero__index {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--uilo-size-32);
  height: var(--uilo-size-32);
  border: 1px solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-secondary);
  font-family: var(--uilo-font-mono);
  font-size: var(--uilo-font-size-12);
  font-weight: var(--uilo-font-weight-semibold);
}

.home-hero__entry-copy {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-1);
  min-width: 0;
}

.home-hero__entry-copy code {
  color: var(--uilo-color-text-primary);
  font-family: var(--uilo-font-mono);
  font-size: var(--uilo-font-size-14);
  font-weight: var(--uilo-font-weight-semibold);
  overflow-wrap: anywhere;
}

.home-hero__entry-copy span {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}

.home-hero__arrow {
  color: var(--uilo-color-action-primary);
  font-size: var(--uilo-font-size-16);
}

.home-hero__command {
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

.home-hero__command > span {
  flex: none;
  color: var(--uilo-color-brand-400);
}

@media (hover: hover) and (pointer: fine) {
  .home-hero__link:hover {
    text-decoration: underline;
  }

  .home-hero__entry:hover {
    border-color: var(--uilo-color-border-default);
  }
}

@media (max-width: 960px) {
  .home-hero {
    grid-template-columns: 1fr;
    gap: var(--uilo-space-8);
    padding: var(--uilo-space-12) 0 var(--uilo-space-10);
  }

  .home-hero__title {
    font-size: var(--uilo-font-size-24);
  }
}

@media (max-width: 640px) {
  .home-hero__card {
    padding: var(--uilo-space-4);
  }
}
</style>
