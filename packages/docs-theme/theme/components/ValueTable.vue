<script setup lang="ts">
import { useData } from 'vitepress';
import { computed } from 'vue';

const props = defineProps<{
  values?: {
    name: string;
    type: string;
    value?: string;
    description?: string;
    descriptionEn?: string;
  }[];
  typeLinks?: Record<string, string>;
}>();

const { lang } = useData();
const isEn = computed(() => String(lang.value ?? '').startsWith('en'));
const values = computed(() => props.values ?? []);
const text = (value?: string, valueEn?: string) => (isEn.value ? valueEn || '' : value || '');
</script>

<template>
  <table v-if="values.length" class="doc-table">
    <thead>
      <tr>
        <th>{{ isEn ? 'Name' : '名称' }}</th>
        <th>{{ isEn ? 'Type' : '类型' }}</th>
        <th>{{ isEn ? 'Value' : '值' }}</th>
        <th>{{ isEn ? 'Description' : '说明' }}</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="item in values" :key="item.name">
        <td>
          <code>{{ item.name }}</code>
        </td>
        <td>
          <code>{{ item.type }}</code>
        </td>
        <td>
          <code v-if="item.value">{{ item.value }}</code
          ><span v-else>—</span>
        </td>
        <td>{{ text(item.description, item.descriptionEn) || '—' }}</td>
      </tr>
    </tbody>
  </table>
</template>
