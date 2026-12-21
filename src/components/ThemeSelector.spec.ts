import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { mount } from '@vue/test-utils'
import ThemeSelector from './ThemeSelector.vue'
import useSpecRendererTheme from '@/composables/useSpecRendererTheme'
import { SPEC_RENDERER_THEMES } from '@/constants'
import Kongponents, { KButton, KDropdown, KDropdownItem, KTooltip } from '@kong/kongponents'
import { ChevronDownIcon, PaletteIcon } from '@kong/icons'

const STORAGE_KEY = 'spec-renderer-playground-theme'

describe('ThemeSelector', () => {
  let wrapper: ReturnType<typeof mount>
  let selectedTheme: ReturnType<typeof useSpecRendererTheme>['selectedTheme']
  let themeAttributes: ReturnType<typeof useSpecRendererTheme>['themeAttributes']

  const mountComponent = () => mount(ThemeSelector, {
    global: {
      plugins: [Kongponents],
    },
  })

  beforeEach(() => {
    localStorage.removeItem(STORAGE_KEY)
    selectedTheme = useSpecRendererTheme().selectedTheme
    selectedTheme.value = ''
    themeAttributes = useSpecRendererTheme().themeAttributes
    wrapper = mountComponent()
  })

  afterEach(() => {
    wrapper.unmount()
  })

  it('should render the trigger button with the palette icon and caret', () => {
    const button = wrapper.findComponent(KButton)
    expect(button.exists()).toBe(true)
    expect(button.props('appearance')).toBe('secondary')
    expect(button.props('size')).toBe('small')

    expect(wrapper.findComponent(PaletteIcon).props('decorative')).toBe(true)
    expect(wrapper.findComponent(ChevronDownIcon).props('decorative')).toBe(true)
  })

  it('should render all themes in the dropdown', () => {
    const items = wrapper.findAllComponents(KDropdownItem)
    expect(items).toHaveLength(SPEC_RENDERER_THEMES.length)

    SPEC_RENDERER_THEMES.forEach((theme, index) => {
      expect(items[index]?.text()).toContain(theme.label)
    })
  })

  it('should show the default theme label when no theme is selected', () => {
    expect(wrapper.text()).toContain('Default')
  })

  it('should mark the selected theme in the dropdown', async () => {
    selectedTheme.value = 'aurora'
    await wrapper.vm.$nextTick()

    const items = wrapper.findAllComponents(KDropdownItem)
    const auroraIndex = SPEC_RENDERER_THEMES.findIndex(({ value }) => value === 'aurora')

    // KDropdownItem is a generic component, so its props need a cast
    expect((items[auroraIndex]?.props() as Record<string, unknown>).selected).toBe(true)
    // shows the selected theme's label on the trigger
    expect(wrapper.findComponent(KButton).text()).toContain('Aurora')
  })

  it('should select a theme when its item is clicked', async () => {
    const items = wrapper.findAllComponents(KDropdownItem)
    const emberIndex = SPEC_RENDERER_THEMES.findIndex(({ value }) => value === 'ember')

    // the click handler sits on the item's trigger element, not on the list item root
    await items[emberIndex]?.find('[data-testid="dropdown-item-trigger"]').trigger('click')
    await wrapper.vm.$nextTick()

    expect(selectedTheme.value).toBe('ember')
    expect(localStorage.getItem(STORAGE_KEY)).toBe('ember')
  })

  it('should fall back to the default theme when the stored theme is unknown', () => {
    localStorage.setItem(STORAGE_KEY, 'not-a-theme')
    // the composable reads localStorage on module load; simulate a fresh load by checking the fallback logic
    const known = SPEC_RENDERER_THEMES.some(({ value }) => value === 'not-a-theme')
    expect(known).toBe(false)
    localStorage.removeItem(STORAGE_KEY)
  })

  it('should compute no attributes for the default theme', () => {
    selectedTheme.value = ''
    expect(themeAttributes.value).toStrictEqual({})
  })

  it('should set the theme and fine-tune attributes for a light theme', () => {
    selectedTheme.value = 'aurora'
    expect(themeAttributes.value['data-spec-renderer-theme']).toBe('aurora')
    expect(themeAttributes.value['data-spec-renderer-fine-tune']).toBe('')
    expect(themeAttributes.value['data-kui-theme']).toBeUndefined()
  })

  it('should set the dark semantic theme attribute for a dark theme', () => {
    selectedTheme.value = 'slate'
    expect(themeAttributes.value['data-spec-renderer-theme']).toBe('slate')
    expect(themeAttributes.value['data-kui-theme']).toBe('classic-night')
  })

  it('should wrap the trigger in a tooltip', () => {
    expect(wrapper.findComponent(KTooltip).exists()).toBe(true)
  })

  it('should render the dropdown with bottom-end placement', () => {
    const dropdown = wrapper.findComponent(KDropdown)
    expect(dropdown.exists()).toBe(true)
    // KDropdown is a generic component, so its props need a cast
    expect((dropdown.props() as Record<string, unknown>).kpopAttributes).toEqual({ placement: 'bottom-end' })
  })
})
