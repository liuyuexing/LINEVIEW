<template>
  <aside class="w-64 bg-white shadow-md py-6">
    <nav>
      <ul class="space-y-2">
        <li>
          <router-link 
            to="/ui-test" 
            class="flex items-center px-6 py-3 text-[16px] font-semibold transition-colors"
            :class="isActive('/ui-test') ? 'text-primary bg-blue-50 border-l-4 border-primary' : 'text-gray-600 hover:bg-gray-50'"
          >
            <Icon icon="mdi:monitor-dashboard" class="mr-3" />
            UI测试
          </router-link>
        </li>
        <li>
          <router-link 
            to="/api-test" 
            class="flex items-center px-6 py-3 text-[16px] transition-colors"
            :class="isActive('/api-test') ? 'text-primary bg-blue-50 border-l-4 border-primary font-semibold' : 'text-gray-600 hover:bg-gray-50'"
          >
            <Icon icon="mdi:api" class="mr-3" />
            接口测试
          </router-link>
        </li>
        <li>
          <router-link 
            to="/performance-test" 
            class="flex items-center px-6 py-3 text-[16px] transition-colors"
            :class="isActive('/performance-test') ? 'text-primary bg-blue-50 border-l-4 border-primary font-semibold' : 'text-gray-600 hover:bg-gray-50'"
          >
            <Icon icon="mdi:speedometer" class="mr-3" />
            性能测试
          </router-link>
        </li>
      </ul>
    </nav>
  </aside>
</template>

<script setup>
import { Icon } from '@iconify/vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const isActive = (path) => {
  return route.path === path
}
</script>
