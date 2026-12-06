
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

const selectedPost = ref(null)
const editingPost = ref(null)
const sidebarMode = ref('')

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

function openCreateSidebar() {
  selectedPost.value = null
  editingPost.value = null
  sidebarMode.value = 'create'
  createError.value = ''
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
    editingPost.value = null
    selectedPost.value = newPost
    sidebarMode.value = 'details'
  } catch (error) {
    createError.value = 'Unable to create post. Please try again.'
    console.error(error)
  } finally {
    isCreating.value = false
  }
}

function openPost(post) {
  editingPost.value = null
  selectedPost.value = post
  sidebarMode.value = 'details'
}

function closeSidebar() {
  selectedPost.value = null
  editingPost.value = null
  sidebarMode.value = ''
}

function handleEdit(post) {
  editingPost.value = post
  selectedPost.value = null
  sidebarMode.value = 'edit'
  updateError.value = ''
}

async function handleSave(postData) {
  if (!editingPost.value) {
    return
  }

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
    selectedPost.value = updatedPost
    sidebarMode.value = 'details'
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
    closeSidebar()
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
        @click="openCreateSidebar"
      >
        Create new post
      </button>
    </div>

    <div v-if="createError" class="notification is-danger">
      {{ createError }}
    </div>

    <div v-if="updateError" class="notification is-danger">
      {{ updateError }}
    </div>

    <div v-if="deleteError" class="notification is-danger">
      {{ deleteError }}
    </div>

    <div v-if="isCreating || isUpdating || isDeleting" class="notification is-info">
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

    <aside
      v-if="sidebarMode === 'create'"
      class="Sidebar Sidebar--open"
    >
      <div class="Sidebar__content">
        <header class="is-flex is-justify-content-space-between mb-4">
          <h2 class="title is-4">New post</h2>
          <button
            class="delete"
            aria-label="Close sidebar"
            @click="closeSidebar"
          ></button>
        </header>

        <AddPostForm
          @create="handleCreate"
          @cancel="closeSidebar"
        />
      </div>
    </aside>

    <PostSidebar
      v-if="sidebarMode === 'details' && selectedPost"
      :post="selectedPost"
      @close="closeSidebar"
      @edit="handleEdit"
      @delete="handleDelete"
    />

    <aside
      v-if="sidebarMode === 'edit' && editingPost"
      class="Sidebar Sidebar--open"
    >
      <div class="Sidebar__content">
        <header class="is-flex is-justify-content-space-between mb-4">
          <h2 class="title is-4">Edit post</h2>
          <button
            class="delete"
            aria-label="Close sidebar"
            @click="closeSidebar"
          ></button>
        </header>

        <EditPostForm
          :post="editingPost"
          @save="handleSave"
          @cancel="openPost(editingPost)"
        />
      </div>
    </aside>
  </section>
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
