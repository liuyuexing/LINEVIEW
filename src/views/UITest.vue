<template>
  <main class="flex-1 p-6">
    <!-- 模块切换标签页 -->
    <div class="flex space-x-8 mb-6 border-b">
      <button 
        class="tab-active pb-2 px-1 text-[16px]"
        @click="activeTab = 'ui'"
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
        class="pb-2 px-1 text-[16px] text-gray-500 hover:text-gray-700"
        @click="$router.push('/performance-test')"
      >
        性能测试
      </button>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
      <!-- 任务执行列表 -->
      <div class="card lg:col-span-2 p-6">
        <div class="flex justify-between items-center mb-4">
          <h2 class="text-[16px] font-semibold text-primary">测试任务列表</h2>
          <button 
            @click="showImportModal = true"
            class="flex items-center px-3 py-2 text-[14px] bg-green-500 text-white rounded-md hover:bg-green-600 transition-colors"
          >
            <Icon icon="mdi:import" class="mr-2" />
            导入任务
          </button>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead>
              <tr class="text-left text-[14px] text-gray-500 border-b">
                <th class="pb-3">任务名称</th>
                <th class="pb-3">状态</th>
                <th class="pb-3">操作</th>
              </tr>
            </thead>
            <tbody>
              <tr 
                v-for="task in tasks" 
                :key="task.id" 
                class="table-row text-[14px] border-b hover:bg-gray-50"
              >
                <td class="py-3">{{ task.name }}</td>
                <td class="py-3">
                  <span 
                    class="status-badge relative group cursor-help"
                    :class="getBadgeClass(task.status)"
                    :title="getStatusTooltip(task.status)"
                  >
                    {{ task.status }}%
                    <!-- Tooltip -->
                    <div class="tooltip">
                      {{ getStatusTooltip(task.status) }}
                    </div>
                  </span>
                </td>
                <td class="py-3">
                  <button 
                    class="primary-btn"
                    :style="{ backgroundColor: task.isRunning ? '#FA8C16' : '#2C5FDF' }"
                    @click="toggleTask(task)"
                  >
                    {{ task.isRunning ? '暂停' : '执行' }}
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- 实时成功率统计面板 -->
      <div class="card p-6">
        <h2 class="text-[16px] font-semibold text-primary mb-4">实时成功率统计</h2>
        <div class="chart-container" ref="successRateChartRef"></div>
      </div>
    </div>

    <!-- 测试报告详情展示区 -->
    <div class="card p-6">
      <h2 class="text-[16px] font-semibold text-primary mb-4">测试报告详情</h2>
      
      <div 
        v-for="report in reports" 
        :key="report.id"
        class="report-item mb-4"
        :class="{ 'report-expanded': report.expanded }"
      >
        <div 
          class="flex justify-between items-center cursor-pointer py-3 border-b"
          @click="toggleReport(report)"
        >
          <h3 class="text-[14px] font-medium">{{ report.title }}</h3>
          <Icon 
            :icon="report.expanded ? 'mdi:chevron-up' : 'mdi:chevron-down'" 
            class="text-gray-500" 
          />
        </div>
        <div class="report-content mt-4">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="chart-container" :ref="el => { if (el) reportChartRefs[report.id] = el }"></div>
            <div>
              <h4 class="text-[14px] font-medium mb-3">测试结果摘要</h4>
              <ul class="space-y-2 text-[14px]">
                <li class="flex justify-between">
                  <span>测试用例总数</span>
                  <span>{{ report.summary.total }}</span>
                </li>
                <li class="flex justify-between">
                  <span>通过用例</span>
                  <span class="text-success">{{ report.summary.passed }}</span>
                </li>
                <li class="flex justify-between">
                  <span>失败用例</span>
                  <span class="text-error">{{ report.summary.failed }}</span>
                </li>
                <li class="flex justify-between">
                  <span>成功率</span>
                  <span class="font-medium">{{ report.summary.successRate }}%</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 导入任务模态窗口 -->
    <ImportTaskModal 
      :is-visible="showImportModal"
      @close="showImportModal = false"
      @import="handleImportTasks"
    />
  </main>
</template>

<script setup>
import { ref, reactive, onMounted, nextTick } from 'vue'
import { Icon } from '@iconify/vue'
import * as echarts from 'echarts'
import ImportTaskModal from '@/components/ImportTaskModal.vue'

const activeTab = ref('ui')
const successRateChartRef = ref(null)
const reportChartRefs = reactive({})
const showImportModal = ref(false)

// 测试任务数据
const tasks = reactive([
  { id: 1, name: '登录页面UI测试', status: 98, isRunning: false },
  { id: 2, name: '购物车流程测试', status: 85, isRunning: false },
  { id: 3, name: '支付页面测试', status: 72, isRunning: false },
  { id: 4, name: '用户中心测试', status: 96, isRunning: false },
  { id: 5, name: '搜索功能测试', status: 94, isRunning: false }
])

