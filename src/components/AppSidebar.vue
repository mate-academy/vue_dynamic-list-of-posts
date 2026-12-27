<script setup>
defineProps({
  isOpen: { type: Boolean, required: true },
});
</script>

<template>
  <div
    class="tile is-parent is-8-desktop Sidebar"
    :class="{ 'Sidebar--open': isOpen }"
    data-cy="Sidebar"
  >
    <div class="tile is-child box is-success">
      <div class="content">
        <slot />
      </div>
    </div>
  </div>
</template>
