
<script setup>
import { ref } from 'vue'
import LoginForm from './components/LoginForm.vue'
import RegisterForm from './components/RegisterForm.vue'
import PostsList from './components/PostsList.vue'
import { createData } from './api'

function getSavedUser() {
  try {
    const savedUser = localStorage.getItem('user')

    return savedUser ? JSON.parse(savedUser) : null
  } catch {
    localStorage.removeItem('user')
    return null
  }
}

const currentUser = ref(getSavedUser())

const currentEmail = ref('')
const showRegisterForm = ref(false)
const registrationError = ref('')

function handleUserNotFound(email) {
  currentEmail.value = email
  showRegisterForm.value = true
}

function handleUserFound(user) {
  currentUser.value = user
  localStorage.setItem('user', JSON.stringify(user))
}

async function handleRegister(userData) {
  registrationError.value = ''

  try {
    const user = await createData('/users', userData)

    currentUser.value = user
    localStorage.setItem('user', JSON.stringify(user))
  } catch (error) {
    registrationError.value =
      'Registration failed. Please try again.'

    console.error(error)
  }
}

function handleLogout() {
  localStorage.removeItem('user')
  currentUser.value = null
  showRegisterForm.value = false
  currentEmail.value = ''
}
</script>

<template>
  <div v-if="currentUser">
    <header class="navbar is-dark">
      <div class="navbar-brand">
        <div class="navbar-item has-text-weight-bold">
          Vue List Of Posts
        </div>
      </div>

      <div class="navbar-end">
        <div class="navbar-item">
          User: {{ currentUser.name }}
        </div>

        <div class="navbar-item">
          <button
            class="button is-danger is-small"
            @click="handleLogout"
          >
            Logout
          </button>
        </div>
      </div>
    </header>

    <PostsList :user-id="Number(currentUser.id)" />
  </div>

  <RegisterForm
    v-else-if="showRegisterForm"
    :email="currentEmail"
    @register="handleRegister"
  />

  <LoginForm
    v-else
    @user-not-found="handleUserNotFound"
    @user-found="handleUserFound"
  />

  <div
    v-if="registrationError"
    class="notification is-danger container mt-3"
  >
    {{ registrationError }}
  </div>
</template>
