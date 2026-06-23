<script setup lang="ts">
</script>

<template>
  <div class="flex flex-col items-center justify-center p-8 mt-20 text-center" v-motion-fade>
    <div 
      class="w-24 h-24 mb-6 rounded-3xl flex items-center justify-center shadow-2xl"
      style="
        background: rgba(255, 255, 255, 0.05);
        backdrop-filter: blur(16px);
        border: 1px solid rgba(255, 255, 255, 0.1);
      "
    >
      <svg class="w-10 h-10 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
      </svg>
    </div>
    <h2 class="text-2xl font-bold tracking-tight text-white">Secure Channel Established</h2>
    <p class="mt-3 text-indigo-200/70 max-w-sm">
      You have successfully connected to the mainframe via anonymous proxy. Transmit your first message to begin.
    </p>
  </div>
</template>
