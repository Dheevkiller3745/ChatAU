<script setup lang="ts">
defineProps<{
  label: string
}>()
</script>

<template>
  <button
    class="relative overflow-hidden font-semibold text-gray-200 rounded-lg px-6 py-2 transition-transform duration-100 ease-in-out active:translate-y-[2px]"
    style="
      background: linear-gradient(to bottom, #4b4b4b, #111111);
      box-shadow: 
        inset 0 2px 3px rgba(255, 255, 255, 0.3),
        inset 0 -2px 3px rgba(0, 0, 0, 0.5),
        0 4px 6px rgba(0, 0, 0, 0.4);
    "
  >
    {{ label }}
  </button>
</template>
