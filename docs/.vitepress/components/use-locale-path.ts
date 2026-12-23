import { withLocale } from '@uilo/docs-theme/locale-path';
import { useData, withBase } from 'vitepress';

export function useLocalePath(): (path: string) => string {
  const { lang } = useData();
  return (path: string) => withBase(withLocale(path, lang.value));
}
