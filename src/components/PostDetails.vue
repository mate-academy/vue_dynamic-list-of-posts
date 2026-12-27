<script setup>
import { ref } from 'vue';
import { usePosts } from '../composables/usePosts';
import AppNotification from './AppNotification.vue';
import PostComments from './PostComments.vue';
import PostForm from './PostForm.vue';
import PostPreview from './PostPreview.vue';

const props = defineProps({
  post: { type: Object, required: true },
});

const { removePost } = usePosts();
const isEditing = ref(false);
const isDeleting = ref(false);
const hasDeleteError = ref(false);

const handleDelete = async () => {
  isDeleting.value = true;
  hasDeleteError.value = false;

  try {
    await removePost(props.post.id);
  } catch {
    hasDeleteError.value = true;
  } finally {
    isDeleting.value = false;
  }
};
</script>

<template>
  <PostForm
    v-if="isEditing"
    :post="post"
    @saved="isEditing = false"
    @cancel="isEditing = false"
  />

  <PostPreview
    v-else
    :post="post"
    :is-deleting="isDeleting"
    @edit="isEditing = true"
    @delete="handleDelete"
  />

  <AppNotification v-if="hasDeleteError">
    Failed to delete the post. Please try again
  </AppNotification>

  <PostComments v-show="!isEditing" :post-id="post.id" />
</template>
