import { ref, onMounted, onUnmounted } from 'vue'
import { supabase } from '../lib/supabaseClient'
import { useAuth } from './useAuth'
import confetti from 'canvas-confetti'
import DOMPurify from 'dompurify'
import debounce from 'lodash.debounce'

export interface Message {
  id: string
  room_id: string
  user_id: string
  content: string
  created_at: string
}

const messages = ref<Message[]>([])
const isLoading = ref(true)

const LOCAL_STORAGE_KEY = 'chatau_local_messages'

export function useChat() {
  const { user, isLocalMode } = useAuth()
  const currentRoomId = '00000000-0000-0000-0000-000000000000'

  const fetchMessages = async () => {
    if (isLocalMode.value) {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY)
      if (saved) {
        messages.value = JSON.parse(saved)
      }
      isLoading.value = false
      return
    }

    try {
      const { data, error } = await supabase
        .from('messages')
        .select('*')
        .eq('room_id', currentRoomId)
        .order('created_at', { ascending: true })
      
      if (error) throw error
      messages.value = data || []
    } catch (error) {
      console.error('Error fetching messages:', error)
    } finally {
      isLoading.value = false
    }
  }

  const triggerFunIntegrations = (content: string) => {
    const lower = content.toLowerCase()
    if (lower.includes('party') || lower.includes('celebrate') || lower.includes('confetti') || content.includes('🎉')) {
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#6366f1', '#a855f7', '#ec4899']
      })
    }
  }

  const sendMessage = debounce(async (rawContent: string) => {
    // Trim and enforce max length (500 chars)
    let content = rawContent.trim();
    if (!content) return;
    if (content.length > 500) {
      content = content.slice(0, 500);
    }
    // Sanitize to prevent XSS
    content = DOMPurify.sanitize(content, { ALLOWED_TAGS: [], ALLOWED_ATTR: [] });

    triggerFunIntegrations(content);

    if (isLocalMode.value) {
      const newMsg = {
        id: crypto.randomUUID(),
        room_id: currentRoomId,
        user_id: user.value.id,
        content,
        created_at: new Date().toISOString()
      }
      messages.value.push(newMsg)
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(messages.value))
      
      setTimeout(() => {
        const aiMsg = {
          id: crypto.randomUUID(),
          room_id: currentRoomId,
          user_id: 'ai-system-user',
          content: 'Transmission logged. The glassmorphic interface is beautifully refracting the animated mesh gradient.',
          created_at: new Date().toISOString()
        }
        messages.value.push(aiMsg)
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(messages.value))
      }, 1500)
      return
    }

    try {
      const { error } = await supabase
        .from('messages')
        .insert([{
          room_id: currentRoomId,
          user_id: user.value.id,
          content
        }])
      
      if (error) throw error
    } catch (error) {
      console.error('Error sending message:', error)
    }
  }, 300);

  onMounted(() => {
    fetchMessages()

    if (!isLocalMode.value) {
      const subscription = supabase
        .channel('public:messages')
        .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages', filter: `room_id=eq.${currentRoomId}` }, payload => {
          messages.value.push(payload.new as Message)
        })
        .subscribe()

      onUnmounted(() => {
        supabase.removeChannel(subscription)
      })
    }
  })

  return {
    messages,
    isLoading,
    sendMessage
  }
}
