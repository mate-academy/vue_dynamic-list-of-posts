
<script setup>
import { ref } from 'vue'

const props = defineProps({
  email: {
    type: String,
    required: true,
  },
})

const emit = defineEmits(['register'])

const name = ref('')
const username = ref('')
const phone = ref('')

function handleSubmit() {
  emit('register', {
    name: name.value.trim(),
    username: username.value.trim(),
    email: props.email,
    phone: phone.value.trim(),
  })
}
</script>

<template>
  <section class="container is-flex is-justify-content-center">
    <form class="box mt-5" @submit.prevent="handleSubmit">
      <h1 class="title is-3">You need to register</h1>

      <div class="field">
        <label class="label" for="user-name">Your Name</label>
        <div class="control">
          <input
            id="user-name"
            v-model="name"
            type="text"
            name="name"
            class="input"
            placeholder="Enter your name"
            minlength="4"
            required
          />
        </div>
      </div>

      <div class="field">
        <label class="label" for="username">Username</label>
        <div class="control">
          <input
            id="username"
            v-model="username"
            type="text"
            name="username"
            class="input"
            placeholder="Enter username"
            required
          />
        </div>
      </div>

      <div class="field">
        <label class="label" for="phone">Phone</label>
        <div class="control">
          <input
            id="phone"
            v-model="phone"
            type="tel"
            name="phone"
            class="input"
            placeholder="Enter phone"
            required
          />
        </div>
      </div>

      <div class="field">
        <button type="submit" class="button is-primary">
          Register
        </button>
      </div>
    </form>
  </section>
</template>
