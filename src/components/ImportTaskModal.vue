<template>
  <div 
    v-if="isVisible" 
    class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
    @click="closeModal"
  >
    <div 
      class="bg-white rounded-lg p-6 w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto"
      @click.stop
    >
      <!-- 模态窗口头部 -->
      <div class="flex justify-between items-center mb-6">
        <h2 class="text-xl font-semibold text-primary">导入测试任务</h2>
        <button 
          @click="closeModal"
          class="text-gray-500 hover:text-gray-700 text-2xl"
        >
          <Icon icon="mdi:close" />
        </button>
      </div>

      <!-- 导入方式选择 -->
      <div class="mb-6">
        <h3 class="text-[16px] font-medium mb-3">选择导入方式</h3>
        <div class="flex space-x-4">
          <label class="flex items-center">
            <input 
              type="radio" 
              v-model="importMethod" 
              value="repository"
              class="mr-2"
            >
            <span class="text-[14px]">从仓库文件导入</span>
          </label>
          <label class="flex items-center">
            <input 
              type="radio" 
              v-model="importMethod" 
              value="local"
              class="mr-2"
            >
            <span class="text-[14px]">从本地文件导入</span>
          </label>
        </div>
      </div>

      <!-- 仓库文件导入 -->
      <div v-if="importMethod === 'repository'" class="mb-6">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label class="block text-[14px] font-medium mb-2">仓库地址</label>
            <input 
              type="text" 
              v-model="repositoryConfig.url"
              class="w-full p-2 border border-gray-300 rounded-md text-[14px]"
              placeholder="https://github.com/username/repo.git"
            >
          </div>
          <div>
            <label class="block text-[14px] font-medium mb-2">分支</label>
            <input 
              type="text" 
              v-model="repositoryConfig.branch"
              class="w-full p-2 border border-gray-300 rounded-md text-[14px]"
              placeholder="main"
            >
          </div>
        </div>
        <div class="mb-4">
          <label class="block text-[14px] font-medium mb-2">文件路径</label>
          <div class="flex space-x-2">
            <input 
              type="text" 
              v-model="repositoryConfig.filePath"
              class="flex-1 p-2 border border-gray-300 rounded-md text-[14px]"
              placeholder="tests/test-config.json 或 cypress/fixtures/test-cases.yaml"
            >
            <button 
              @click="refreshRepositoryFile"
              :disabled="!repositoryConfig.url || !repositoryConfig.filePath || isRefreshing"
              class="px-3 py-2 text-[14px] bg-blue-500 text-white rounded-md hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center"
            >
              <Icon 
                :icon="isRefreshing ? 'mdi:loading' : 'mdi:refresh'" 
                :class="{ 'animate-spin': isRefreshing }"
                class="w-4 h-4"
              />
            </button>
          </div>
          <p class="text-[12px] text-gray-500 mt-1">
            支持 JSON、YAML 格式的测试配置文件
          </p>
        </div>
        
        <!-- 仓库文件状态 -->
        <div v-if="repositoryStatus" class="mb-4">
          <div class="bg-gray-50 p-3 rounded-md">
            <div class="flex items-center justify-between text-[12px]">
              <div class="flex items-center space-x-2">
                <Icon 
                  :icon="repositoryStatus.status === 'updated' ? 'mdi:check-circle' : repositoryStatus.status === 'outdated' ? 'mdi:alert-circle' : 'mdi:information'"
                  :class="repositoryStatus.status === 'updated' ? 'text-green-500' : repositoryStatus.status === 'outdated' ? 'text-orange-500' : 'text-blue-500'"
                />
                <span class="font-medium">{{ repositoryStatus.message }}</span>
              </div>
              <span class="text-gray-500">{{ repositoryStatus.lastCheck }}</span>
            </div>
            <div v-if="repositoryStatus.commitInfo" class="mt-2 text-[11px] text-gray-600">
              最新提交: {{ repositoryStatus.commitInfo.message }} 
              <span class="text-gray-400">({{ repositoryStatus.commitInfo.author }})</span>
            </div>
          </div>
        </div>
        
        <!-- 自动刷新设置 -->
        <div class="mb-4">
          <label class="flex items-center">
            <input 
              type="checkbox" 
              v-model="autoRefreshEnabled"
              class="mr-2"
            >
            <span class="text-[12px] text-gray-600">启用自动刷新 (每5分钟检查一次)</span>
          </label>
        </div>
      </div>

      <!-- 本地文件导入 -->
      <div v-if="importMethod === 'local'" class="mb-6">
        <label class="block text-[14px] font-medium mb-2">选择文件</label>
        <input 
          type="file" 
          @change="handleFileSelect"
          accept=".json,.yaml,.yml"
          class="w-full p-2 border border-gray-300 rounded-md text-[14px]"
        >
        <p class="text-[12px] text-gray-500 mt-1">
          支持 JSON、YAML 格式，文件大小不超过 5MB
        </p>
      </div>

      <!-- 文件格式说明 -->
      <div class="mb-6">
        <h3 class="text-[14px] font-medium mb-2">支持的文件格式</h3>
        <div class="bg-gray-50 p-4 rounded-md">
          <div class="text-[12px] text-gray-600 space-y-2">
            <p><strong>JSON 格式示例：</strong></p>
            <pre class="bg-white p-2 rounded text-[11px] overflow-x-auto">{
  "testSuites": [
    {
      "name": "登录页面测试",
      "description": "测试用户登录功能",
      "priority": "high",
      "tests": [
        {
          "name": "用户名密码登录",
          "steps": ["打开登录页", "输入用户名", "输入密码", "点击登录"]
        }
      ]
    }
  ]
}</pre>
            <p class="mt-2"><strong>YAML 格式示例：</strong></p>
            <pre class="bg-white p-2 rounded text-[11px] overflow-x-auto">testSuites:
  - name: 登录页面测试
    description: 测试用户登录功能
    priority: high
    tests:
      - name: 用户名密码登录
        steps:
          - 打开登录页
          - 输入用户名
          - 输入密码
          - 点击登录</pre>
          </div>
        </div>
      </div>

      <!-- 预览区域 -->
      <div v-if="parsedTasks.length > 0" class="mb-6">
        <h3 class="text-[14px] font-medium mb-2">预览导入任务 ({{ parsedTasks.length }} 个)</h3>
        <div class="max-h-40 overflow-y-auto border border-gray-200 rounded-md">
          <table class="w-full text-[12px]">
            <thead class="bg-gray-50">
              <tr>
                <th class="text-left p-2">任务名称</th>
                <th class="text-left p-2">优先级</th>
                <th class="text-left p-2">测试步骤数</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="task in parsedTasks" :key="task.name" class="border-t">
                <td class="p-2">{{ task.name }}</td>
                <td class="p-2">
                  <span 
                    class="px-2 py-1 rounded text-[10px] relative group cursor-help priority-badge"
                    :class="getPriorityClass(task.priority)"
                    :title="getPriorityTooltip(task.priority)"
                  >
                    {{ task.priority || 'medium' }}
                    <!-- Tooltip -->
                    <div class="tooltip">
                      {{ getPriorityTooltip(task.priority) }}
                    </div>
                  </span>
                </td>
                <td class="p-2">{{ task.tests?.length || 0 }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- 错误信息 -->
      <div v-if="errorMessage" class="mb-6">
        <div class="bg-red-50 border border-red-200 rounded-md p-3">
          <div class="flex items-center">
            <Icon icon="mdi:alert-circle" class="text-red-500 mr-2" />
            <span class="text-[14px] text-red-700">{{ errorMessage }}</span>
          </div>
        </div>
      </div>

      <!-- 操作按钮 -->
      <div class="flex justify-end space-x-3">
        <button 
          @click="closeModal"
          class="px-4 py-2 text-[14px] text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50"
        >
          取消
        </button>
        <button 
          @click="parseFile"
          :disabled="!canParse || isLoading"
          class="px-4 py-2 text-[14px] bg-blue-500 text-white rounded-md hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center"
        >
          <Icon v-if="isLoading" icon="mdi:loading" class="animate-spin mr-2" />
          {{ isLoading ? '解析中...' : '解析文件' }}
        </button>
        <button 
          @click="importTasks"
          :disabled="parsedTasks.length === 0 || isLoading"
          class="px-4 py-2 text-[14px] bg-primary text-white rounded-md hover:bg-primary/90 disabled:bg-gray-300 disabled:cursor-not-allowed"
        >
          导入任务 ({{ parsedTasks.length }})
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, watch, onUnmounted } from 'vue'
import { Icon } from '@iconify/vue'

