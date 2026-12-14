<script setup lang="ts">
import { useData } from 'vitepress';
import { computed } from 'vue';

interface Member {
  name: string;
  type: string;
  required?: boolean;
  default?: string;
  defaultEn?: string;
  description?: string;
  descriptionEn?: string;
}

const props = defineProps<{
  types?: {
    name: string;
    kind?: string;
    typeText?: string;
    members?: Member[];
    description?: string;
    descriptionEn?: string;
  }[];
  typeLinks?: Record<string, string>;
}>();

const { lang } = useData();
const isEn = computed(() => String(lang.value ?? '').startsWith('en'));
const types = computed(() => props.types ?? []);
const text = (value?: string, valueEn?: string) => (isEn.value ? valueEn || '' : value || '');
</script>

<template>
  <div v-for="type in types" :key="type.name" class="doc-type">
    <h4>
      <code>{{ type.name }}</code>
    </h4>
    <p v-if="text(type.description, type.descriptionEn)">
      {{ text(type.description, type.descriptionEn) }}
    </p>
    <pre v-if="type.typeText"><code>{{ type.typeText }}</code></pre>
    <table v-if="type.members?.length" class="doc-table">
      <thead>
        <tr>
          <th>{{ isEn ? 'Member' : '成员' }}</th>
          <th>{{ isEn ? 'Type' : '类型' }}</th>
          <th>{{ isEn ? 'Required' : '必填' }}</th>
          <th>{{ isEn ? 'Default' : '默认值' }}</th>
          <th>{{ isEn ? 'Description' : '说明' }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="member in type.members" :key="member.name">
          <td>
            <code>{{ member.name }}</code>
          </td>
          <td>
            <code>{{ member.type }}</code>
          </td>
          <td>{{ member.required ? (isEn ? 'Yes' : '是') : isEn ? 'No' : '否' }}</td>
          <td>
            <code v-if="text(member.default, member.defaultEn)">{{
              text(member.default, member.defaultEn)
            }}</code
            ><span v-else>—</span>
          </td>
          <td>{{ text(member.description, member.descriptionEn) || '—' }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
