
<script setup>
import { ref } from 'vue'

defineProps({
  isLoading: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['submit', 'cancel'])

const name = ref('')
const email = ref('')
const body = ref('')
const errors = ref({})

function handleSubmit() {
  errors.value = {}

  const trimmedName = name.value.trim()
  const trimmedEmail = email.value.trim()
  const trimmedBody = body.value.trim()

  if (!trimmedName) {
    errors.value.name = 'Name is required.'
  }

  if (!trimmedEmail) {
    errors.value.email = 'Email is required.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    errors.value.email = 'Enter a valid email.'
  }

  if (!trimmedBody) {
    errors.value.body = 'Comment is required.'
  }

  if (Object.keys(errors.value).length > 0) {
    return
  }

  emit('submit', {
    name: trimmedName,
    email: trimmedEmail,
    body: trimmedBody,
  })
}

function clearError(field) {
  delete errors.value[field]
}

function clearForm() {
  name.value = ''
  email.value = ''
  body.value = ''
  errors.value = {}
}

function resetBody() {
  body.value = ''
  delete errors.value.body
}

defineExpose({ resetBody })
</script>

<template>
  <form class="box" @submit.prevent="handleSubmit" novalidate>
    <h3 class="title is-5">Write a comment</h3>

    <div class="field">
      <label class="label" for="comment-name">Name</label>

      <div class="control">
        <input
          id="comment-name"
          v-model="name"
          class="input"
          type="text"
          :disabled="isLoading"
          @input="clearError('name')"
        />
      </div>

      <p v-if="errors.name" class="help is-danger">
        {{ errors.name }}
      </p>
    </div>

    <div class="field">
      <label class="label" for="comment-email">Email</label>

      <div class="control">
        <input
          id="comment-email"
          v-model="email"
          class="input"
          type="email"
          :disabled="isLoading"
          @input="clearError('email')"
        />
      </div>

      <p v-if="errors.email" class="help is-danger">
        {{ errors.email }}
      </p>
    </div>

    <div class="field">
      <label class="label" for="comment-body">Comment</label>

      <div class="control">
        <textarea
          id="comment-body"
          v-model="body"
          class="textarea"
          :disabled="isLoading"
          @input="clearError('body')"
        ></textarea>
      </div>

      <p v-if="errors.body" class="help is-danger">
        {{ errors.body }}
      </p>
    </div>

    <div class="field is-grouped">
      <div class="control">
        <button
          type="submit"
          class="button is-primary"
          :class="{ 'is-loading': isLoading }"
          :disabled="isLoading"
        >
          Add comment
        </button>
      </div>

      <div class="control">
        <button
          type="button"
          class="button"
          :disabled="isLoading"
          @click="clearForm"
        >
          Clear
        </button>
      </div>

      <div class="control">
        <button
          type="button"
          class="button"
          :disabled="isLoading"
          @click="emit('cancel')"
        >
          Cancel
        </button>
      </div>
    </div>
  </form>
</template>
