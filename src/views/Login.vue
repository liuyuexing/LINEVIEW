<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
    <div class="max-w-md w-full">
      <!-- 登录卡片 -->
      <div class="bg-white rounded-2xl shadow-xl p-8">
        <!-- Logo和标题 -->
        <div class="text-center mb-8">
          <div class="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
          </div>
          <h1 class="text-2xl font-bold text-gray-900 mb-2">测试平台管理系统</h1>
          <p class="text-gray-600">请使用GitHub账号登录以继续使用</p>
          <div class="mt-2 px-3 py-2 bg-blue-50 border border-blue-200 rounded-lg">
            <p class="text-xs text-blue-700">
              <strong>演示模式：</strong>当前使用模拟登录，配置GitHub OAuth后可使用真实GitHub登录
            </p>
          </div>
        </div>

        <!-- 登录按钮 -->
        <div class="space-y-4">
          <button 
            @click="loginWithGitHub"
            :disabled="isLoading"
            class="w-full flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-gray-900 hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-105"
          >
            <svg v-if="!isLoading" class="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
            <svg v-else class="w-5 h-5 mr-3 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            {{ isLoading ? '登录中...' : '使用GitHub登录' }}
          </button>

          <!-- 提示信息 -->
          <div class="text-center">
            <p class="text-sm text-gray-500">
              登录后即可使用所有测试功能
            </p>
          </div>
        </div>

        <!-- 功能特性 -->
        <div class="mt-8 pt-6 border-t border-gray-200">
          <h3 class="text-sm font-medium text-gray-900 mb-3">登录后可享受的功能：</h3>
          <div class="space-y-2">
            <div class="flex items-center text-sm text-gray-600">
              <svg class="w-4 h-4 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
              </svg>
              UI自动化测试管理
            </div>
            <div class="flex items-center text-sm text-gray-600">
              <svg class="w-4 h-4 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
              </svg>
              接口测试与监控
            </div>
            <div class="flex items-center text-sm text-gray-600">
              <svg class="w-4 h-4 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
              </svg>
              性能测试分析
            </div>
            <div class="flex items-center text-sm text-gray-600">
              <svg class="w-4 h-4 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
              </svg>
              测试报告与数据统计
            </div>
          </div>
        </div>
      </div>

      <!-- 底部信息 -->
      <div class="text-center mt-6">
        <p class="text-xs text-gray-500">
          © 2024 测试平台管理系统. 使用GitHub账号登录更安全
        </p>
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

const isLoading = ref(false)

onMounted(() => {
  // 检查URL中是否有GitHub授权回调
  const authData = githubAuthService.checkForAuthCode()
  if (authData) {
    handleGitHubCallback(authData.code, authData.state)
  }
})

const loginWithGitHub = async () => {
  try {
    isLoading.value = true
    
    // 检查是否配置了GitHub Client ID
    if (githubAuthService.clientId === 'your_github_client_id') {
      // 演示模式：使用模拟登录
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      const mockUser = {
        id: '12345',
        username: 'demo_user',
        email: 'demo@example.com',
        avatar: 'https://avatars.githubusercontent.com/u/12345?v=4',
        name: '演示用户',
        loginTime: new Date().toISOString(),
        provider: 'demo'
      }
      
      authStore.login(mockUser, 'demo_token')
      router.push('/')
    } else {
      // 正式模式：重定向到GitHub授权页面
      window.location.href = githubAuthService.getAuthUrl()
    }
    
  } catch (error) {
    console.error('登录失败:', error)
    alert('登录失败，请重试')
    isLoading.value = false
  }
}

const handleGitHubCallback = async (code, state) => {
  try {
    isLoading.value = true
    
    // 处理GitHub授权回调
    const userData = await githubAuthService.handleCallback(code, state)
    
    // 登录用户
    authStore.login(userData, 'mock_token')
    
    // 跳转到主页
    router.push('/')
    
  } catch (error) {
    console.error('GitHub认证失败:', error)
    alert('GitHub认证失败，请重试')
  } finally {
    isLoading.value = false
  }
}
</script>

<style scoped>
/* 自定义动画效果 */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.bg-white {
  animation: fadeInUp 0.6s ease-out;
}
</style>
