<script setup>
import { computed, ref, watch } from 'vue';
import AppHeader from './components/AppHeader.vue';
import AppSidebar from './components/AppSidebar.vue';
import LoginForm from './components/LoginForm.vue';
import PostDetails from './components/PostDetails.vue';
import PostForm from './components/PostForm.vue';
import PostsList from './components/PostsList.vue';
import { usePosts } from './composables/usePosts';

const STORAGE_KEY = 'user';

const readUser = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY));
  } catch {
    return null;
  }
};

const { posts, loadPosts, resetPosts } = usePosts();
const user = ref(readUser());
const selectedPostId = ref(null);
const isCreating = ref(false);

const selectedPost = computed(
  () => posts.value.find((post) => post.id === selectedPostId.value) ?? null,
);
const isSidebarOpen = computed(
  () => isCreating.value || selectedPost.value !== null,
);

const closeSidebar = () => {
  selectedPostId.value = null;
  isCreating.value = false;
};

const openPost = (id) => {
  selectedPostId.value = id;
  isCreating.value = false;
};

const togglePost = (id) => {
  if (id === selectedPostId.value) {
    closeSidebar();
  } else {
    openPost(id);
  }
};

const openCreateForm = () => {
  selectedPostId.value = null;
  isCreating.value = true;
};

const handleLogin = (loggedInUser) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(loggedInUser));
  user.value = loggedInUser;
};

const handleLogout = () => {
  localStorage.removeItem(STORAGE_KEY);
  user.value = null;
};

watch(
  user,
  (currentUser) => {
    closeSidebar();

    if (currentUser) {
      loadPosts(currentUser.id);
    } else {
      resetPosts();
    }
  },
  { immediate: true },
);
</script>

<template>
  <LoginForm v-if="!user" @login="handleLogin" />

  <template v-else>
    <AppHeader :user="user" @logout="handleLogout" />

    <main class="section">
      <div class="container">
        <div class="tile is-ancestor">
          <PostsList
            :selected-post-id="selectedPostId"
            @toggle="togglePost"
            @create="openCreateForm"
          />

          <AppSidebar :is-open="isSidebarOpen">
            <PostForm
              v-if="isCreating"
              @saved="openPost($event.id)"
              @cancel="closeSidebar"
            />

            <PostDetails
              v-else-if="selectedPost"
              :key="selectedPost.id"
              :post="selectedPost"
            />
          </AppSidebar>
        </div>
      </div>
    </main>
  </template>
</template>
