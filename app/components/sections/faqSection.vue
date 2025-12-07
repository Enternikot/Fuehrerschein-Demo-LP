<template>
  <UContainer
    class="lg:my-25 mx-auto bg-stone-300 p-4 md:p-10 lg:px-24 rounded-2xl"
  >
    <h2
      class="sm:text-2xl lg:text-5xl text-center font-headline text-stone-900 lg:w-2/3 mx-auto"
    >
      Was du über uns wissen musst.
    </h2>
    <span class="text-stone-900 block text-center mx-auto my-4"
      >Oder zumindest einige der Fragen, die immer wieder an uns herangetragen
      werden.</span
    >
    <UAccordion
      :ui="{
        header: `font-headline text-stone-900`,
        body: `font-bold text-stone-900 p-2 lg:pt-4 lg:pl-4 lg:pr-10 lg:pb-8`,
      }"
      class="bg-white p-4 md:p-10 mt-16"
      :items="faqItems"
    />
  </UContainer>
</template>

<script lang="ts" setup>
const faqItems = ref([
  {
    icon: 'hugeicons:shipping-truck-01',
    label: 'Bietet Ihr auch LKW-Führerscheine an?',
    content:
      'Das kommt ganz auf die Region an. Ein Beispiel: In NRW, bei Essen Ist ein großer Arbeitgeber das Amazon Zentrallager für Westeuropa. Hier macht es durchaus Sinn in Zusammenarbeit mit örtlichen Fahrschulen auch LKW-Führerscheine anzubieten. Das hängt aber ganz von den lokalen Gegebenheiten ab.',
  },
  {
    icon: 'i-lucide-smile',
    label: 'Can I use Nuxt UI with Vue without Nuxt?',
    content:
      'Yes! While optimized for Nuxt, Nuxt UI works perfectly with standalone Vue projects via our Vite plugin. You can follow the [installation guide](/docs/getting-started/installation/vue) to get started.',
  },
  {
    icon: 'i-lucide-smile',
    label: 'Is Nuxt UI production-ready?',
    content:
      'Yes! Nuxt UI is used in production by thousands of applications with extensive tests, regular updates, and active maintenance.',
  },
])
</script>

<style lang="scss"></style>
