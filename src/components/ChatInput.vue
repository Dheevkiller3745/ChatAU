<script setup lang="ts">
import { ref } from 'vue'
import EmojiPicker from 'vue3-emoji-picker'
import 'vue3-emoji-picker/css'

const emit = defineEmits<{
  (e: 'send', content: string): void
}>()

const text = ref('')
const showEmojiPicker = ref(false)

const send = () => {
  if (!text.value.trim()) return
  emit('send', text.value)
  text.value = ''
  showEmojiPicker.value = false
}

const onSelectEmoji = (emoji: any) => {
  text.value += emoji.i
}
</script>

<template>
  <div class="fixed bottom-0 left-0 w-full p-4 z-40" style="background-color: rgba(255, 255, 255, 0.05); backdrop-filter: blur(24px); border-top: 1px solid rgba(255, 255, 255, 0.1);">
    <div class="max-w-3xl mx-auto flex gap-3 relative items-end">
      
      <!-- Emoji Picker Popup -->
      <div v-if="showEmojiPicker" class="absolute bottom-16 left-0 z-50" v-motion-pop>
        <EmojiPicker :native="true" @select="onSelectEmoji" theme="dark" />
      </div>

      <button
        @click="showEmojiPicker = !showEmojiPicker"
        v-motion-pop
        aria-label="Toggle emoji picker"
        aria-expanded="false"
        aria-controls="emoji-picker"
        class="h-12 w-12 flex-shrink-0 flex items-center justify-center rounded-xl text-xl transition-colors hover:bg-white/10 shadow-lg"
        style="
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
        "
      >
        😊
      </button>

      <input 
        id="chat-message-input"
        v-model="text"
        @keyup.enter="send"
        type="text" 
        aria-label="Message input"
        placeholder="Type a message or say 'party'..."
        class="flex-1 rounded-xl px-4 h-12 outline-none text-gray-100 transition-all duration-200"
        style="
          background: rgba(0, 0, 0, 0.2);
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: inset 0 2px 4px rgba(0,0,0,0.5);
        "
      />
      <button
        @click="send"
        v-motion-pop
        aria-label="Send message"
        class="h-12 px-6 flex-shrink-0 font-bold text-white rounded-xl shadow-lg transition-transform active:scale-95"
        style="
          background: linear-gradient(135deg, #6366f1, #4f46e5);
          border: 1px solid rgba(255, 255, 255, 0.2);
        "
      >
        SEND
      </button>
    </div>
  </div>
</template>
