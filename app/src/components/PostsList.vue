
<script setup>
import { onMounted, ref } from 'vue'
import {
  getData,
  createData,
  updateData,
  deleteData,
} from '../api'

import AddPostForm from './AddPostForm.vue'
import EditPostForm from './EditPostForm.vue'
import PostSidebar from './PostSidebar.vue'

const props = defineProps({
  userId: {
    type: Number,
    required: true,
  },
})

const posts = ref([])
const isLoading = ref(true)
const isCreating = ref(false)
const isUpdating = ref(false)
const isDeleting = ref(false)

const showAddForm = ref(false)
const selectedPost = ref(null)
const editingPost = ref(null)

const errorMessage = ref('')
const createError = ref('')
const updateError = ref('')
const deleteError = ref('')

async function loadPosts() {
  isLoading.value = true
  errorMessage.value = ''

  try {
    posts.value = await getData(`/posts?userId=${props.userId}`)
  } catch (error) {
    errorMessage.value = 'Unable to load posts. Please try again.'
    console.error(error)
  } finally {
    isLoading.value = false
  }
}

async function handleCreate(postData) {
  createError.value = ''
  isCreating.value = true

  try {
    const newPost = await createData('/posts', {
      userId: props.userId,
      title: postData.title,
      body: postData.body,
    })

    posts.value.push(newPost)
    showAddForm.value = false
  } catch (error) {
    createError.value = 'Unable to create post. Please try again.'
    console.error(error)
  } finally {
    isCreating.value = false
  }
}

function openPost(post) {
  selectedPost.value = post
}

function closePost() {
  selectedPost.value = null
}

function handleEdit(post) {
  editingPost.value = post
  selectedPost.value = null
  updateError.value = ''
}

async function handleSave(postData) {
  updateError.value = ''
  isUpdating.value = true

  try {
    const updatedPost = await updateData(
      `/posts/${editingPost.value.id}`,
      postData,
    )

    const index = posts.value.findIndex(
      post => post.id === updatedPost.id,
    )

    if (index !== -1) {
      posts.value[index] = updatedPost
    }

    editingPost.value = null
  } catch (error) {
    updateError.value = 'Unable to update post. Please try again.'
    console.error(error)
  } finally {
    isUpdating.value = false
  }
}

async function handleDelete(postId) {
  deleteError.value = ''
  isDeleting.value = true

  try {
    await deleteData(`/posts/${postId}`)

    posts.value = posts.value.filter(post => post.id !== postId)
    selectedPost.value = null
  } catch (error) {
    deleteError.value = 'Unable to delete post. Please try again.'
    console.error(error)
  } finally {
    isDeleting.value = false
  }
}

onMounted(loadPosts)
</script>

<template>
  <section class="container mt-5">
    <div class="is-flex is-justify-content-space-between is-align-items-center mb-4">
      <h1 class="title is-3">Posts</h1>

      <button
        class="button is-primary"
        @click="showAddForm = true"
      >
        Add New Post
      </button>
    </div>

    <AddPostForm
      v-if="showAddForm"
      @create="handleCreate"
      @cancel="showAddForm = false"
    />

    <div v-if="createError" class="notification is-danger">
      {{ createError }}
    </div>

    <div v-if="updateError" class="notification is-danger">
      {{ updateError }}
    </div>

    <div v-if="deleteError" class="notification is-danger">
      {{ deleteError }}
    </div>

    <div v-if="isCreating" class="notification is-info">
      Creating post...
    </div>

    <div v-if="isUpdating || isDeleting" class="notification is-info">
      Please wait...
    </div>

    <div v-if="isLoading" class="has-text-centered p-5">
      <button class="button is-loading is-white">
        Loading
      </button>
    </div>

    <div v-else-if="errorMessage" class="notification is-danger">
      {{ errorMessage }}
    </div>

    <p v-else-if="posts.length === 0" class="has-text-centered p-5">
      No posts yet
    </p>

    <table v-else class="table is-fullwidth is-striped">
      <thead>
        <tr>
          <th>ID</th>
          <th>Title</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="post in posts" :key="post.id">
          <td>{{ post.id }}</td>
          <td>{{ post.title }}</td>
          <td>
            <button
              class="button is-small is-info"
              @click="openPost(post)"
            >
              Open
            </button>
          </td>
        </tr>
      </tbody>
    </table>

    <PostSidebar
      v-if="selectedPost"
      :post="selectedPost"
      @close="closePost"
      @edit="handleEdit"
      @delete="handleDelete"
    />

    <EditPostForm
      v-if="editingPost"
      :post="editingPost"
      @save="handleSave"
      @cancel="editingPost = null"
    />
  </section>
</template>
