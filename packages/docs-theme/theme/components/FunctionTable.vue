<script setup lang="ts">
import { useData } from 'vitepress';
import { computed } from 'vue';

interface Param {
  name: string;
  type: string;
  required?: boolean;
  default?: string;
  defaultEn?: string;
  description?: string;
  descriptionEn?: string;
}

const props = defineProps<{
  params?: Param[];
  returns?: { type: string; description?: string; descriptionEn?: string };
  typeLinks?: Record<string, string>;
}>();

const { lang } = useData();
const isEn = computed(() => String(lang.value ?? '').startsWith('en'));
const params = computed(() => props.params ?? []);
const labels = computed(() =>
  isEn.value
    ? {
        name: 'Name',
        type: 'Type',
        required: 'Required',
        default: 'Default',
        desc: 'Description',
        returns: 'Returns',
      }
    : {
        name: '参数',
        type: '类型',
        required: '必填',
        default: '默认值',
        desc: '说明',
        returns: '返回值',
      },
);
const text = (value?: string, valueEn?: string) => (isEn.value ? valueEn || '' : value || '');
const href = (type: string) => props.typeLinks?.[type];
</script>

<template>
  <table v-if="params.length" class="doc-table">
    <thead>
      <tr>
        <th>{{ labels.name }}</th>
        <th>{{ labels.type }}</th>
        <th>{{ labels.required }}</th>
        <th>{{ labels.default }}</th>
        <th>{{ labels.desc }}</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="param in params" :key="param.name">
        <td>
          <code>{{ param.name }}</code>
        </td>
        <td>
          <a v-if="href(param.type)" :href="href(param.type)"
            ><code>{{ param.type }}</code></a
          >
          <code v-else>{{ param.type }}</code>
        </td>
        <td>{{ param.required ? (isEn ? 'Yes' : '是') : isEn ? 'No' : '否' }}</td>
        <td>
          <code v-if="text(param.default, param.defaultEn)">{{
            text(param.default, param.defaultEn)
          }}</code
          ><span v-else>—</span>
        </td>
        <td>{{ text(param.description, param.descriptionEn) || '—' }}</td>
      </tr>
    </tbody>
  </table>
  <p v-if="returns" class="doc-muted">
    <strong>{{ labels.returns }}：</strong>
    <code>{{ returns.type }}</code>
    <span v-if="text(returns.description, returns.descriptionEn)">
      — {{ text(returns.description, returns.descriptionEn) }}</span
    >
  </p>
</template>
