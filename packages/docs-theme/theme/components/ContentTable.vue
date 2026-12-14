<script setup lang="ts">
defineProps<{
  headers: string[];
  rows: string[][];
}>();
</script>

<template>
  <table class="doc-table">
    <thead>
      <tr>
        <th v-for="(header, index) in headers" :key="index">{{ header }}</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="(row, rowIndex) in rows" :key="rowIndex">
        <!-- 单元格来自仓库 Markdown 的 markdown-it 渲染结果，非用户输入。 -->
        <!-- eslint-disable-next-line vue/no-v-html -->
        <td v-for="(cell, cellIndex) in row" :key="cellIndex" v-html="cell" />
      </tr>
    </tbody>
  </table>
</template>
