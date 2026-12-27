<script setup>
import { ref } from 'vue';
import { useForm } from '../composables/useForm';
import { usePosts } from '../composables/usePosts';
import { required } from '../utils/validators';
import AppNotification from './AppNotification.vue';
import InputField from './InputField.vue';
import TextAreaField from './TextAreaField.vue';

const props = defineProps({
  post: { type: Object, default: null },
});

const emit = defineEmits(['saved', 'cancel']);

const { addPost, editPost } = usePosts();
const isLoading = ref(false);
const hasError = ref(false);

const { values, errors, validate, clearError } = useForm(
  { title: props.post?.title ?? '', body: props.post?.body ?? '' },
  { title: required('Title'), body: required('Post text') },
);

const handleSubmit = async () => {
  if (isLoading.value || !validate()) {
    return;
  }

  isLoading.value = true;
  hasError.value = false;

  try {
    const savedPost = props.post
      ? await editPost(props.post.id, { ...values })
      : await addPost({ ...values });

    emit('saved', savedPost);
  } catch {
    hasError.value = true;
  } finally {
    isLoading.value = false;
  }
};
</script>

<template>
  <h2>{{ post ? 'Edit post' : 'Create new post' }}</h2>

  <form novalidate data-cy="PostForm" @submit.prevent="handleSubmit">
    <fieldset :disabled="isLoading">
      <InputField
        v-model="values.title"
        label="Title"
        name="title"
        icon="fa-heading"
        placeholder="Post title"
        :error="errors.title"
        @update:model-value="clearError('title')"
      />

      <TextAreaField
        v-model="values.body"
        label="Text"
        name="body"
        placeholder="Post text"
        :error="errors.body"
        @update:model-value="clearError('body')"
      />
    </fieldset>

    <AppNotification v-if="hasError" class="mt-4">
      Failed to save the post. Please try again
    </AppNotification>

    <div class="field is-grouped mt-4">
      <div class="control">
        <button
          type="submit"
          class="button is-link"
          :class="{ 'is-loading': isLoading }"
        >
          {{ post ? 'Save' : 'Create' }}
        </button>
      </div>

      <div class="control">
        <button
          type="button"
          class="button is-link is-light"
          @click="$emit('cancel')"
        >
          Cancel
        </button>
      </div>
    </div>
  </form>
</template>
