<template>
  <UHeader class="bg-stone-900" :toggle="false">
    <template #title>
      <span class="text-white">Logo-Platzhalter</span>
    </template>

    <UNavigationMenu
      :ui="{
        link: `text-white hover:text-white`,
      }"
      :items="items"
      variant="link"
    />

    <template #right>
      <UButton
        v-for="(icon, i) in socialIcons"
        :key="i"
        :icon="icon.icon"
        color="neutral"
        variant="ghost"
        :to="icon.to"
        target="_blank"
        aria-label="Discord"
        :ui="{ base: `text-white hover:bg-stone-700` }"
      />
    </template>
  </UHeader>
</template>

<script lang="ts" setup>
import type { NavigationMenuItem, ButtonProps } from '@nuxt/ui'

const socialIcons: ButtonProps[] = [
  {
    icon: 'ic:baseline-facebook',
    to: 'https://facebook.com/',
    label: 'Facebook',
  },
  {
    icon: 'mdi:instagram',
    to: 'https://www.instagram.com/',
    label: 'Instagram',
  },
  {
    icon: 'ic:baseline-tiktok',
    to: 'http://tiktok.com/',
    label: 'TikTok',
  },
]
const items = computed<NavigationMenuItem[]>(() => [
  {
    label: 'Datenschutz',
    to: '/datenschutz',
  },
  {
    label: 'Impressum',
    to: '/impressum',
  },
  {
    label: 'XYZ-Stiftung',
    to: 'https://google.de/',
    target: '_blank',
  },
])
</script>

<style lang="scss"></style>
