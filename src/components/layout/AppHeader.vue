<template>
  <header class="bg-white shadow-sm py-4 px-6 flex justify-between items-center">
    <h1 class="text-xl font-bold text-[20px]">测试平台管理系统</h1>
    
    <!-- 用户信息区域 -->
    <div class="flex items-center space-x-4">
      <!-- 用户信息 -->
      <div class="flex items-center space-x-3 group relative">
        <div class="text-right">
          <div class="text-sm font-medium text-gray-900">{{ authStore.userName }}</div>
          <div class="text-xs text-gray-500">{{ authStore.userInfo?.email }}</div>
        </div>
        <img 
          :src="authStore.userAvatar || 'https://avatars.githubusercontent.com/u/12345?v=4'" 
          :alt="authStore.userName"
          class="w-8 h-8 rounded-full border-2 border-gray-200 hover:border-blue-500 transition-colors cursor-pointer"
          @click="showUserMenu = !showUserMenu"
        >
        
        <!-- 用户菜单 -->
        <div v-if="showUserMenu" class="absolute top-full right-0 mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-200 py-1 z-50">
          <div class="px-4 py-2 border-b border-gray-100">
            <div class="text-sm font-medium text-gray-900">{{ authStore.userName }}</div>
            <div class="text-xs text-gray-500">{{ authStore.userInfo?.email }}</div>
          </div>
          <button 
            @click="logout"
            class="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center"
          >
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path>
            </svg>
            退出登录
          </button>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../../stores/auth'

const router = useRouter()
const authStore = useAuthStore()
const showUserMenu = ref(false)

const logout = () => {
  authStore.logout()
  showUserMenu.value = false
  router.push('/login')
}

// 点击外部关闭菜单
const closeMenu = (event) => {
  if (!event.target.closest('.group')) {
    showUserMenu.value = false
  }
}

// 监听点击事件
document.addEventListener('click', closeMenu)
</script>
