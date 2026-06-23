import { ref } from 'vue'
import { supabase } from '../lib/supabaseClient'

const user = ref<any>(null)
const isLoading = ref(true)
const isLocalMode = ref(false)

export function useAuth() {
  const initAuth = async () => {
    isLoading.value = true
    
    // Check if Supabase is configured
    if (!import.meta.env.VITE_SUPABASE_URL || !import.meta.env.VITE_SUPABASE_ANON_KEY) {
      console.warn('Running in Local Mock Mode: Supabase credentials not found.')
      isLocalMode.value = true
      user.value = { id: crypto.randomUUID(), is_anonymous: true }
      setTimeout(() => { isLoading.value = false }, 1000) // fake delay for effect
      return
    }

    try {
      const { data: sessionData } = await supabase.auth.getSession()
      if (sessionData.session) {
        user.value = sessionData.session.user
      } else {
        const { data, error } = await supabase.auth.signInAnonymously()
        if (error) throw error
        user.value = data.user
      }
    } catch (error) {
      console.error('Authentication Error:', error)
      isLocalMode.value = true
      user.value = { id: crypto.randomUUID(), is_anonymous: true }
    } finally {
      isLoading.value = false
    }
  }

  return {
    user,
    isLoading,
    isLocalMode,
    initAuth,
    login: async (email: string, password: string) => {
      try {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password })
        if (error) throw error
        user.value = data.user
        alert('Login successful!')
      } catch (error: any) {
        alert('Login failed: ' + error.message)
      }
    }
  }
}
