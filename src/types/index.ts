export interface SpecRendererTheme {
  /**
   * The theme value, used as the `data-spec-renderer-theme` attribute value.
   * An empty string means the default (unthemed) renderer.
   */
  value: string
  /**
   * The label displayed in the UI for this theme.
   */
  label: string
  /**
   * Optional. If set, the theme is designed for this color mode, and the matching
   * `@kong/design-tokens` semantic theme (e.g. `classic-night`) is applied alongside it.
   */
  colorMode?: 'light' | 'dark'
}

export interface ApiDocOption {
  /*
  * The property name used in the options object.
  *
  * !IMPORTANT: This must match the prop names in SpecRenderer
  */
  prop: 'allow-content-scrolling' | 'allow-custom-server-url' | 'markdown-styles' | 'hide-try-it' | 'hide-schemas' | 'hide-deprecated' | 'hide-navigation-buttons'
  /**
   * The label displayed in the UI for this option.
   */
  label: string
  /**
   * A brief description of what this option does.
   */
  description: string
  /**
   * The default value for this option.
   *
   * This is used to initialize the options object in useApiDocOptions.
   */
  defaultValue: boolean
  /**
   * Optional. If true, the option is inverted (e.g., "hide" instead of "show").
   * This is useful for options that control visibility or enable/disable behavior.
   */
  inverted?: boolean
}