// 测试报告数据
const reports = reactive([
  {
    id: 1,
    title: '登录页面测试报告 - 2023-10-15',
    expanded: true,
    summary: {
      total: 128,
      passed: 125,
      failed: 3,
      successRate: 97.66
    }
  },
  {
    id: 2,
    title: '购物车流程测试报告 - 2023-10-14',
    expanded: false,
    summary: {
      total: 95,
      passed: 81,
      failed: 14,
      successRate: 85.26
    }
  }
])

// 获取状态徽章样式
const getBadgeClass = (status) => {
  if (status >= 95) return 'success-badge'
  if (status >= 80) return 'warning-badge'
  return 'error-badge'
}

// 获取状态提示文字
const getStatusTooltip = (status) => {
  if (status >= 95) {
    return `通过率: ${status}% - 测试表现优秀`
  } else if (status >= 80) {
    return `通过率: ${status}% - 测试表现一般，建议优化`
  } else {
    return `通过率: ${status}% - 测试失败较多，需要修复`
  }
}

// 切换任务执行状态
const toggleTask = (task) => {
  task.isRunning = !task.isRunning
}

// 切换报告展开状态
const toggleReport = (report) => {
  report.expanded = !report.expanded
  if (report.expanded) {
    nextTick(() => {
      initReportChart(report.id)
    })
  }
}

// 处理导入任务
const handleImportTasks = (importedTestSuites) => {
  // 将导入的测试套件转换为任务格式
  importedTestSuites.forEach((suite, index) => {
    const newTask = {
      id: tasks.length + index + 1,
      name: suite.name,
      status: Math.floor(Math.random() * 20) + 80, // 随机生成80-100的状态
      isRunning: false,
      description: suite.description,
      priority: suite.priority || 'medium',
      tests: suite.tests || []
    }
    tasks.push(newTask)
  })
  
  // 显示成功消息
  showSuccessMessage(`成功导入 ${importedTestSuites.length} 个测试任务`)
}

// 显示成功消息
const showSuccessMessage = (message) => {
  // 创建临时提示元素
  const toast = document.createElement('div')
  toast.className = 'fixed top-4 right-4 bg-green-500 text-white px-4 py-2 rounded-md shadow-lg z-50 transition-all duration-300'
  toast.textContent = message
  document.body.appendChild(toast)
  
  // 3秒后移除
  setTimeout(() => {
    toast.style.opacity = '0'
    setTimeout(() => {
      document.body.removeChild(toast)
    }, 300)
  }, 3000)
}

// 初始化成功率统计图表
const initSuccessRateChart = () => {
  if (!successRateChartRef.value) return
  
  const chart = echarts.init(successRateChartRef.value)
  const option = {
    tooltip: {
      trigger: 'item'
    },
    legend: {
      bottom: 0,
      left: 'center'
    },
    color: ['#52C41A', '#FA8C16', '#F5222D'],
    series: [
      {
        name: '测试成功率',
        type: 'pie',
        radius: ['40%', '70%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 6,
          borderColor: '#fff',
          borderWidth: 2
        },
        label: {
          show: false,
          position: 'center'
        },
        emphasis: {
          label: {
            show: true,
            fontSize: '16',
            fontWeight: 'bold'
          }
        },
        labelLine: {
          show: false
        },
        data: [
          { value: 78, name: '成功' },
          { value: 15, name: '警告' },
          { value: 7, name: '失败' }
        ]
      }
    ]
  }
  chart.setOption(option)
  
  // 响应式调整
  window.addEventListener('resize', () => {
    chart.resize()
  })
}

// 初始化报告图表
const initReportChart = (reportId) => {
  const chartRef = reportChartRefs[reportId]
  if (!chartRef) return
  
  const chart = echarts.init(chartRef)
  const option = {
    tooltip: {
      trigger: 'axis'
    },
    legend: {
      data: ['通过率', '失败率']
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: ['10/10', '10/11', '10/12', '10/13', '10/14', '10/15', '10/16']
    },
    yAxis: {
      type: 'value',
      axisLabel: {
        formatter: '{value}%'
      }
    },
    series: [
      {
        name: '通过率',
        type: 'line',
        smooth: true,
        lineStyle: {
          width: 3
        },
        data: [92, 93, 96, 94, 95, 97, 98]
      },
      {
        name: '失败率',
        type: 'line',
        smooth: true,
        lineStyle: {
          width: 3
        },
        data: [8, 7, 4, 6, 5, 3, 2]
      }
    ]
  }
  chart.setOption(option)
  
  // 响应式调整
  window.addEventListener('resize', () => {
    chart.resize()
  })
}

onMounted(() => {
  nextTick(() => {
    initSuccessRateChart()
    // 初始化展开的报告图表
    reports.forEach(report => {
      if (report.expanded) {
        initReportChart(report.id)
      }
    })
  })
})
</script>
