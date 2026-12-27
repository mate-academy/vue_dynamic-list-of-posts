import { ref } from 'vue';
import * as postsApi from '../api/posts';

const posts = ref([]);
const isLoading = ref(false);
const hasError = ref(false);
let currentUserId = null;

const loadPosts = async (userId) => {
  currentUserId = userId;
  posts.value = [];
  hasError.value = false;
  isLoading.value = true;

  try {
    const loadedPosts = await postsApi.getPosts(userId);

    if (userId === currentUserId) {
      posts.value = loadedPosts;
    }
  } catch {
    if (userId === currentUserId) {
      hasError.value = true;
    }
  } finally {
    if (userId === currentUserId) {
      isLoading.value = false;
    }
  }
};

const resetPosts = () => {
  currentUserId = null;
  posts.value = [];
  hasError.value = false;
  isLoading.value = false;
};

const addPost = async (fields) => {
  const userId = currentUserId;
  const post = await postsApi.createPost({ ...fields, userId });

  if (userId === currentUserId) {
    posts.value.push(post);
  }

  return post;
};

const editPost = async (id, fields) => {
  const updatedPost = await postsApi.updatePost(id, fields);

  posts.value = posts.value.map((post) =>
    post.id === id ? updatedPost : post,
  );

  return updatedPost;
};

const removePost = async (id) => {
  await postsApi.deletePost(id);

  posts.value = posts.value.filter((post) => post.id !== id);
};

export const usePosts = () => ({
  posts,
  isLoading,
  hasError,
  loadPosts,
  resetPosts,
  addPost,
  editPost,
  removePost,
});
