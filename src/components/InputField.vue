<script setup>
import { useId } from 'vue';

defineProps({
  label: { type: String, required: true },
  name: { type: String, required: true },
  type: { type: String, default: 'text' },
  placeholder: { type: String, default: '' },
  icon: { type: String, default: 'fa-user' },
  error: { type: String, default: '' },
});

const model = defineModel({ type: String, required: true });
const id = useId();
</script>

<template>
  <div class="field">
    <label class="label" :for="id">{{ label }}</label>

    <div class="control has-icons-left has-icons-right">
      <input
        :id="id"
        v-model="model"
        :type="type"
        :name="name"
        :placeholder="placeholder"
        class="input"
        :class="{ 'is-danger': error }"
      />

      <span class="icon is-small is-left">
        <i class="fas" :class="icon"></i>
      </span>

      <span
        v-if="error"
        class="icon is-small is-right has-text-danger"
        data-cy="ErrorIcon"
      >
        <i class="fas fa-exclamation-triangle"></i>
      </span>
    </div>

    <p v-if="error" class="help is-danger" data-cy="ErrorMessage">
      {{ error }}
    </p>
  </div>
</template>
