import DefaultTheme from 'vitepress/theme';

import ClassTable from './components/ClassTable.vue';
import ContentTable from './components/ContentTable.vue';
import DocLink from './components/DocLink.vue';
import FunctionTable from './components/FunctionTable.vue';
import TypeText from './components/TypeText.vue';
import TypesTable from './components/TypesTable.vue';
import ValueTable from './components/ValueTable.vue';

import type { Theme } from 'vitepress';
import type { App } from 'vue';
import './style.css';

export const docsThemeComponents = {
  DocLink: DocLink,
  ContentTable: ContentTable,
  FunctionTable: FunctionTable,
  ValueTable: ValueTable,
  TypesTable: TypesTable,
  ClassTable: ClassTable,
  TypeText: TypeText,
};

export const registerDocsComponents = (app: App) => {
  for (const [name, component] of Object.entries(docsThemeComponents)) {
    app.component(name, component);
  }
};

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    registerDocsComponents(app);
  },
} satisfies Theme;
