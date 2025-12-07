<template>
  <UContainer
    id="barometer"
    class="relative mx-auto mb-32 w-full overflow-hidden rounded-4xl max-h-[750px]"
  >
    <NuxtImg
      src="/assets/jpg/Spendenbarometer.jpg"
      class="max-h-[750px] w-full object-cover drop-shadow-2xl opacity-75 saturate-0"
      fit="cover"
      :quality="75"
      :placeholder="5"
      densities="x1 x2"
    />
    <div
      class="absolute top-0 h-full w-full flex justify-center items-center flex-col lg:p-10"
    >
      <div class="w-2/3 mb-10 border-2 border-white h-6 rounded-full relative">
        <UTooltip
          open
          arrow
          :text="`${getLastEntry?.name} | ${getLastEntry?.amount} €`"
          :content="{ side: 'top' }"
          :ui="{
            content: `text-md p-4`,
          }"
        >
          <div
            class="flex items-center justify-center h-12 w-12 rounded-full bg-white absolute -top-3.5 shadow-sm border-2 border-stone-400 z-10"
            :style="{
              left: `calc(${calcPercentagePos}% - 64px / 2)`,
            }"
          >
            <UIcon
              name="material-symbols:person-2-outline"
              class="size-6 text-stone-500"
            />
          </div>
        </UTooltip>
        <div
          class="absolute z-0 -top-0.5 left-0 bg-white w-32 h-6 rounded-full"
          :style="{
            width: `calc(${calcPercentagePos}%)`,
          }"
        ></div>
      </div>
      <h2
        class="text-white font-headline text-center text-md md:text-2xl mx-auto block w-3/4 md:w-full"
      >
        30 neue Führerscheininhaber! Noch 270 bis zur Ziellinie.
      </h2>
    </div>
  </UContainer>
</template>

<script lang="ts" setup>
const spenden = useSpenden()

const calcPercentagePos = computed(() => {
  const sum = spenden.state.value.reduce((acc, cur) => acc + cur.amount, 0)
  return Math.round((sum / 10000) * 100)
})

const getLastEntry = computed(() => {
  return spenden.state.value[spenden.state.value.length - 1]
})
</script>

<style lang="scss"></style>
