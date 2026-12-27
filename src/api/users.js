import { client } from './client';

export const getUserByEmail = async (email) => {
  const { data } = await client.get('/users', { params: { email } });

  return data[0] ?? null;
};

export const createUser = async (user) => {
  const { data } = await client.post('/users', user);

  return data;
};
