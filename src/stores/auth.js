import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  // 状态
  const user = ref(null)
  const isAuthenticated = ref(false)
  const token = ref(null)

  // 计算属性
  const userInfo = computed(() => user.value)
  const isLoggedIn = computed(() => isAuthenticated.value && user.value)
  const userAvatar = computed(() => user.value?.avatar || '')
  const userName = computed(() => user.value?.name || user.value?.username || '用户')

  // 方法
  const setUser = (userData) => {
    user.value = userData
    // 保存到本地存储
    localStorage.setItem('user', JSON.stringify(userData))
  }

  const setAuthenticated = (status) => {
    isAuthenticated.value = status
    localStorage.setItem('isAuthenticated', status.toString())
  }

  const setToken = (authToken) => {
    token.value = authToken
    localStorage.setItem('token', authToken)
  }

  const login = (userData, authToken) => {
    setUser(userData)
    setAuthenticated(true)
    setToken(authToken)
  }

  const logout = () => {
    user.value = null
    isAuthenticated.value = false
    token.value = null
    
    // 清除本地存储
    localStorage.removeItem('user')
    localStorage.removeItem('isAuthenticated')
    localStorage.removeItem('token')
  }

  const initializeAuth = () => {
    // 从本地存储恢复认证状态
    const savedUser = localStorage.getItem('user')
    const savedAuth = localStorage.getItem('isAuthenticated')
    const savedToken = localStorage.getItem('token')

    if (savedUser && savedAuth === 'true') {
      try {
        user.value = JSON.parse(savedUser)
        isAuthenticated.value = true
        token.value = savedToken
      } catch (error) {
        console.error('恢复认证状态失败:', error)
        logout()
      }
    }
  }

  const updateUserProfile = (updates) => {
    if (user.value) {
      user.value = { ...user.value, ...updates }
      localStorage.setItem('user', JSON.stringify(user.value))
    }
  }

  return {
    // 状态
    user,
    isAuthenticated,
    token,
    
    // 计算属性
    userInfo,
    isLoggedIn,
    userAvatar,
    userName,
    
    // 方法
    setUser,
    setAuthenticated,
    setToken,
    login,
    logout,
    initializeAuth,
    updateUserProfile
  }
})
