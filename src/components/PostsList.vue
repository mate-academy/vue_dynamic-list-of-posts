<script setup>
import { usePosts } from '../composables/usePosts';
import AppLoader from './AppLoader.vue';
import AppNotification from './AppNotification.vue';

defineProps({
  selectedPostId: { type: Number, default: null },
});

defineEmits(['toggle', 'create']);

const { posts, isLoading, hasError } = usePosts();
</script>

<template>
  <div class="tile is-parent">
    <div class="tile is-child box is-success">
      <div class="block is-flex is-justify-content-space-between">
        <p class="title">Posts</p>

        <button type="button" class="button is-link" @click="$emit('create')">
          Create new post
        </button>
      </div>

      <AppLoader v-if="isLoading" />

      <AppNotification v-else-if="hasError" data-cy="PostsError">
        Failed to load posts
      </AppNotification>

      <AppNotification
        v-else-if="posts.length === 0"
        type="is-warning"
        data-cy="NoPosts"
      >
        No posts yet
      </AppNotification>

      <table
        v-else
        class="table is-fullwidth is-striped is-hoverable is-narrow"
      >
        <thead>
          <tr class="has-background-link-light">
            <th>ID</th>
            <th>Title</th>
            <th class="has-text-right">Actions</th>
          </tr>
        </thead>

        <tbody>
          <tr v-for="post in posts" :key="post.id" data-cy="Post">
            <td>{{ post.id }}</td>
            <td>{{ post.title }}</td>
            <td class="has-text-right is-vcentered">
              <button
                type="button"
                class="button is-link"
                :class="{ 'is-light': post.id !== selectedPostId }"
                @click="$emit('toggle', post.id)"
              >
                {{ post.id === selectedPostId ? 'Close' : 'Open' }}
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
