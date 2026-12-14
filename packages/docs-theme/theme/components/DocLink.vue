<script setup lang="ts">
defineProps<{ href: string }>();
</script>

<template>
  <a class="doc-link" :href="href" target="_blank" rel="noreferrer"><slot /></a>
</template>
