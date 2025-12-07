<template>
  <UHeader class="bg-stone-900" :toggle="false">
    <template #title>
      <span class="text-white">Logo-Platzhalter</span>
    </template>

    <template #right>
      <UButton
        class="text-stone-900 bg-white hover:bg-white"
        variant="ghost"
        to="#spenden"
        >Spenden</UButton
      >
    </template>
  </UHeader>
</template>

<script lang="ts" setup>
import type { NavigationMenuItem } from '@nuxt/ui'

const route = useRoute()

const items = computed<NavigationMenuItem[]>(() => [
  {
    label: 'Docs',
    to: '/docs/getting-started',
    active: route.path.startsWith('/docs/getting-started'),
  },
  {
    label: 'Components',
    to: '/docs/components',
    active: route.path.startsWith('/docs/components'),
  },
  {
    label: 'Figma',
    to: 'https://go.nuxt.com/figma-ui',
    target: '_blank',
  },
  {
    label: 'Releases',
    to: 'https://github.com/nuxt/ui/releases',
    target: '_blank',
  },
])
</script>

<style lang="scss"></style>
