
<script setup>
import { ref } from 'vue'
import { getUserByEmail } from '../api'

const emit = defineEmits(['user-not-found', 'user-found'])

const email = ref('')
const errorMessage = ref('')
const isLoading = ref(false)

async function handleSubmit() {
  errorMessage.value = ''
  isLoading.value = true

  try {
    const users = await getUserByEmail(email.value.trim())

    if (users.length === 0) {
      emit('user-not-found', email.value.trim())
      return
    }

    emit('user-found', users[0])
  } catch (error) {
    errorMessage.value = 'Something went wrong. Please try again.'
    console.error(error)
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <section class="container is-flex is-justify-content-center">
    <form class="box mt-5" @submit.prevent="handleSubmit">
      <h1 class="title is-3">Login</h1>

      <div class="field">
        <label class="label" for="user-email">
          Email
        </label>

        <div class="control">
          <input
            id="user-email"
            v-model="email"
            type="email"
            name="email"
            class="input"
            placeholder="Enter your email"
            required
          />
        </div>

        <p v-if="errorMessage" class="help is-danger">
          {{ errorMessage }}
        </p>
      </div>

      <div class="field">
        <button
          type="submit"
          class="button is-primary"
          :class="{ 'is-loading': isLoading }"
          :disabled="isLoading"
        >
          Login
        </button>
      </div>
    </form>
  </section>
</template>
