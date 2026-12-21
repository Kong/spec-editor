<template>
  <KDropdown
    :kpop-attributes="{
      placement: 'bottom-end',
    }"
    width="200px"
  >
    <template #default>
      <KTooltip text="Preview theme">
        <KButton
          appearance="secondary"
          aria-label="Preview theme"
          size="small"
        >
          <PaletteIcon
            decorative
            :size="`var(--kui-icon-size-40, ${KUI_ICON_SIZE_40})`"
          />
          {{ selectedThemeLabel }}
          <ChevronDownIcon decorative />
        </KButton>
      </KTooltip>
    </template>
    <template #items>
      <KDropdownItem
        v-for="theme in SPEC_RENDERER_THEMES"
        :key="theme.value"
        :selected="theme.value === selectedTheme"
        @click="selectTheme(theme.value)"
      >
        {{ theme.label }}
      </KDropdownItem>
    </template>
  </KDropdown>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { ChevronDownIcon, PaletteIcon } from '@kong/icons'
import { KUI_ICON_SIZE_40 } from '@kong/design-tokens'
import useSpecRendererTheme from '@/composables/useSpecRendererTheme'
import { SPEC_RENDERER_THEMES } from '@/constants'

const { selectedTheme } = useSpecRendererTheme()

const selectedThemeLabel = computed(() => SPEC_RENDERER_THEMES.find(({ value }) => value === selectedTheme.value)?.label ?? 'Default')

const selectTheme = (value: string) => {
  selectedTheme.value = value
}
</script>
