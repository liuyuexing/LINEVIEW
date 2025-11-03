<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
    <div class="max-w-md w-full">
      <div class="bg-white rounded-2xl shadow-xl p-8 text-center">
        <!-- 加载动画 -->
        <div v-if="isLoading" class="mb-6">
          <div class="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
            <svg class="w-8 h-8 text-white animate-spin" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          </div>
          <h2 class="text-xl font-semibold text-gray-900 mb-2">正在处理GitHub认证...</h2>
          <p class="text-gray-600">请稍候，我们正在验证您的身份</p>
        </div>

        <!-- 成功状态 -->
        <div v-else-if="isSuccess" class="mb-6">
          <div class="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
            </svg>
          </div>
          <h2 class="text-xl font-semibold text-gray-900 mb-2">认证成功！</h2>
          <p class="text-gray-600">正在跳转到主页...</p>
        </div>

        <!-- 错误状态 -->
        <div v-else-if="error" class="mb-6">
          <div class="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </div>
          <h2 class="text-xl font-semibold text-gray-900 mb-2">认证失败</h2>
          <p class="text-gray-600 mb-4">{{ error }}</p>
          <button 
            @click="goToLogin"
            class="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            返回登录页
          </button>
        </div>

        <!-- 进度条 -->
        <div v-if="isLoading" class="w-full bg-gray-200 rounded-full h-2 mb-4">
          <div class="bg-blue-600 h-2 rounded-full animate-pulse" style="width: 60%"></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import githubAuthService from '../services/githubAuth'

const router = useRouter()
const authStore = useAuthStore()

const isLoading = ref(true)
const isSuccess = ref(false)
const error = ref(null)

onMounted(async () => {
  try {
    // 检查URL中的授权参数
    const urlParams = new URLSearchParams(window.location.search)
    const code = urlParams.get('code')
    const state = urlParams.get('state')
    
    if (!code || !state) {
      throw new Error('缺少必要的授权参数')
    }
    
    // 处理GitHub授权回调
    const userData = await githubAuthService.handleCallback(code, state)
    
    // 登录用户
    authStore.login(userData, 'mock_token')
    
    // 显示成功状态
    isSuccess.value = true
    isLoading.value = false
    
    // 延迟跳转到主页
    setTimeout(() => {
      router.push('/')
    }, 1500)
    
  } catch (err) {
    console.error('认证回调处理失败:', err)
    error.value = err.message || '认证失败，请重试'
    isLoading.value = false
  }
})

const goToLogin = () => {
  router.push('/login')
}
</script>
