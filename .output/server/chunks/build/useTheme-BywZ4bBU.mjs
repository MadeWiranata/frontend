import { t as tryUseNuxtApp, v as vforBound } from '../virtual/entry.mjs';
import { computed, ref } from 'vue';
import { ssrRenderList } from 'vue/server-renderer';

// node_modules/nuxt/dist/app/components/render-list.js
function bound(source) {
	if (typeof source === "number" && source > 1e4 && tryUseNuxtApp()?.ssrContext?.islandContext) return vforBound(source);
	return source;
}
/**
* `ssrRenderList` from `vue/server-renderer`, with numeric sources clamped to
* `MAX_VFOR_LENGTH` while rendering a server component or island.
*
* @internal
*/
function ssrRenderList$2(source, renderItem) {
	ssrRenderList(bound(source), renderItem);
}
// app/composables/useTheme.ts
var currentTheme = ref("light");
function useTheme() {
	const applyTheme = (theme) => {
		currentTheme.value = theme;
	};
	const toggleTheme = () => {
		applyTheme(currentTheme.value === "dark" ? "light" : "dark");
	};
	return {
		theme: computed(() => currentTheme.value),
		isDark: computed(() => currentTheme.value === "dark"),
		setTheme: applyTheme,
		toggleTheme
	};
}

export { ssrRenderList$2 as s, useTheme as u };
//# sourceMappingURL=useTheme-BywZ4bBU.mjs.map
