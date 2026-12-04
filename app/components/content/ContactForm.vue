<script setup lang="ts">
const emailRules = [
  v => !!v || 'Please enter your email address',
  v => /@/.test(v) || 'Please enter a valid email address',
]

const remarkRules = [
  v => !!v || 'Please enter your question',
]

const values = ref({
  name: '',
  email: '',
  remark: '',
})

const valid = ref(false)
const loading = ref(false)
const submitted = ref(false)

const { data: formSubmitted } = await useAsyncData('form-submitted', async () => {
  return queryCollection('docs').path('/.form-submitted').first()
})

async function submit() {
  if (!valid.value) {
    return
  }

  try {
    loading.value = true

    await $fetch('/', {
      method: 'POST',
      body: new URLSearchParams({
        ...values.value,
        'form-name': 'contact',
      }),
    })
    submitted.value = true
  }
  catch (e) {
    console.error(e)
  }
  finally {
    loading.value = false
  }
}
</script>

<template>
  <v-row class="mt-4">
    <v-col
      cols="12"
      md="8"
    >
      <div class="contact-form-card">
        <v-form
          v-if="!submitted"
          v-model="valid"
          data-netlify="true"
          name="contact"
          @submit.prevent="submit"
        >
          <v-text-field
            v-model="values.name"
            variant="outlined"
            label="Name"
            class="mb-3"
            name="name"
            autocomplete="name"
          />

          <v-text-field
            v-model="values.email"
            variant="outlined"
            :rules="emailRules"
            label="Email address"
            required
            append-inner-icon="$mdiAt"
            class="mb-3"
            name="email"
            type="email"
            autocomplete="email"
          />

          <v-textarea
            v-model="values.remark"
            variant="outlined"
            label="Question / remark"
            :rules="remarkRules"
            required
            class="mb-4"
            name="remark"
          />

          <v-btn
            variant="flat"
            rounded="pill"
            size="large"
            :disabled="!valid || loading"
            type="submit"
            :loading="loading"
            class="submit-btn"
          >
            {{ loading ? 'Sending...' : 'Send message' }}
          </v-btn>
        </v-form>
        <div
          v-else
          class="submitted-msg"
        >
          <v-icon
            icon="$mdiCheck"
            size="22"
            class="mr-2"
          />
          <content-renderer
            v-if="formSubmitted"
            :value="formSubmitted"
          />
        </div>
      </div>
    </v-col>
  </v-row>
</template>

<style scoped lang="scss">
.contact-form-card {
  padding: 2rem;
  border-radius: var(--vaem-radius-md);
  background: var(--vaem-surface);
  border: 1px solid var(--vaem-border);
}

.submit-btn {
  background: var(--vaem-gradient-warm);
  color: #120b1f !important;
  font-weight: 700;
  letter-spacing: 0;
  text-transform: none;
  padding-inline: 1.75rem;
}

.submitted-msg {
  display: flex;
  align-items: center;
  color: var(--vaem-accent);
  font-weight: 500;
}
</style>