const props = defineProps({
  isVisible: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['close', 'import'])

const importMethod = ref('repository')
const isLoading = ref(false)
const errorMessage = ref('')
const parsedTasks = ref([])
const selectedFile = ref(null)
const isRefreshing = ref(false)
const autoRefreshEnabled = ref(false)
const repositoryStatus = ref(null)
const autoRefreshTimer = ref(null)
const lastFileHash = ref('')

const repositoryConfig = reactive({
  url: '',
  branch: 'main',
  filePath: ''
})

const canParse = computed(() => {
  if (importMethod.value === 'repository') {
    return repositoryConfig.url && repositoryConfig.filePath
  } else {
    return selectedFile.value
  }
})

// 处理文件选择
const handleFileSelect = (event) => {
  const file = event.target.files[0]
  if (file) {
    if (file.size > 5 * 1024 * 1024) { // 5MB限制
      errorMessage.value = '文件大小不能超过 5MB'
      return
    }
    selectedFile.value = file
    errorMessage.value = ''
  }
}

// 获取优先级样式
const getPriorityClass = (priority) => {
  switch (priority) {
    case 'high':
      return 'bg-red-100 text-red-700'
    case 'low':
      return 'bg-green-100 text-green-700'
    default:
      return 'bg-yellow-100 text-yellow-700'
  }
}

// 获取优先级提示文字
const getPriorityTooltip = (priority) => {
  switch (priority) {
    case 'high':
      return '高优先级 - 重要测试用例，优先执行'
    case 'low':
      return '低优先级 - 次要测试用例，可延后执行'
    case 'medium':
    default:
      return '中等优先级 - 常规测试用例，正常执行'
  }
}

// 解析文件
const parseFile = async () => {
  isLoading.value = true
  errorMessage.value = ''
  parsedTasks.value = []

  try {
    let content = ''
    
    if (importMethod.value === 'local' && selectedFile.value) {
      // 读取本地文件
      content = await readLocalFile(selectedFile.value)
    } else if (importMethod.value === 'repository') {
      // 从仓库获取文件（模拟）
      content = await fetchRepositoryFile()
    }

    // 解析文件内容
    const parsed = parseFileContent(content)
    parsedTasks.value = parsed.testSuites || []
    
    if (parsedTasks.value.length === 0) {
      errorMessage.value = '未找到有效的测试任务配置'
    }
  } catch (error) {
    errorMessage.value = `解析失败: ${error.message}`
  } finally {
    isLoading.value = false
  }
}

// 读取本地文件
const readLocalFile = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => resolve(e.target.result)
    reader.onerror = () => reject(new Error('文件读取失败'))
    reader.readAsText(file)
  })
}

