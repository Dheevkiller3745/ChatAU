<script setup lang="ts">
import { ref } from 'vue'
import { useAuth } from '../composables/useAuth'

const { login, user } = useAuth()
const email = ref('')
const password = ref('')

const handleTestLogin = () => {
  if (email.value && password.value) {
    login(email.value, password.value)
  }
}
</script>

<template>
  <nav class="fixed top-0 left-0 w-full h-16 z-50 flex items-center justify-between px-6 shadow-lg" style="background-color: rgba(255, 255, 255, 0.05); backdrop-filter: blur(16px); border-bottom: 1px solid rgba(255, 255, 255, 0.1);">
    <h1 class="text-xl font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400 m-0">
      <a href="/" aria-label="ChatAU Home">chatAU</a>
    </h1>
    <div class="flex items-center gap-2" v-if="user?.is_anonymous">
      <input v-model="email" type="email" placeholder="Test Email" class="px-2 py-1 bg-black/30 border border-white/20 rounded text-sm text-white" />
      <input v-model="password" type="password" placeholder="Password" class="px-2 py-1 bg-black/30 border border-white/20 rounded text-sm text-white" />
      <button @click="handleTestLogin" class="px-3 py-1 bg-indigo-500/80 hover:bg-indigo-600 rounded text-sm text-white transition-colors">Test Login</button>
    </div>
    <div v-else-if="user && !user.is_anonymous" class="text-sm text-green-400 flex items-center gap-2">
      <span class="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
      Logged in as {{ user.email }}
    </div>
  </nav>
</template>

