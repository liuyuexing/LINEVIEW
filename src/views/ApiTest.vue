<template>
  <main class="flex-1 p-6">
    <!-- 模块切换标签页 -->
    <div class="flex space-x-8 mb-6 border-b">
      <button 
        class="pb-2 px-1 text-[16px] text-gray-500 hover:text-gray-700"
        @click="$router.push('/ui-test')"
      >
        UI测试
      </button>
      <button 
        class="tab-active pb-2 px-1 text-[16px]"
        @click="activeTab = 'api'"
      >
        接口测试
      </button>
      <button 
        class="pb-2 px-1 text-[16px] text-gray-500 hover:text-gray-700"
        @click="$router.push('/performance-test')"
      >
        性能测试
      </button>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
      <!-- API测试任务列表 -->
      <div class="card lg:col-span-2 p-6">
        <div class="flex justify-between items-center mb-4">
          <h2 class="text-[16px] font-semibold text-primary">API测试任务列表</h2>
          <button 
            @click="showImportModal = true"
            class="flex items-center px-3 py-2 text-[14px] bg-green-500 text-white rounded-md hover:bg-green-600 transition-colors"
          >
            <Icon icon="mdi:import" class="mr-2" />
            导入接口
          </button>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead>
              <tr class="text-left text-[14px] text-gray-500 border-b">
                <th class="pb-3">接口名称</th>
                <th class="pb-3">响应时间</th>
                <th class="pb-3">状态</th>
                <th class="pb-3">操作</th>
              </tr>
            </thead>
            <tbody>
              <tr 
                v-for="api in apiTests" 
                :key="api.id" 
                class="table-row text-[14px] border-b hover:bg-gray-50"
              >
                <td class="py-3">{{ api.name }}</td>
                <td class="py-3">{{ api.responseTime }}ms</td>
                <td class="py-3">
                  <span 
                    class="status-badge relative group cursor-help"
                    :class="api.status === 'success' ? 'success-badge' : api.status === 'warning' ? 'warning-badge' : 'error-badge'"
                    :title="getApiStatusTooltip(api.status, api.responseTime)"
                  >
                    {{ api.status === 'success' ? '✓' : api.status === 'warning' ? '!' : '✗' }}
                    <!-- Tooltip -->
                    <div class="tooltip">
                      {{ getApiStatusTooltip(api.status, api.responseTime) }}
                    </div>
                  </span>
                </td>
                <td class="py-3">
                  <button 
                    class="primary-btn"
                    :style="{ backgroundColor: api.isRunning ? '#FA8C16' : '#2C5FDF' }"
                    @click="toggleApiTest(api)"
                  >
                    {{ api.isRunning ? '停止' : '测试' }}
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- API响应时间统计 -->
      <div class="card p-6">
        <h2 class="text-[16px] font-semibold text-primary mb-4">响应时间统计</h2>
        <div class="chart-container" ref="apiChartRef"></div>
      </div>
    </div>

    <!-- API测试配置区域 -->
    <div class="card p-6">
      <h2 class="text-[16px] font-semibold text-primary mb-4">接口测试配置</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label class="block text-[14px] font-medium mb-2">接口地址</label>
          <input 
            type="text" 
            v-model="testConfig.url"
            class="w-full p-2 border border-gray-300 rounded-md"
            placeholder="输入API接口地址"
          >
        </div>
        <div>
          <label class="block text-[14px] font-medium mb-2">请求方法</label>
          <select 
            v-model="testConfig.method"
            class="w-full p-2 border border-gray-300 rounded-md"
          >
            <option value="GET">GET</option>
            <option value="POST">POST</option>
            <option value="PUT">PUT</option>
            <option value="DELETE">DELETE</option>
          </select>
        </div>
      </div>
      <div class="mt-4">
        <button class="primary-btn">添加测试</button>
      </div>
    </div>

    <!-- 导入接口模态窗口 -->
    <ImportApiModal 
      :is-visible="showImportModal"
      @close="showImportModal = false"
      @import="handleImportApis"
    />
  </main>
</template>

