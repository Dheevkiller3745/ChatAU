<script setup lang="ts">
import Navbar from './components/Navbar.vue'
import ChatFeed from './components/ChatFeed.vue'
import SkeletonLoader from './components/SkeletonLoader.vue'
import { useAuth } from './composables/useAuth'

const { isLoading, initAuth } = useAuth()

initAuth()
</script>

<template>
  <div class="min-h-screen bg-[#1a1a1a] font-sans overflow-hidden">
    <Navbar />
    
    <main class="max-w-3xl mx-auto w-full pt-16 h-screen">
      <Transition appear mode="out-in">
        <SkeletonLoader v-if="isLoading" />
        <ChatFeed v-else />
      </Transition>
    </main>
  </div>
</template>

<style>
.v-enter-active,
.v-leave-active {
  transition: opacity 0.4s ease, transform 0.4s ease;
}
.v-enter-from, .v-leave-to {
  opacity: 0;
  transform: translateY(10px);
}
</style>
