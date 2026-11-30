export const THEMES = ['light_blue', 'light_teal', 'dark_blue', 'dark_teal'] as const;

export type Theme = typeof THEMES[number];