<script setup lang="ts">
</script>

<template>
  <div class="flex flex-col gap-4 p-4 mt-16 w-full">
    <div 
      v-for="i in 5" 
      :key="i"
      class="h-16 rounded-xl animate-pulse w-full max-w-[80%]"
      :class="i % 2 === 0 ? 'ml-auto' : 'mr-auto'"
      style="
        background: #2a2a2a;
        box-shadow: inset 0 2px 4px rgba(0,0,0,0.8);
      "
    ></div>
  </div>
</template>
