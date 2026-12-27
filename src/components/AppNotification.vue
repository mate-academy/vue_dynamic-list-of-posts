<script setup>
defineProps({
  type: { type: String, default: 'is-danger' },
});
</script>

<template>
  <div class="notification is-light" :class="type">
    <slot />
  </div>
</template>
