import { ref, computed, watch } from 'vue'
import { SPEC_RENDERER_THEMES } from '@/constants'
import { loadSpecFromLocalStorage, saveSpecToLocalStorage } from '@/utils/storage'

// The sample theme stylesheets, copied from the spec-renderer sandbox (Kong/spec-renderer sandbox/themes).
// Each one scopes its rules to `data-spec-renderer-theme="<value>"`.
import '@/styles/themes/aurora.css'
import '@/styles/themes/blueprint.css'
import '@/styles/themes/contrast.css'
import '@/styles/themes/ember.css'
import '@/styles/themes/harbor.css'
import '@/styles/themes/midnight.css'
import '@/styles/themes/nebula.css'
import '@/styles/themes/sage.css'
import '@/styles/themes/slate.css'
import '@/styles/themes/terminal.css'

// The dark sample themes sit on top of the dark semantic tokens, like the spec-renderer sandbox's dark mode.
import '@kong/design-tokens/themes/classic-night.css'

const STORAGE_KEY = 'spec-renderer-playground-theme'

// The fine-tuned tokens (each theme's boxed sections, dedicated and Kongponents token rules) are always applied.
const FINE_TUNE_ATTRIBUTE = 'data-spec-renderer-fine-tune'

// The `@kong/design-tokens` semantic theme that the dark sample themes sit on top of.
const DARK_SEMANTIC_THEME = 'classic-night'

const storedTheme = loadSpecFromLocalStorage(STORAGE_KEY) || ''

const selectedTheme = ref<string>(
  SPEC_RENDERER_THEMES.some(theme => theme.value === storedTheme) ? storedTheme : '',
)

watch(selectedTheme, (theme) => {
  saveSpecToLocalStorage(STORAGE_KEY, theme)
}, { immediate: true })

/**
 * The attributes to bind on the element wrapping the spec-renderer preview,
 * so the theme only affects the preview and not the rest of the editor.
 */
const themeAttributes = computed<Record<string, string>>(() => {
  if (!selectedTheme.value) {
    return {}
  }

  const attributes: Record<string, string> = {
    'data-spec-renderer-theme': selectedTheme.value,
    [FINE_TUNE_ATTRIBUTE]: '',
  }

  const colorMode = SPEC_RENDERER_THEMES.find(({ value }) => value === selectedTheme.value)?.colorMode
  if (colorMode === 'dark') {
    attributes['data-kui-theme'] = DARK_SEMANTIC_THEME
  }

  return attributes
})

export default function useSpecRendererTheme() {
  return {
    selectedTheme,
    themeAttributes,
  }
}
