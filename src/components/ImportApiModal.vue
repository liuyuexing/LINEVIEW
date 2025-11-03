<template>
  <div 
    v-if="isVisible" 
    class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
    @click="closeModal"
  >
    <div 
      class="bg-white rounded-lg p-6 w-full max-w-3xl mx-4 max-h-[90vh] overflow-y-auto"
      @click.stop
    >
      <!-- 模态窗口头部 -->
      <div class="flex justify-between items-center mb-6">
        <h2 class="text-xl font-semibold text-primary">导入接口测试</h2>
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
          <label class="flex items-center">
            <input 
              type="radio" 
              v-model="importMethod" 
              value="postman"
              class="mr-2"
            >
            <span class="text-[14px]">Postman Collection</span>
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
              placeholder="api/swagger.json 或 docs/api-collection.json"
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
          支持 JSON、YAML、Swagger、OpenAPI 格式
        </p>
      </div>

      <!-- Postman Collection -->
      <div v-if="importMethod === 'postman'" class="mb-6">
        <label class="block text-[14px] font-medium mb-2">Postman Collection 文件</label>
        <input 
          type="file" 
          @change="handleFileSelect"
          accept=".json"
          class="w-full p-2 border border-gray-300 rounded-md text-[14px]"
        >
        <p class="text-[12px] text-gray-500 mt-1">
          支持 Postman Collection v2.0+ 格式
        </p>
      </div>

      <!-- 文件格式说明 -->
      <div class="mb-6">
        <h3 class="text-[14px] font-medium mb-2">支持的文件格式</h3>
        <div class="bg-gray-50 p-4 rounded-md">
          <div class="text-[12px] text-gray-600 space-y-3">
            <div>
              <p><strong>API配置格式示例：</strong></p>
              <pre class="bg-white p-2 rounded text-[11px] overflow-x-auto">{
  "apis": [
    {
      "name": "用户登录接口",
      "method": "POST",
      "url": "/api/auth/login",
      "headers": {
        "Content-Type": "application/json"
      },
      "body": {
        "username": "test@example.com",
        "password": "password123"
      },
      "expectedStatus": 200,
      "timeout": 5000
    }
  ]
}</pre>
            </div>
            
            <div>
              <p><strong>OpenAPI/Swagger 格式：</strong></p>
              <pre class="bg-white p-2 rounded text-[11px] overflow-x-auto">{
  "openapi": "3.0.0",
  "paths": {
    "/api/users": {
      "get": {
        "summary": "获取用户列表",
        "responses": {
          "200": {
            "description": "成功返回用户列表"
          }
        }
      }
    }
  }
}</pre>
            </div>
          </div>
        </div>
      </div>

      <!-- 预览区域 -->
      <div v-if="parsedApis.length > 0" class="mb-6">
        <h3 class="text-[14px] font-medium mb-2">预览导入接口 ({{ parsedApis.length }} 个)</h3>
        <div class="max-h-60 overflow-y-auto border border-gray-200 rounded-md">
          <table class="w-full text-[12px]">
            <thead class="bg-gray-50 sticky top-0">
              <tr>
                <th class="text-left p-2">接口名称</th>
                <th class="text-left p-2">方法</th>
                <th class="text-left p-2">URL</th>
                <th class="text-left p-2">超时</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="api in parsedApis" :key="api.name" class="border-t hover:bg-gray-50">
                <td class="p-2">{{ api.name }}</td>
                <td class="p-2">
                  <span 
                    class="px-2 py-1 rounded text-[10px] font-medium relative group cursor-help method-badge"
                    :class="getMethodClass(api.method)"
                    :title="getMethodTooltip(api.method)"
                  >
                    {{ api.method }}
                    <!-- Tooltip -->
                    <div class="tooltip">
                      {{ getMethodTooltip(api.method) }}
                    </div>
                  </span>
                </td>
                <td class="p-2 font-mono text-[11px]">{{ api.url }}</td>
                <td class="p-2">{{ api.timeout || 5000 }}ms</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- 高级配置 -->
      <div class="mb-6">
        <h3 class="text-[14px] font-medium mb-2">高级配置</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label class="block text-[12px] text-gray-600 mb-1">默认超时时间 (ms)</label>
            <input 
              type="number" 
              v-model="advancedConfig.defaultTimeout"
              class="w-full p-2 border border-gray-300 rounded-md text-[14px]"
              placeholder="5000"
            >
          </div>
          <div>
            <label class="block text-[12px] text-gray-600 mb-1">基础URL</label>
            <input 
              type="text" 
              v-model="advancedConfig.baseUrl"
              class="w-full p-2 border border-gray-300 rounded-md text-[14px]"
              placeholder="https://api.example.com"
            >
          </div>
        </div>
        <div class="mt-3">
          <label class="flex items-center">
            <input 
              type="checkbox" 
              v-model="advancedConfig.autoGenerateTests"
              class="mr-2"
            >
            <span class="text-[12px] text-gray-600">自动生成基础测试用例</span>
          </label>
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
          @click="importApis"
          :disabled="parsedApis.length === 0 || isLoading"
          class="px-4 py-2 text-[14px] bg-primary text-white rounded-md hover:bg-primary/90 disabled:bg-gray-300 disabled:cursor-not-allowed"
        >
          导入接口 ({{ parsedApis.length }})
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
const parsedApis = ref([])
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

