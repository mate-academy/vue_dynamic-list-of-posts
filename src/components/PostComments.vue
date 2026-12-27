<script setup>
import { onMounted, ref } from 'vue';
import { deleteComment, getComments } from '../api/comments';
import AppLoader from './AppLoader.vue';
import AppNotification from './AppNotification.vue';
import CommentForm from './CommentForm.vue';
import CommentItem from './CommentItem.vue';

const props = defineProps({
  postId: { type: Number, required: true },
});

const comments = ref([]);
const isLoading = ref(true);
const hasLoadError = ref(false);
const hasDeleteError = ref(false);
const isFormVisible = ref(false);

onMounted(async () => {
  try {
    comments.value = await getComments(props.postId);
  } catch {
    hasLoadError.value = true;
  } finally {
    isLoading.value = false;
  }
});

const handleDelete = async (comment) => {
  hasDeleteError.value = false;
  comments.value = comments.value.filter(({ id }) => id !== comment.id);

  try {
    await deleteComment(comment.id);
  } catch {
    hasDeleteError.value = true;
    comments.value = [...comments.value, comment].sort((a, b) => a.id - b.id);
  }
};
</script>

<template>
  <div class="block">
    <AppLoader v-if="isLoading" />

    <AppNotification v-else-if="hasLoadError" data-cy="CommentsError">
      Failed to load comments
    </AppNotification>

    <template v-else>
      <p v-if="comments.length === 0" class="title is-4" data-cy="NoComments">
        No comments yet
      </p>

      <template v-else>
        <p class="title is-4">Comments:</p>

        <CommentItem
          v-for="comment in comments"
          :key="comment.id"
          :comment="comment"
          @delete="handleDelete(comment)"
        />
      </template>

      <AppNotification v-if="hasDeleteError" data-cy="DeleteCommentError">
        Failed to delete the comment. Please try again
      </AppNotification>

      <CommentForm
        v-if="isFormVisible"
        :post-id="postId"
        @added="comments.push($event)"
      />

      <button
        v-else
        type="button"
        class="button is-link"
        @click="isFormVisible = true"
      >
        Write a comment
      </button>
    </template>
  </div>
</template>