<script setup>
import { ref, reactive, onMounted, nextTick } from 'vue'
import { Icon } from '@iconify/vue'
import * as echarts from 'echarts'
import ImportApiModal from '@/components/ImportApiModal.vue'

const activeTab = ref('api')
const apiChartRef = ref(null)
const showImportModal = ref(false)

// API测试数据
const apiTests = reactive([
  { id: 1, name: '用户登录接口', responseTime: 120, status: 'success', isRunning: false },
  { id: 2, name: '获取用户信息', responseTime: 80, status: 'success', isRunning: false },
  { id: 3, name: '商品列表接口', responseTime: 350, status: 'warning', isRunning: false },
  { id: 4, name: '订单创建接口', responseTime: 1200, status: 'error', isRunning: false },
  { id: 5, name: '支付处理接口', responseTime: 90, status: 'success', isRunning: false }
])

// 测试配置
const testConfig = reactive({
  url: '',
  method: 'GET'
})

// 获取API状态提示文字
const getApiStatusTooltip = (status, responseTime) => {
  switch (status) {
    case 'success':
      if (responseTime < 200) {
        return `通过 - 响应时间: ${responseTime}ms (优秀)`
      } else if (responseTime < 500) {
        return `通过 - 响应时间: ${responseTime}ms (良好)`
      } else {
        return `通过 - 响应时间: ${responseTime}ms (偏慢)`
      }
    case 'warning':
      return `警告 - 响应时间: ${responseTime}ms (超时或响应异常)`
    case 'error':
      return `失败 - 响应时间: ${responseTime}ms (请求失败或错误)`
    default:
      return `未知状态 - 响应时间: ${responseTime}ms`
  }
}

// 切换API测试状态
const toggleApiTest = (api) => {
  api.isRunning = !api.isRunning
}

// 处理导入接口
const handleImportApis = (importedApis) => {
  // 将导入的接口转换为测试格式
  importedApis.forEach((api, index) => {
    const newApiTest = {
      id: apiTests.length + index + 1,
      name: api.name,
      method: api.method,
      url: api.url,
      headers: api.headers,
      body: api.body,
      expectedStatus: api.expectedStatus || 200,
      responseTime: Math.floor(Math.random() * 1000) + 50, // 随机生成50-1050ms
      status: Math.random() > 0.2 ? 'success' : (Math.random() > 0.5 ? 'warning' : 'error'), // 随机状态
      isRunning: false,
      timeout: api.timeout || 5000
    }
    apiTests.push(newApiTest)
  })
  
  // 显示成功消息
  showSuccessMessage(`成功导入 ${importedApis.length} 个接口测试`)
  
  // 更新图表
  nextTick(() => {
    initApiChart()
  })
}

// 显示成功消息
const showSuccessMessage = (message) => {
  const toast = document.createElement('div')
  toast.className = 'fixed top-4 right-4 bg-green-500 text-white px-4 py-2 rounded-md shadow-lg z-50 transition-all duration-300'
  toast.textContent = message
  document.body.appendChild(toast)
  
  setTimeout(() => {
    toast.style.opacity = '0'
    setTimeout(() => {
      document.body.removeChild(toast)
    }, 300)
  }, 3000)
}

// 初始化API响应时间图表
const initApiChart = () => {
  if (!apiChartRef.value) return
  
  const chart = echarts.init(apiChartRef.value)
  const option = {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      }
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: {
      type: 'value',
      axisLabel: {
        formatter: '{value}ms'
      }
    },
    yAxis: {
      type: 'category',
      data: apiTests.map(api => api.name.slice(0, 8) + '...')
    },
    series: [
      {
        name: '响应时间',
        type: 'bar',
        data: apiTests.map(api => ({
          value: api.responseTime,
          itemStyle: {
            color: api.responseTime < 200 ? '#52C41A' : api.responseTime < 500 ? '#FA8C16' : '#F5222D'
          }
        }))
      }
    ]
  }
  chart.setOption(option)
  
  window.addEventListener('resize', () => {
    chart.resize()
  })
}

onMounted(() => {
  nextTick(() => {
    initApiChart()
  })
})
</script>
