import { createSystem, defaultConfig, defineConfig } from '@chakra-ui/react'

const customConfig = defineConfig({
  theme: {
    tokens: {
      colors: {
        cream: { value: '#FAF7F2' },
        parchment: { value: '#F0EAE0' },
        terracotta: {
          50: { value: '#fdf1eb' },
          100: { value: '#f9d9c9' },
          200: { value: '#f4b89e' },
          300: { value: '#ec8f6b' },
          400: { value: '#e3673f' },
          500: { value: '#C4622D' },
          600: { value: '#a35226' },
          700: { value: '#83421e' },
          800: { value: '#633217' },
          900: { value: '#43220f' },
        },
        olive: {
          50: { value: '#eef2ec' },
          100: { value: '#d4ddd0' },
          200: { value: '#b0bfa8' },
          300: { value: '#889f7e' },
          400: { value: '#677f5b' },
          500: { value: '#4A5C3F' },
          600: { value: '#3d4d35' },
          700: { value: '#303d2a' },
          800: { value: '#242e1f' },
          900: { value: '#171e14' },
        },
      },
      fonts: {
        heading: { value: '"Playfair Display", Georgia, serif' },
        body: { value: 'Inter, system-ui, sans-serif' },
      },
    },
    semanticTokens: {
      colors: {
        brand: {
          solid: { value: '{colors.terracotta.500}' },
          muted: { value: '{colors.terracotta.100}' },
          subtle: { value: '{colors.terracotta.50}' },
          emphasized: { value: '{colors.terracotta.600}' },
          focusRing: { value: '{colors.terracotta.500}' },
        },
      },
    },
  },
})

export const system = createSystem(defaultConfig, customConfig)
