<script setup>
import { ref } from 'vue';
import { createUser, getUserByEmail } from '../api/users';
import { useForm } from '../composables/useForm';
import { email, required } from '../utils/validators';
import InputField from './InputField.vue';

const emit = defineEmits(['login']);

const needsRegistration = ref(false);
const isLoading = ref(false);
const errorMessage = ref('');

const { values, errors, validate, clearError } = useForm(
  { email: '', name: '' },
  {
    email,
    name: (value) =>
      needsRegistration.value ? required('Name')(value) : '',
  },
);

const handleEmailChange = () => {
  clearError('email');
  needsRegistration.value = false;
};

const handleSubmit = async () => {
  if (isLoading.value || !validate()) {
    return;
  }

  isLoading.value = true;
  errorMessage.value = '';

  try {
    if (needsRegistration.value) {
      emit('login', await createUser({ ...values }));

      return;
    }

    const user = await getUserByEmail(values.email);

    if (user) {
      emit('login', user);
    } else {
      needsRegistration.value = true;
    }
  } catch {
    errorMessage.value = 'Something went wrong. Please try again';
  } finally {
    isLoading.value = false;
  }
};
</script>

<template>
  <section class="container is-flex is-justify-content-center">
    <form class="box mt-5" novalidate @submit.prevent="handleSubmit">
      <h1 class="title is-3">
        {{ needsRegistration ? 'You need to register' : 'Log in' }}
      </h1>

      <fieldset :disabled="isLoading">
        <InputField
          v-model="values.email"
          label="Email"
          name="email"
          type="email"
          icon="fa-envelope"
          placeholder="Enter your email"
          :error="errors.email"
          @update:model-value="handleEmailChange"
        />

        <InputField
          v-if="needsRegistration"
          v-model="values.name"
          label="Your Name"
          name="name"
          placeholder="Enter your name"
          :error="errors.name"
          @update:model-value="clearError('name')"
        />
      </fieldset>

      <p v-if="errorMessage" class="help is-danger">{{ errorMessage }}</p>

      <button
        type="submit"
        class="button is-primary mt-4"
        :class="{ 'is-loading': isLoading }"
      >
        {{ needsRegistration ? 'Register' : 'Login' }}
      </button>
    </form>
  </section>
</template>