// 从仓库获取文件（模拟实现）
const fetchRepositoryFile = async (checkOnly = false) => {
  // 这里模拟从仓库获取文件的过程
  // 在实际应用中，你需要调用 GitHub API 或其他 Git 服务 API
  
  // 模拟网络延迟
  await new Promise(resolve => setTimeout(resolve, 1000))
  
  // 模拟文件内容和元数据
  const fileContent = JSON.stringify({
    testSuites: [
      {
        name: "登录功能测试",
        description: "测试用户登录相关功能",
        priority: "high",
        tests: [
          {
            name: "用户名密码登录",
            steps: ["打开登录页面", "输入用户名", "输入密码", "点击登录按钮", "验证登录成功"]
          },
          {
            name: "记住密码功能",
            steps: ["打开登录页面", "勾选记住密码", "输入凭据登录", "重新打开页面", "验证密码已保存"]
          }
        ]
      },
      {
        name: "购物车功能测试",
        description: "测试购物车相关操作",
        priority: "medium",
        tests: [
          {
            name: "添加商品到购物车",
            steps: ["浏览商品列表", "选择商品", "点击加入购物车", "验证商品已添加"]
          }
        ]
      }
    ]
  })
  
  // 模拟文件哈希值（用于检测变更）
  const currentHash = btoa(fileContent).slice(0, 8)
  
  // 模拟提交信息
  const commitInfo = {
    message: "更新测试用例配置",
    author: "张三",
    date: new Date().toISOString(),
    hash: currentHash
  }
  
  if (checkOnly) {
    // 只返回元数据用于检查更新
    return {
      hash: currentHash,
      commitInfo,
      lastModified: new Date().toISOString()
    }
  }
  
  // 更新文件哈希
  lastFileHash.value = currentHash
  
  return fileContent
}

