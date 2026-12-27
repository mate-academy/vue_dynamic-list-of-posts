<script setup>
import { useId } from 'vue';

defineProps({
  label: { type: String, required: true },
  name: { type: String, required: true },
  placeholder: { type: String, default: '' },
  error: { type: String, default: '' },
});

const model = defineModel({ type: String, required: true });
const id = useId();
</script>

<template>
  <div class="field">
    <label class="label" :for="id">{{ label }}</label>

    <div class="control">
      <textarea
        :id="id"
        v-model="model"
        :name="name"
        :placeholder="placeholder"
        class="textarea"
        :class="{ 'is-danger': error }"
      ></textarea>
    </div>

    <p v-if="error" class="help is-danger" data-cy="ErrorMessage">
      {{ error }}
    </p>
  </div>
</template>