const advancedConfig = reactive({
  defaultTimeout: 5000,
  baseUrl: '',
  autoGenerateTests: true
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
    if (file.size > 10 * 1024 * 1024) { // 10MB限制
      errorMessage.value = '文件大小不能超过 10MB'
      return
    }
    selectedFile.value = file
    errorMessage.value = ''
  }
}

// 获取HTTP方法样式
const getMethodClass = (method) => {
  switch (method?.toUpperCase()) {
    case 'GET':
      return 'bg-green-100 text-green-700'
    case 'POST':
      return 'bg-blue-100 text-blue-700'
    case 'PUT':
      return 'bg-yellow-100 text-yellow-700'
    case 'DELETE':
      return 'bg-red-100 text-red-700'
    case 'PATCH':
      return 'bg-purple-100 text-purple-700'
    default:
      return 'bg-gray-100 text-gray-700'
  }
}

// 获取HTTP方法提示文字
const getMethodTooltip = (method) => {
  switch (method?.toUpperCase()) {
    case 'GET':
      return 'GET - 获取数据，不修改服务器状态'
    case 'POST':
      return 'POST - 创建新资源或提交数据'
    case 'PUT':
      return 'PUT - 更新或替换整个资源'
    case 'DELETE':
      return 'DELETE - 删除指定资源'
    case 'PATCH':
      return 'PATCH - 部分更新资源'
    case 'HEAD':
      return 'HEAD - 获取响应头信息，不返回响应体'
    case 'OPTIONS':
      return 'OPTIONS - 获取服务器支持的HTTP方法'
    default:
      return `${method} - HTTP请求方法`
  }
}

