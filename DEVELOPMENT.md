# 开发指南

## 快速开始

### 1. 环境准备
确保你的开发环境中已安装：
- Node.js >= 16.0.0
- npm >= 7.0.0

### 2. 克隆并安装
```bash
# 进入项目目录
cd LineView

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

### 3. 访问应用
打开浏览器访问：`http://localhost:3000`

## 项目架构

### 技术选型说明
- **Vue 3**: 使用Composition API，提供更好的类型推断和逻辑复用
- **Vite**: 快速的开发服务器和构建工具
- **TailwindCSS**: 实用优先的CSS框架
- **ECharts**: 强大的数据可视化库
- **Vue Router 4**: 官方路由管理器
- **Pinia**: 新一代状态管理库

### 目录结构详解
```
src/
├── components/         # 可复用组件
│   └── layout/        # 布局相关组件
├── views/             # 页面视图组件
├── router/            # 路由配置
├── stores/            # Pinia状态管理 (预留)
├── utils/             # 工具函数 (预留)
├── services/          # API服务 (预留)
└── assets/            # 静态资源 (预留)
```

## 开发规范

### 组件命名
- 组件文件使用PascalCase: `MyComponent.vue`
- 组件注册使用PascalCase: `<MyComponent />`

### 样式规范
- 优先使用TailwindCSS工具类
- 自定义样式写在CSS变量中
- 响应式设计遵循移动优先原则

### 代码风格
- 使用Vue 3 Composition API
- 优先使用`<script setup>`语法
- 响应式数据使用`ref`和`reactive`

## 核心功能实现

### 图表集成
使用ECharts库实现数据可视化：
```javascript
import * as echarts from 'echarts'

const initChart = () => {
  const chart = echarts.init(chartRef.value)
  const option = {
    // 图表配置
  }
  chart.setOption(option)
}
```

### 路由管理
使用Vue Router 4进行页面导航：
```javascript
import { useRouter } from 'vue-router'

const router = useRouter()
router.push('/target-page')
```

### 响应式设计
使用TailwindCSS断点：
- `sm:` 640px及以上
- `md:` 768px及以上 
- `lg:` 1024px及以上
- `xl:` 1280px及以上

## 常见问题

### Q: 图表不显示？
A: 确保在`nextTick`中初始化ECharts，并且DOM元素已挂载

### Q: 样式不生效？
A: 检查TailwindCSS配置是否正确，确保CSS文件已正确引入

### Q: 路由跳转问题？
A: 确认路由配置正确，使用`router.push()`进行编程式导航

## 性能优化

### 1. 懒加载
路由组件支持懒加载：
```javascript
const UITest = () => import('../views/UITest.vue')
```

### 2. 图表优化
- 使用防抖处理window resize事件
- 及时销毁图表实例避免内存泄露

### 3. 构建优化
- Vite默认进行代码分割
- 生产环境自动压缩和优化

## 部署说明

### 开发环境
```bash
npm run dev
```

### 生产构建
```bash
npm run build
```

### 预览构建结果
```bash
npm run preview
```

## 贡献指南

1. Fork项目
2. 创建特性分支: `git checkout -b feature/AmazingFeature`
3. 提交更改: `git commit -m 'Add some AmazingFeature'`
4. 推送分支: `git push origin feature/AmazingFeature`
5. 提交Pull Request

## 调试技巧

### Vue DevTools
安装Vue.js DevTools浏览器扩展进行调试

### 控制台调试
在组件中使用`console.log`进行调试：
```javascript
import { onMounted } from 'vue'

onMounted(() => {
  console.log('组件已挂载')
})
```

### 网络请求调试
使用浏览器开发者工具的Network选项卡监控API请求
