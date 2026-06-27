<script setup lang="ts">
import { ref } from 'vue'
import Navbar from './components/Navbar.vue'
import ChatFeed from './components/ChatFeed.vue'
import SkeletonLoader from './components/SkeletonLoader.vue'
import LandingPage from './components/LandingPage.vue'
import { useAuth } from './composables/useAuth'

const { isLoading, initAuth } = useAuth()
const isLanded = ref(false)

const handleEnter = () => {
  isLanded.value = true
  initAuth()
}
</script>

<template>
  <div class="min-h-screen bg-[#0a0a0a] font-sans overflow-hidden">
    <Transition name="page-transition" mode="out-in">
      <LandingPage v-if="!isLanded" @enter="handleEnter" />
      
      <div v-else class="h-screen flex flex-col relative z-10">
        <Navbar />
        
        <main class="max-w-3xl mx-auto w-full pt-16 flex-1 overflow-hidden relative">
          <Transition name="fade-slide" appear mode="out-in">
            <SkeletonLoader v-if="isLoading" />
            <ChatFeed v-else />
          </Transition>
        </main>

        <!-- Ambient Background for Chat App -->
        <div class="absolute inset-0 z-[-1] overflow-hidden pointer-events-none opacity-30">
          <div class="absolute -top-[20%] -left-[10%] w-[60%] h-[60%] bg-indigo-900/30 rounded-full filter blur-[150px]"></div>
          <div class="absolute -bottom-[20%] -right-[10%] w-[60%] h-[60%] bg-purple-900/30 rounded-full filter blur-[150px]"></div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<style>
/* Page Transition (Landing to App) */
.page-transition-enter-active,
.page-transition-leave-active {
  transition: opacity 1.5s cubic-bezier(0.4, 0, 0.2, 1), transform 1.5s cubic-bezier(0.4, 0, 0.2, 1), filter 1.5s cubic-bezier(0.4, 0, 0.2, 1);
}
.page-transition-enter-from {
  opacity: 0;
  transform: scale(1.05) translateY(30px);
  filter: blur(15px);
}
.page-transition-leave-to {
  opacity: 0;
  transform: scale(0.95) translateY(-30px);
  filter: blur(15px);
}

/* Internal Fade-Slide (Skeleton to ChatFeed) */
.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: opacity 0.6s ease, transform 0.6s ease;
}
.fade-slide-enter-from, .fade-slide-leave-to {
  opacity: 0;
  transform: translateY(20px);
}
</style>
