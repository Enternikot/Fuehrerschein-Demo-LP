<template>
  <UContainer
    class="lg:my-25 mx-auto bg-stone-300 border-10 border-stone-800 p-10 lg:px-24 rounded-2xl shadow-2xl mb-25"
  >
    <template v-if="!formSuccess">
      <h2 class="text-xl lg:text-5xl font-headline text-stone-900">
        Jetzt verbindlich spenden
      </h2>

      <p>Dein Beitrag bringt junge Menschen sicher auf die Straße.</p>
      <UForm
        :schema="schema"
        :state="formData"
        class="space-y-10 mt-10"
        @submit.prevent="submitform"
      >
        <div class="flex justify-between gap-6 flex-col md:flex-row">
          <UFormField required class="w-full" label="Vorname" name="firstname">
            <UInput
              class="w-full"
              v-model="formData.firstname"
              placeholder="Hier deinen Vornamen eingeben"
            />
          </UFormField>
          <UFormField required class="w-full" label="Nachname" name="lastname">
            <UInput
              required
              class="w-full"
              v-model="formData.lastname"
              placeholder="Hier deinen Nachnamen eingeben"
            />
          </UFormField>
        </div>
        <div class="flex justify-between gap-6 flex-col md:flex-row">
          <UFormField class="w-full" label="Firma" name="comapyn">
            <UInput
              class="w-full"
              v-model="formData.company"
              placeholder="Unternehemsnamen eingeben"
            />
          </UFormField>
          <UFormField required class="w-full" label="Email" name="email">
            <UInput
              required
              class="w-full"
              v-model="formData.email"
              placeholder="Ihre E-Mailadresse"
            />
          </UFormField>
        </div>
        <div class="flex justify-between flex-col gap-6">
          <div class="flex justify-between items-center w-full">
            <span class="font-bold text-lg">5 €</span>
            <span class="font-bold text-lg">1 Führerschein</span>
          </div>
          <USlider
            :min="5"
            :max="2500"
            :defaultValue="50"
            v-model="formData.amount"
            tooltip
          />
          <small
            >Akutelle Spendensumme:
            <strong>{{ formData.amount }}.- €</strong></small
          >
        </div>
        <div class="flex justify-start gap-12 flex-col md:flex-row">
          <UCheckbox
            color="neutral"
            :ui="{
              base: `bg-white`,
            }"
            v-model="formData.spendenquittung"
            label="Ich benötige eine Spendenquittung"
          />
          <UCheckbox
            color="neutral"
            v-model="formData.newsletter"
            label="Newsletter abonieren"
          />
        </div>

        <UButton
          type="submit"
          size="xl"
          class="bg-stone-900 mx-auto w-64 flex items-center justify-center font-headline mt-10 hover:bg-stone-400"
          >Spenden</UButton
        >
        <!-- <div>
        <URadioGroup
          v-model="selectedPaymentMethod"
          class="w-full flex justify-between items-center"
          variant="list"
          orientation="horizontal"
          :items="paymentMethods"
          :ui="{
            base: `bg-white`,
          }"
        >
          <template #label="{ item }">
            <div class="flex gap-4 mr-4">
              <p>{{ item.label }}</p>
              <Icon :name="item.icon" :size="21" />
            </div>
          </template>
        </URadioGroup>
      </div>
      <pre>{{ selectedPaymentMethod }}</pre> -->
      </UForm>
    </template>
    <template v-else>
      <div class="flex flex-col items-center justify-center gap-2">
        <h1
          class="text-xl lg:text-5xl font-headline text-stone-900 text-center"
        >
          Danke für deine Spende!
        </h1>
        <p class="text-xl lg:text-xl text-stone-900 text-center">
          Eine Bestätigungsmail ist breits unters zu Dir!
        </p>
        <UButton size="xl" class="mt-10" to="/#barometer"
          >Zum Spendenbarometer!</UButton
        >
      </div>
    </template>
  </UContainer>
</template>

<script lang="ts" setup>
/*
Gerne wollten wir noch die Zahlungsmethode hinterlegen.
Hierzu hatten wir aber zeitlich keine Zeit mehr.
So haben wir nur einfache Checkboxen hinterlegt, die zurzeit leider nicht funktionieren.
Daher sind hier im Quelltext mehrer Stellen auskommentiert.

*/

// const paymentMethods = [
//   {
//     label: 'Paypal',
//     icon: 'logos:paypal',
//   },
//   {
//     label: 'Stripe',
//     icon: 'logos:mastercard',
//   },
//   {
//     label: 'Klarna',
//     icon: 'hugeicons:klarna',
//   },
//   { lanel: 'Bankeinzug', icon: 'simple-icons:sepa' },
// ]
// const selectedPaymentMethod = ref()

import type { FormSubmitEvent } from '@nuxt/ui'
import * as z from 'zod'

const spenden = useSpenden()

const schema = z.object({
  firstname: z.string().min(3, 'Die Eingabe ist zu Kurz'),
  lastname: z.string().min(3, 'Die Eingabe ist zu Kurz'),
  company: z.string().optional(),
  email: z.email('Fehlerhafte E-Mailadresse').min(5, 'Die Eingabe ist zu Kurz'),
  amount: z.number().min(5).max(2500),
  spendenquittung: z.boolean().optional(),
  newsletter: z.boolean().optional(),
})
type Schema = z.output<typeof schema>

const formData = ref<Partial<Schema>>({
  firstname: '',
  lastname: '',
  company: '',
  email: '',
  amount: 0,
  spendenquittung: false,
  newsletter: true,
})

const formSuccess = ref(false)
const toast = useToast()
const submitform = async (_event: FormSubmitEvent<Schema>) => {
  try {
    const res = await $fetch('/api/form', {
      method: 'POST',
      body: formData.value,
    })
    if (res.status) {
      formSuccess.value = true
      toast.add({
        title: 'Vielen Dank!',
        description: 'Deine Spende ist Erfolgreich bei uns Eingegangen.',
        color: 'success',
      })
      spenden.addSpenden({
        name: formData.value.firstname || '',
        amount: formData.value.amount || 0,
      })
    } else {
      throw createError({
        statusCode: 500,
        statusMessage: 'Server Fehler',
      })
    }
  } catch (error) {
    toast.add({
      title: 'Fehler',
      description:
        'Wir konnten Deine Spende leider nicht verarbeiten, bitte versuche es erneut!',
      color: 'error',
    })
    console.log(error)
  } finally {
    formData.value = {
      firstname: '',
      lastname: '',
      company: '',
      email: '',
      amount: 0,
      spendenquittung: false,
      newsletter: true,
    }
  }
}
</script>

<style lang="scss"></style>