// 解析文件
const parseFile = async () => {
  isLoading.value = true
  errorMessage.value = ''
  parsedApis.value = []

  try {
    let content = ''
    
    if ((importMethod.value === 'local' || importMethod.value === 'postman') && selectedFile.value) {
      content = await readLocalFile(selectedFile.value)
    } else if (importMethod.value === 'repository') {
      content = await fetchRepositoryFile()
    }

    // 解析文件内容
    const parsed = parseApiContent(content)
    parsedApis.value = parsed
    
    if (parsedApis.value.length === 0) {
      errorMessage.value = '未找到有效的API配置'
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

// 从仓库获取文件（模拟）
const fetchRepositoryFile = async (checkOnly = false) => {
  await new Promise(resolve => setTimeout(resolve, 1000))
  
  // 模拟API配置内容
  const fileContent = JSON.stringify({
    apis: [
      {
        name: "用户登录接口",
        method: "POST",
        url: "/api/auth/login",
        headers: {
          "Content-Type": "application/json"
        },
        body: {
          username: "test@example.com",
          password: "password123"
        },
        expectedStatus: 200,
        timeout: 3000
      },
      {
        name: "获取用户信息",
        method: "GET",
        url: "/api/user/profile",
        headers: {
          "Authorization": "Bearer {{token}}"
        },
        expectedStatus: 200,
        timeout: 2000
      },
      {
        name: "创建订单接口",
        method: "POST",
        url: "/api/orders",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Bearer {{token}}"
        },
        body: {
          productId: 123,
          quantity: 2
        },
        expectedStatus: 201,
        timeout: 5000
      }
    ]
  })
  
  // 模拟文件哈希值（用于检测变更）
  const currentHash = btoa(fileContent).slice(0, 8)
  
  // 模拟提交信息
  const commitInfo = {
    message: "更新API接口配置",
    author: "李四",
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

// 解析API内容
const parseApiContent = (content) => {
  try {
    const data = JSON.parse(content)
    
    // 处理不同格式
    if (data.apis) {
      // 自定义API配置格式
      return data.apis.map(api => ({
        ...api,
        timeout: api.timeout || advancedConfig.defaultTimeout,
        url: advancedConfig.baseUrl ? `${advancedConfig.baseUrl}${api.url}` : api.url
      }))
    } else if (data.info && data.item) {
      // Postman Collection格式
      return parsePostmanCollection(data)
    } else if (data.openapi || data.swagger) {
      // OpenAPI/Swagger格式
      return parseOpenApiSpec(data)
    } else {
      throw new Error('不支持的文件格式')
    }
  } catch (error) {
    throw new Error('JSON解析失败，请检查文件格式')
  }
}

// 解析Postman Collection
const parsePostmanCollection = (collection) => {
  const apis = []
  
  const processItem = (item) => {
    if (item.request) {
      apis.push({
        name: item.name,
        method: item.request.method,
        url: typeof item.request.url === 'string' ? item.request.url : item.request.url.raw,
        headers: item.request.header ? item.request.header.reduce((acc, h) => {
          acc[h.key] = h.value
          return acc
        }, {}) : {},
        body: item.request.body?.raw ? JSON.parse(item.request.body.raw || '{}') : {},
        timeout: advancedConfig.defaultTimeout
      })
    }
    
    if (item.item) {
      item.item.forEach(processItem)
    }
  }
  
  collection.item.forEach(processItem)
  return apis
}

// 解析OpenAPI规范
const parseOpenApiSpec = (spec) => {
  const apis = []
  const baseUrl = advancedConfig.baseUrl || ''
  
  Object.entries(spec.paths || {}).forEach(([path, pathItem]) => {
    Object.entries(pathItem).forEach(([method, operation]) => {
      if (typeof operation === 'object' && operation.summary) {
        apis.push({
          name: operation.summary || `${method.toUpperCase()} ${path}`,
          method: method.toUpperCase(),
          url: `${baseUrl}${path}`,
          headers: {
            'Content-Type': 'application/json'
          },
          expectedStatus: 200,
          timeout: advancedConfig.defaultTimeout
        })
      }
    })
  })
  
  return apis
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
      message: hasUpdate ? '检测到接口配置更新，建议重新解析' : '接口配置已是最新版本',
      lastCheck: new Date().toLocaleTimeString(),
      commitInfo: metadata.commitInfo
    }
    
    if (hasUpdate && parsedApis.value.length > 0) {
      // 如果有更新且已解析过接口，提示用户
      const shouldUpdate = confirm('检测到仓库接口配置有更新，是否重新解析？')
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

// 导入接口
const importApis = () => {
  if (parsedApis.value.length > 0) {
    emit('import', parsedApis.value)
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
  parsedApis.value = []
  selectedFile.value = null
  isRefreshing.value = false
  autoRefreshEnabled.value = false
  repositoryStatus.value = null
  lastFileHash.value = ''
  repositoryConfig.url = ''
  repositoryConfig.branch = 'main'
  repositoryConfig.filePath = ''
  advancedConfig.defaultTimeout = 5000
  advancedConfig.baseUrl = ''
  advancedConfig.autoGenerateTests = true
  
  emit('close')
}

// 组件卸载时清理定时器
onUnmounted(() => {
  if (autoRefreshTimer.value) {
    clearInterval(autoRefreshTimer.value)
  }
})
</script>
