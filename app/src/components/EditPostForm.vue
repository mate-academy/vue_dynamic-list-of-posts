
<script setup>
import { ref } from 'vue'

const props = defineProps({
  post: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['save', 'cancel'])

const title = ref(props.post.title)
const body = ref(props.post.body)

function handleSubmit() {
  emit('save', {
    title: title.value.trim(),
    body: body.value.trim(),
  })
}
</script>

<template>
  <form class="box" @submit.prevent="handleSubmit">
    <h2 class="title is-4">Edit post</h2>

    <div class="field">
      <label class="label" for="edit-post-title">
        Title
      </label>

      <div class="control">
        <input
          id="edit-post-title"
          v-model="title"
          class="input"
          type="text"
          required
        />
      </div>
    </div>

    <div class="field">
      <label class="label" for="edit-post-body">
        Body
      </label>

      <div class="control">
        <textarea
          id="edit-post-body"
          v-model="body"
          class="textarea"
          required
        ></textarea>
      </div>
    </div>

    <div class="field is-grouped">
      <div class="control">
        <button type="submit" class="button is-primary">
          Save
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
