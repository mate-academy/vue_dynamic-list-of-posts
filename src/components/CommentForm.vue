<script setup>
import { ref } from 'vue';
import { createComment } from '../api/comments';
import { useForm } from '../composables/useForm';
import { email, required } from '../utils/validators';
import AppNotification from './AppNotification.vue';
import InputField from './InputField.vue';
import TextAreaField from './TextAreaField.vue';

const props = defineProps({
  postId: { type: Number, required: true },
});

const emit = defineEmits(['added']);

const isLoading = ref(false);
const hasError = ref(false);

const { values, errors, validate, clearError, clearErrors } = useForm(
  { name: '', email: '', body: '' },
  { name: required('Name'), email, body: required('Comment text') },
);

const handleSubmit = async () => {
  if (isLoading.value || !validate()) {
    return;
  }

  isLoading.value = true;
  hasError.value = false;

  try {
    emit('added', await createComment({ ...values, postId: props.postId }));
    values.body = '';
  } catch {
    hasError.value = true;
  } finally {
    isLoading.value = false;
  }
};

const handleClear = () => {
  Object.assign(values, { name: '', email: '', body: '' });
  clearErrors();
  hasError.value = false;
};
</script>

<template>
  <form
    novalidate
    data-cy="CommentForm"
    @submit.prevent="handleSubmit"
    @reset.prevent="handleClear"
  >
    <fieldset :disabled="isLoading">
      <InputField
        v-model="values.name"
        label="Author Name"
        name="name"
        placeholder="Name Surname"
        :error="errors.name"
        @update:model-value="clearError('name')"
      />

      <InputField
        v-model="values.email"
        label="Author Email"
        name="email"
        type="email"
        icon="fa-envelope"
        placeholder="email@test.com"
        :error="errors.email"
        @update:model-value="clearError('email')"
      />

      <TextAreaField
        v-model="values.body"
        label="Comment Text"
        name="body"
        placeholder="Type comment here"
        :error="errors.body"
        @update:model-value="clearError('body')"
      />
    </fieldset>

    <AppNotification v-if="hasError" class="mt-4">
      Failed to add the comment. Please try again
    </AppNotification>

    <div class="field is-grouped mt-4">
      <div class="control">
        <button
          type="submit"
          class="button is-link"
          :class="{ 'is-loading': isLoading }"
        >
          Add
        </button>
      </div>

      <div class="control">
        <button
          type="reset"
          class="button is-link is-light"
          :disabled="isLoading"
        >
          Clear
        </button>
      </div>
    </div>
  </form>
</template>
