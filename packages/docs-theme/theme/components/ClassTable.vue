<script setup lang="ts">
defineProps<{
  classes?: {
    name: string;
    description?: string;
    descriptionEn?: string;
    methods?: unknown[];
  }[];
}>();
</script>

<template>
  <div v-for="item in classes ?? []" :key="item.name">
    <h4>
      <code>{{ item.name }}</code>
    </h4>
    <p v-if="item.description">{{ item.description }}</p>
  </div>
</template>
