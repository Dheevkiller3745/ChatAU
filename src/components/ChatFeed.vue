<script setup lang="ts">
import { nextTick, ref, watch } from 'vue'
import ChatBubble from './ChatBubble.vue'
import ChatInput from './ChatInput.vue'
import EmptyState from './EmptyState.vue'
import { useChat } from '../composables/useChat'
import { useAuth } from '../composables/useAuth'

const { messages, sendMessage } = useChat()
const { user } = useAuth()

const feedContainer = ref<HTMLElement | null>(null)

watch(messages, async () => {
  await nextTick()
  if (feedContainer.value) {
    feedContainer.value.scrollTop = feedContainer.value.scrollHeight
  }
}, { deep: true })
</script>

<template>
  <div class="flex flex-col h-[calc(100vh-4rem)]" id="chat-container" role="region" aria-label="Chat Application">
    <div 
      id="chat-feed"
      ref="feedContainer"
      class="flex-1 overflow-y-auto pb-24 pt-4 scroll-smooth hide-scrollbar"
      aria-live="polite"
      aria-atomic="false"
      aria-label="Chat messages feed"
    >
      <EmptyState v-if="messages.length === 0" />
      
      <div v-else class="flex flex-col gap-4 px-2" role="log" aria-label="Message history">
        <ChatBubble 
          v-for="msg in messages" 
          :key="msg.id" 
          :message="msg.content" 
          :isOwn="msg.user_id === user?.id" 
        />
      </div>
    </div>
    
    <ChatInput @send="sendMessage" />
  </div>
</template>

<style scoped>
.hide-scrollbar::-webkit-scrollbar {
  display: none;
}
.hide-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
