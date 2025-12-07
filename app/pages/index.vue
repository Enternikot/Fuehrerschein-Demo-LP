<template>
  <div>
    <TheHero :links="links" />
    <SpendenBarometer />
    <div id="spenden"></div>
    <SpendenForm />
    <FaqSection />
  </div>
</template>

<script lang="ts" setup>
import type { ButtonProps } from '@nuxt/ui'

const links = ref<ButtonProps[]>([
  {
    label: 'Mithelfen!',
    to: '/docs/getting-started',
    variant: 'solid',
    size: 'xl',
  },
  {
    label: 'Newsletter!',
    to: '/docs/getting-started',
    variant: 'outline',
    size: 'xl',
  },
])

/*
Wir haben an dieser Stelle auf ein Favicon und einem OGImage verzichtet.
*/

useSeoMeta({
  title: 'Wheels for Teens – Junge Menschen mobil machen & Chancen schaffen',
  ogTitle: 'Wheels for Teens – Junge Menschen mobil machen',
  description:
    'Wir ermöglichen Jugendlichen aus strukturschwachen Familien den Führerschein und schaffen Mobilität für Ausbildung, Beruf und Zukunft.',
  ogDescription:
    'Wir unterstützen Jugendliche aus strukturschwachen Familien beim Führerschein – für bessere Chancen im Leben.',
  ogImage: '',
  twitterCard: 'summary_large_image',
})
</script>

<style lang="scss"></style>
