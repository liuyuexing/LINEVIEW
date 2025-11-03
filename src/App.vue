<template>
  <div class="min-h-screen flex flex-col">
    <!-- 只在已登录时显示头部和侧边栏 -->
    <AppHeader v-if="authStore.isLoggedIn" />
    
    <div class="flex flex-1">
      <AppSidebar v-if="authStore.isLoggedIn" />
      <router-view />
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useAuthStore } from './stores/auth'
import AppHeader from './components/layout/AppHeader.vue'
import AppSidebar from './components/layout/AppSidebar.vue'

const authStore = useAuthStore()

onMounted(() => {
  // 初始化认证状态
  authStore.initializeAuth()
})
</script>
