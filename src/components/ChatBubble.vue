<script setup lang="ts">
defineProps<{
  message: string
  isOwn: boolean
}>()
</script>

<template>
  <div
    v-motion-slide-bottom
    class="p-4 rounded-2xl max-w-[80%] text-sm text-gray-50 shadow-xl"
    :class="isOwn ? 'ml-auto rounded-br-sm' : 'mr-auto rounded-bl-sm'"
    :style="{
      background: isOwn ? 'rgba(99, 102, 241, 0.2)' : 'rgba(255, 255, 255, 0.05)',
      backdropFilter: 'blur(16px)',
      border: isOwn ? '1px solid rgba(99, 102, 241, 0.3)' : '1px solid rgba(255, 255, 255, 0.1)',
    }"
  >
    {{ message }}
  </div>
</template>
