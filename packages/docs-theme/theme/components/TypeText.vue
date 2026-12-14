<script setup lang="ts">
defineProps<{ text?: string; typeLinks?: Record<string, string> }>();
</script>

<template>
  <a v-if="text && typeLinks?.[text]" :href="typeLinks[text]"
    ><code>{{ text }}</code></a
  >
  <code v-else>{{ text }}</code>
</template>
