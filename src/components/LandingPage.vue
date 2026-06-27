<script setup lang="ts">
import { ref } from 'vue'

const emit = defineEmits(['enter'])
const isHovering = ref(false)

const handleEnter = () => {
  emit('enter')
}

// Generate some random floating particles
const particles = ref(Array.from({ length: 30 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 4 + 2,
  duration: Math.random() * 10 + 15,
  delay: Math.random() * -20,
})))
</script>

<template>
  <div class="relative w-full h-screen overflow-hidden bg-[#050505] text-white flex flex-col items-center justify-center">
    <!-- Ambient Background Elements -->
    <div class="absolute inset-0 z-0 overflow-hidden pointer-events-none">
      <div class="absolute top-1/4 left-1/4 w-[40rem] h-[40rem] bg-indigo-600/20 rounded-full mix-blend-screen filter blur-[120px] animate-blob"></div>
      <div class="absolute top-1/3 right-1/4 w-[40rem] h-[40rem] bg-purple-600/20 rounded-full mix-blend-screen filter blur-[120px] animate-blob animation-delay-2000"></div>
      <div class="absolute -bottom-32 left-1/2 w-[40rem] h-[40rem] bg-pink-600/20 rounded-full mix-blend-screen filter blur-[120px] animate-blob animation-delay-4000"></div>
    </div>

    <!-- Particles -->
    <div v-for="p in particles" :key="p.id" 
         class="absolute rounded-full bg-white/20 z-0 animate-float pointer-events-none"
         :style="{
           left: `${p.x}%`,
           top: `${p.y}%`,
           width: `${p.size}px`,
           height: `${p.size}px`,
           animationDuration: `${p.duration}s`,
           animationDelay: `${p.delay}s`
         }">
    </div>

    <!-- Main Content -->
    <div class="relative z-10 flex flex-col items-center text-center p-12 backdrop-blur-md rounded-3xl border border-white/5 bg-white/[0.02] shadow-2xl transition-all duration-1000 transform hover:scale-[1.02]">
      
      <!-- Glowing Logo Text -->
      <h1 class="text-7xl md:text-9xl font-black tracking-tighter mb-4 text-transparent bg-clip-text bg-gradient-to-br from-indigo-300 via-purple-300 to-pink-300 drop-shadow-[0_0_25px_rgba(168,85,247,0.4)] relative">
        chatAU
      </h1>
      
      <p class="text-lg md:text-xl text-gray-400 font-light max-w-md mb-12 tracking-wide">
        Secure & Translucent Real-Time Communication.
      </p>

      <button 
        @click="handleEnter"
        @mouseenter="isHovering = true"
        @mouseleave="isHovering = false"
        class="group relative px-10 py-5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-all duration-500 overflow-hidden cursor-pointer shadow-[0_0_40px_rgba(255,255,255,0.05)] hover:shadow-[0_0_40px_rgba(168,85,247,0.3)]"
      >
        <!-- Button background glowing effect on hover -->
        <div class="absolute inset-0 bg-gradient-to-r from-indigo-500/40 via-purple-500/40 to-pink-500/40 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-md pointer-events-none"></div>
        
        <!-- Moving shimmer effect -->
        <div class="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div class="w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:animate-shimmer"></div>
        </div>
        
        <span class="relative z-10 flex items-center gap-3 text-lg font-medium tracking-[0.2em] text-white/80 group-hover:text-white transition-colors">
          ENTER COMMS
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 transform group-hover:translate-x-2 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </span>
      </button>
    </div>
  </div>
</template>

<style scoped>
@keyframes blob {
  0% { transform: translate(0px, 0px) scale(1); }
  33% { transform: translate(40px, -60px) scale(1.1); }
  66% { transform: translate(-30px, 30px) scale(0.9); }
  100% { transform: translate(0px, 0px) scale(1); }
}

.animate-blob {
  animation: blob 12s infinite cubic-bezier(0.4, 0, 0.2, 1);
}

.animation-delay-2000 {
  animation-delay: 2s;
}

.animation-delay-4000 {
  animation-delay: 4s;
}

@keyframes float {
  0% { transform: translateY(0) translateX(0) scale(1); opacity: 0; }
  10% { opacity: 0.8; }
  90% { opacity: 0.8; }
  100% { transform: translateY(-100vh) translateX(30px) scale(0); opacity: 0; }
}

.animate-float {
  animation: float linear infinite;
}

@keyframes shimmer {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}

.group-hover\:animate-shimmer:hover {
  animation: shimmer 2s infinite linear;
}
</style>