// 解析文件内容
const parseFileContent = (content) => {
  try {
    // 尝试解析 JSON
    return JSON.parse(content)
  } catch (jsonError) {
    try {
      // 尝试解析 YAML（简单实现）
      // 在实际应用中，你可能需要使用 js-yaml 库
      return parseSimpleYaml(content)
    } catch (yamlError) {
      throw new Error('文件格式不支持，请使用 JSON 或 YAML 格式')
    }
  }
}

// 简单的 YAML 解析（仅支持基本格式）
const parseSimpleYaml = (yamlContent) => {
  // 这是一个简化的 YAML 解析实现
  // 在生产环境中建议使用 js-yaml 库
  const lines = yamlContent.split('\n').filter(line => line.trim() && !line.trim().startsWith('#'))
  
  const result = { testSuites: [] }
  let currentSuite = null
  let currentTest = null
  
  lines.forEach(line => {
    const trimmed = line.trim()
    const indent = line.match(/^\s*/)[0].length
    
    if (trimmed.startsWith('- name:') && indent === 2) {
      // 新的测试套件
      currentSuite = {
        name: trimmed.replace('- name:', '').trim(),
        tests: []
      }
      result.testSuites.push(currentSuite)
    } else if (trimmed.startsWith('description:') && currentSuite) {
      currentSuite.description = trimmed.replace('description:', '').trim()
    } else if (trimmed.startsWith('priority:') && currentSuite) {
      currentSuite.priority = trimmed.replace('priority:', '').trim()
    }
  })
  
  return result
}

// 刷新仓库文件
const refreshRepositoryFile = async () => {
  if (!repositoryConfig.url || !repositoryConfig.filePath) return
  
  isRefreshing.value = true
  
  try {
    const metadata = await fetchRepositoryFile(true)
    
    // 检查文件是否有更新
    const hasUpdate = lastFileHash.value && lastFileHash.value !== metadata.hash
    
    repositoryStatus.value = {
      status: hasUpdate ? 'outdated' : 'updated',
      message: hasUpdate ? '检测到文件更新，建议重新解析' : '文件已是最新版本',
      lastCheck: new Date().toLocaleTimeString(),
      commitInfo: metadata.commitInfo
    }
    
    if (hasUpdate && parsedTasks.value.length > 0) {
      // 如果有更新且已解析过任务，提示用户
      const shouldUpdate = confirm('检测到仓库文件有更新，是否重新解析？')
      if (shouldUpdate) {
        await parseFile()
      }
    }
    
  } catch (error) {
    repositoryStatus.value = {
      status: 'error',
      message: '刷新失败: ' + error.message,
      lastCheck: new Date().toLocaleTimeString()
    }
  } finally {
    isRefreshing.value = false
  }
}

// 设置自动刷新
const setupAutoRefresh = () => {
  if (autoRefreshTimer.value) {
    clearInterval(autoRefreshTimer.value)
  }
  
  if (autoRefreshEnabled.value && importMethod.value === 'repository') {
    autoRefreshTimer.value = setInterval(() => {
      refreshRepositoryFile()
    }, 5 * 60 * 1000) // 每5分钟检查一次
  }
}

// 监听自动刷新设置变化
watch(autoRefreshEnabled, setupAutoRefresh)
watch(importMethod, () => {
  if (importMethod.value !== 'repository') {
    autoRefreshEnabled.value = false
  }
})

// 导入任务
const importTasks = () => {
  if (parsedTasks.value.length > 0) {
    emit('import', parsedTasks.value)
    closeModal()
  }
}

// 关闭模态窗口
const closeModal = () => {
  // 清理自动刷新定时器
  if (autoRefreshTimer.value) {
    clearInterval(autoRefreshTimer.value)
    autoRefreshTimer.value = null
  }
  
  // 重置状态
  importMethod.value = 'repository'
  isLoading.value = false
  errorMessage.value = ''
  parsedTasks.value = []
  selectedFile.value = null
  isRefreshing.value = false
  autoRefreshEnabled.value = false
  repositoryStatus.value = null
  lastFileHash.value = ''
  repositoryConfig.url = ''
  repositoryConfig.branch = 'main'
  repositoryConfig.filePath = ''
  
  emit('close')
}

// 组件卸载时清理定时器
onUnmounted(() => {
  if (autoRefreshTimer.value) {
    clearInterval(autoRefreshTimer.value)
  }
})
</script>
