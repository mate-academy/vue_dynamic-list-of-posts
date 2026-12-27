<script setup>
defineProps({
  comment: { type: Object, required: true },
});

defineEmits(['delete']);
</script>

<template>
  <article class="message is-small" data-cy="Comment">
    <div class="message-header">
      <a :href="`mailto:${comment.email}`">{{ comment.name }}</a>

      <button
        type="button"
        class="delete is-small"
        aria-label="Delete comment"
        @click="$emit('delete')"
      ></button>
    </div>

    <div class="message-body">{{ comment.body }}</div>
  </article>
</template>
