<template>
  <UContainer class="mx-auto mt-5 md:mt-25 mb-15">
    <h1
      class="text-4xl lg:text-7xl font-bold text-stone-950 text-center text-text-stone-900 font-headline mb-5"
    >
      Wheels for Teens
    </h1>
    <p class="lg:text-xl w-full md:max-w-4/6 mx-auto text-center mb-10">
      Wir verhelfen jungen Menschen aus strukturschwachen Familien zum
      Führerschein und machen Jugendliche mobil. Eine wichtige Voraussetzung für
      einen Ausbildungsplatz. Aus Mobilität folgt soziale Agilität.
    </p>
    <div class="flex items-center justify-center gap-5 flex-col md:flex-row">
      <UButton
        to="/#spenden"
        variant="solid"
        icon="material-symbols:id-card-outline"
        class="text-white font-headline bg-stone-900 p-3 px-6 text-xl rounded-none hover:bg-stone-500"
        >Mithelfen</UButton
      >
      <UButton
        variant="outline"
        class="focus:bg-white ring-stone-900 text-stone-900 font-headline p-3 px-6 text-xl rounded-none hover:bg-stone-200"
        trailingIcon="ion:newspaper-outline"
        >Newsletter</UButton
      >
    </div>
  </UContainer>
</template>

<script lang="ts" setup>
import type { button } from '#build/ui'
import type { ButtonProps } from '@nuxt/ui'

const props = defineProps<{}>()
</script>

<style lang="scss"></style>
