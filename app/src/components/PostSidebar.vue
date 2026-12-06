
<script setup>
import { ref, watch } from 'vue'
import {
  getData,
  createData,
  deleteData,
} from '../api'

import CommentForm from './CommentForm.vue'

const props = defineProps({
  post: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['close', 'edit', 'delete'])

const comments = ref([])
const isLoading = ref(true)
const errorMessage = ref('')

const showCommentForm = ref(false)
const isAddingComment = ref(false)
const addCommentError = ref('')
const deleteCommentError = ref('')

const commentForm = ref(null)

let currentRequest = 0

async function loadComments() {
  const requestId = ++currentRequest

  comments.value = []
  isLoading.value = true
  errorMessage.value = ''

  showCommentForm.value = false
  addCommentError.value = ''
  deleteCommentError.value = ''
  isAddingComment.value = false

  try {
    const loadedComments = await getData(
      `/comments?postId=${props.post.id}`,
    )

    if (requestId === currentRequest) {
      comments.value = loadedComments
    }
  } catch (error) {
    if (requestId === currentRequest) {
      errorMessage.value = 'Unable to load comments.'
      console.error(error)
    }
  } finally {
    if (requestId === currentRequest) {
      isLoading.value = false
    }
  }
}

async function addComment(commentData) {
  addCommentError.value = ''
  isAddingComment.value = true

  try {
    const newComment = await createData('/comments', {
      postId: props.post.id,
      name: commentData.name,
      email: commentData.email,
      body: commentData.body,
    })

    comments.value.push(newComment)
    commentForm.value?.resetBody()
  } catch (error) {
    addCommentError.value = 'Unable to add comment. Please try again.'
    console.error(error)
  } finally {
    isAddingComment.value = false
  }
}

async function deleteComment(comment) {
  deleteCommentError.value = ''

  const index = comments.value.findIndex(
    item => item.id === comment.id,
  )

  if (index === -1) {
    return
  }

  comments.value.splice(index, 1)

  try {
    await deleteData(`/comments/${comment.id}`)
  } catch (error) {
    comments.value.splice(index, 0, comment)
    deleteCommentError.value = 'Unable to delete comment. Please try again.'
    console.error(error)
  }
}

watch(
  () => props.post.id,
  loadComments,
  { immediate: true },
)
</script>

<template>
  <aside class="Sidebar Sidebar--open">
    <div class="Sidebar__content">
      <header class="is-flex is-justify-content-space-between is-align-items-center mb-4">
        <h2 class="title is-4 mb-0">
          Post #{{ post.id }}
        </h2>

        <button
          class="delete"
          aria-label="Close sidebar"
          @click="emit('close')"
        ></button>
      </header>

      <h3 class="title is-4">
        {{ post.title }}
      </h3>

      <p>{{ post.body }}</p>

      <div class="buttons mt-4">
        <button
          class="button is-info"
          @click="emit('edit', post)"
        >
          Edit
        </button>

        <button
          class="button is-danger"
          @click="emit('delete', post.id)"
        >
          Delete
        </button>
      </div>

      <hr />

      <h3 class="title is-5">Comments</h3>

      <div v-if="isLoading" class="has-text-centered p-4">
        <button class="button is-loading is-white">
          Loading
        </button>
      </div>

      <div v-else-if="errorMessage" class="notification is-danger">
        {{ errorMessage }}
      </div>

      <p v-else-if="comments.length === 0">
        No comments yet
      </p>

      <div v-else>
        <article
          v-for="comment in comments"
          :key="comment.id"
          class="box"
        >
          <p class="has-text-weight-bold">
            {{ comment.name }}
          </p>

          <p>{{ comment.email }}</p>
          <p class="mt-2">{{ comment.body }}</p>

          <button
            class="button is-small is-danger mt-3"
            @click="deleteComment(comment)"
          >
            Delete comment
          </button>
        </article>
      </div>

      <div
        v-if="deleteCommentError"
        class="notification is-danger mt-3"
      >
        {{ deleteCommentError }}
      </div>

      <div class="mt-4">
        <button
          v-if="!showCommentForm"
          class="button is-primary"
          @click="showCommentForm = true"
        >
          Write a comment
        </button>

        <CommentForm
          v-else
          ref="commentForm"
          :is-loading="isAddingComment"
          @submit="addComment"
          @cancel="showCommentForm = false"
        />

        <div
          v-if="addCommentError"
          class="notification is-danger mt-3"
        >
          {{ addCommentError }}
        </div>
      </div>

      <button
        class="button mt-4"
        @click="emit('close')"
      >
        Close
      </button>
    </div>
  </aside>
</template>

<style scoped>
.Sidebar {
  position: fixed;
  top: 0;
  right: 0;
  z-index: 40;
  width: min(600px, 100%);
  height: 100vh;
  overflow-y: auto;
  background-color: #fff;
  box-shadow: -4px 0 16px rgb(0 0 0 / 15%);
  transform: translateX(100%);
  transition: transform 0.3s ease;
}

.Sidebar--open {
  transform: translateX(0);
}

.Sidebar__content {
  padding: 24px;
}
</style>
