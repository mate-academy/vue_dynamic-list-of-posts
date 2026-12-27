import { client } from './client';

export const getPosts = async (userId) => {
  const { data } = await client.get('/posts', { params: { userId } });

  return data;
};

export const createPost = async (post) => {
  const { data } = await client.post('/posts', post);

  return data;
};

export const updatePost = async (id, fields) => {
  const { data } = await client.patch(`/posts/${id}`, fields);

  return data;
};

export const deletePost = (id) => client.delete(`/posts/${id}`);
