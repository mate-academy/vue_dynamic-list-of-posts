
<script setup>
import { ref } from 'vue'

const emit = defineEmits(['create', 'cancel'])

const title = ref('')
const body = ref('')
const errorMessage = ref('')

function handleSubmit() {
  const trimmedTitle = title.value.trim()
  const trimmedBody = body.value.trim()

  errorMessage.value = ''

  if (!trimmedTitle || !trimmedBody) {
    errorMessage.value = 'Title and body are required.'
    return
  }

  emit('create', {
    title: trimmedTitle,
    body: trimmedBody,
  })
}
</script>

<template>
  <form class="box" @submit.prevent="handleSubmit" novalidate>
    <h2 class="title is-4">Create a post</h2>

    <div class="field">
      <label class="label" for="post-title">Title</label>
      <div class="control">
        <input
          id="post-title"
          v-model="title"
          class="input"
          type="text"
          placeholder="Enter post title"
          required
        />
      </div>
    </div>

    <div class="field">
      <label class="label" for="post-body">Body</label>
      <div class="control">
        <textarea
          id="post-body"
          v-model="body"
          class="textarea"
          placeholder="Enter post text"
          required
        ></textarea>
      </div>
    </div>

    <p v-if="errorMessage" class="help is-danger mb-3">
      {{ errorMessage }}
    </p>

    <div class="field is-grouped">
      <div class="control">
        <button type="submit" class="button is-primary">
          Create
        </button>
      </div>

      <div class="control">
        <button
          type="button"
          class="button"
          @click="emit('cancel')"
        >
          Cancel
        </button>
      </div>
    </div>
  </form>
</template>
