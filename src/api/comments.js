import { client } from './client';

export const getComments = async (postId) => {
  const { data } = await client.get('/comments', { params: { postId } });

  return data;
};

export const createComment = async (comment) => {
  const { data } = await client.post('/comments', comment);

  return data;
};

export const deleteComment = (id) => client.delete(`/comments/${id}`);
