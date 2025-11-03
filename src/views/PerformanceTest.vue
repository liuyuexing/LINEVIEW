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
        class="pb-2 px-1 text-[16px] text-gray-500 hover:text-gray-700"
        @click="$router.push('/api-test')"
      >
        接口测试
      </button>
      <button 
        class="tab-active pb-2 px-1 text-[16px]"
        @click="activeTab = 'performance'"
      >
        性能测试
      </button>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
      <!-- 性能指标监控 -->
      <div class="card p-6">
        <h2 class="text-[16px] font-semibold text-primary mb-4">实时性能指标</h2>
        <div class="space-y-4">
          <div v-for="metric in performanceMetrics" :key="metric.name" class="flex justify-between items-center">
            <span class="text-[14px]">{{ metric.name }}</span>
            <div class="flex items-center space-x-2">
              <div class="w-20 bg-gray-200 rounded-full h-2">
                <div 
                  class="h-2 rounded-full transition-all"
                  :style="{ 
                    width: `${metric.percentage}%`, 
                    backgroundColor: getMetricColor(metric.percentage) 
                  }"
                ></div>
              </div>
              <span class="text-[12px] font-medium">{{ metric.value }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 负载测试配置 -->
      <div class="card p-6">
        <h2 class="text-[16px] font-semibold text-primary mb-4">负载测试配置</h2>
        <div class="space-y-4">
          <div>
            <label class="block text-[14px] font-medium mb-2">并发用户数</label>
            <input 
              type="number" 
              v-model="loadConfig.users"
              class="w-full p-2 border border-gray-300 rounded-md"
              placeholder="输入并发用户数"
            >
          </div>
          <div>
            <label class="block text-[14px] font-medium mb-2">测试时长 (秒)</label>
            <input 
              type="number" 
              v-model="loadConfig.duration"
              class="w-full p-2 border border-gray-300 rounded-md"
              placeholder="输入测试时长"
            >
          </div>
          <div>
            <label class="block text-[14px] font-medium mb-2">目标URL</label>
            <input 
              type="text" 
              v-model="loadConfig.url"
              class="w-full p-2 border border-gray-300 rounded-md"
              placeholder="输入测试URL"
            >
          </div>
          <button 
            class="primary-btn w-full"
            :style="{ backgroundColor: isLoadTesting ? '#FA8C16' : '#2C5FDF' }"
            @click="toggleLoadTest"
          >
            {{ isLoadTesting ? '停止测试' : '开始负载测试' }}
          </button>
        </div>
      </div>
    </div>

    <!-- 性能测试结果图表 -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div class="card p-6">
        <h2 class="text-[16px] font-semibold text-primary mb-4">响应时间趋势</h2>
        <div class="chart-container" ref="responseTimeChartRef"></div>
      </div>
      
      <div class="card p-6">
        <h2 class="text-[16px] font-semibold text-primary mb-4">吞吐量统计</h2>
        <div class="chart-container" ref="throughputChartRef"></div>
      </div>
    </div>
  </main>
</template>

<script setup>
import { ref, reactive, onMounted, nextTick } from 'vue'
import * as echarts from 'echarts'

const activeTab = ref('performance')
const responseTimeChartRef = ref(null)
const throughputChartRef = ref(null)
const isLoadTesting = ref(false)

// 性能指标数据
const performanceMetrics = reactive([
  { name: 'CPU使用率', value: '45%', percentage: 45 },
  { name: '内存使用率', value: '68%', percentage: 68 },
  { name: '磁盘I/O', value: '23%', percentage: 23 },
  { name: '网络带宽', value: '81%', percentage: 81 },
  { name: '数据库连接', value: '34%', percentage: 34 }
])

// 负载测试配置
const loadConfig = reactive({
  users: 100,
  duration: 300,
  url: 'https://api.example.com'
})

// 获取指标颜色
const getMetricColor = (percentage) => {
  if (percentage < 50) return '#52C41A'
  if (percentage < 80) return '#FA8C16'
  return '#F5222D'
}

// 切换负载测试状态
const toggleLoadTest = () => {
  isLoadTesting.value = !isLoadTesting.value
}

// 初始化响应时间图表
const initResponseTimeChart = () => {
  if (!responseTimeChartRef.value) return
  
  const chart = echarts.init(responseTimeChartRef.value)
  const option = {
    tooltip: {
      trigger: 'axis'
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: ['00:00', '00:30', '01:00', '01:30', '02:00', '02:30', '03:00']
    },
    yAxis: {
      type: 'value',
      axisLabel: {
        formatter: '{value}ms'
      }
    },
    series: [
      {
        name: '平均响应时间',
        type: 'line',
        smooth: true,
        data: [120, 132, 101, 134, 90, 230, 210],
        lineStyle: {
          color: '#2C5FDF',
          width: 3
        },
        areaStyle: {
          color: 'rgba(44, 95, 223, 0.1)'
        }
      }
    ]
  }
  chart.setOption(option)
  
  window.addEventListener('resize', () => {
    chart.resize()
  })
}

// 初始化吞吐量图表
const initThroughputChart = () => {
  if (!throughputChartRef.value) return
  
  const chart = echarts.init(throughputChartRef.value)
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
      type: 'category',
      data: ['第1分钟', '第2分钟', '第3分钟', '第4分钟', '第5分钟']
    },
    yAxis: {
      type: 'value',
      axisLabel: {
        formatter: '{value}/s'
      }
    },
    series: [
      {
        name: '请求数/秒',
        type: 'bar',
        data: [
          { value: 850, itemStyle: { color: '#52C41A' } },
          { value: 920, itemStyle: { color: '#52C41A' } },
          { value: 750, itemStyle: { color: '#FA8C16' } },
          { value: 680, itemStyle: { color: '#F5222D' } },
          { value: 890, itemStyle: { color: '#52C41A' } }
        ]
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
    initResponseTimeChart()
    initThroughputChart()
  })
})
</script>
