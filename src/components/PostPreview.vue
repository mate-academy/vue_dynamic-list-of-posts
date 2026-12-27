<script setup>
defineProps({
  post: { type: Object, required: true },
  isDeleting: { type: Boolean, default: false },
});

defineEmits(['edit', 'delete']);
</script>

<template>
  <div class="block" data-cy="PostPreview">
    <div
      class="is-flex is-justify-content-space-between is-align-items-center"
    >
      <h2>#{{ post.id }}: {{ post.title }}</h2>

      <div class="is-flex">
        <button
          type="button"
          class="button is-white is-small"
          aria-label="Edit post"
          :disabled="isDeleting"
          @click="$emit('edit')"
        >
          <span class="icon is-small">
            <i class="fas fa-pen-to-square"></i>
          </span>
        </button>

        <button
          type="button"
          class="button is-white is-small has-text-danger ml-2"
          :class="{ 'is-loading': isDeleting }"
          aria-label="Delete post"
          :disabled="isDeleting"
          @click="$emit('delete')"
        >
          <span class="icon is-small">
            <i class="fas fa-trash"></i>
          </span>
        </button>
      </div>
    </div>

    <p data-cy="PostBody">{{ post.body }}</p>
  </div>
</template>
