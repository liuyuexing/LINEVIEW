# 测试平台管理系统 (LineView)

基于Vue 3 + Vite + TailwindCSS + ECharts构建的现代化测试平台管理系统。

## ✨ 功能特性

### 🔐 用户认证系统
- GitHub OAuth登录集成
- 用户状态管理和持久化
- 路由保护和权限控制
- 安全的token管理

### 🔧 UI测试模块
- 测试任务管理和执行
- 实时成功率统计（饼状图）
- 测试报告详情展示
- 任务执行状态控制

### 🌐 接口测试模块
- API接口测试配置
- 响应时间监控
- 接口状态可视化
- 动态测试管理

### ⚡ 性能测试模块
- 实时性能指标监控
- 负载测试配置
- 响应时间趋势分析
- 吞吐量统计图表

## 🛠️ 技术栈

- **框架**: Vue 3 (Composition API)
- **构建工具**: Vite
- **路由**: Vue Router 4
- **状态管理**: Pinia
- **样式**: TailwindCSS
- **图表**: ECharts 5
- **图标**: Iconify
- **HTTP客户端**: Axios

## 📦 安装与运行

### 环境要求
- Node.js >= 16.0.0
- npm >= 7.0.0

### 安装依赖
```bash
npm install
```

### 开发环境运行
```bash
npm run dev
```
项目将在 `http://localhost:3000` 启动

### 登录功能
1. 访问应用会自动跳转到登录页面
2. 当前为演示模式，点击"使用GitHub登录"即可体验
3. 如需真实GitHub登录，请参考 `GITHUB_OAUTH_SETUP.md` 配置

### 生产环境构建
```bash
npm run build
```

### 预览生产构建
```bash
npm run preview
```

## 📁 项目结构

```
LineView/
├── public/                 # 静态资源
├── src/
│   ├── components/         # 组件
│   │   └── layout/        # 布局组件
│   │       ├── AppHeader.vue
│   │       └── AppSidebar.vue
│   ├── views/             # 页面视图
│   │   ├── Login.vue      # 登录页面
│   │   ├── AuthCallback.vue # 认证回调页面
│   │   ├── UITest.vue     # UI测试页面
│   │   ├── ApiTest.vue    # 接口测试页面
│   │   └── PerformanceTest.vue # 性能测试页面
│   ├── stores/            # 状态管理
│   │   └── auth.js        # 认证状态管理
│   ├── services/          # 服务层
│   │   └── githubAuth.js  # GitHub OAuth服务
│   ├── router/            # 路由配置
│   │   └── index.js
│   ├── App.vue            # 根组件
│   ├── main.js            # 入口文件
│   └── style.css          # 全局样式
├── index.html             # HTML模板
├── package.json           # 项目配置
├── vite.config.js         # Vite配置
├── tailwind.config.js     # TailwindCSS配置
├── postcss.config.js      # PostCSS配置
├── GITHUB_OAUTH_SETUP.md  # GitHub OAuth配置指南
└── LOGIN_GUIDE.md         # 登录功能使用指南
```

## 🎨 设计系统

### 色彩方案
- **主色**: #2C5FDF (蓝色)
- **成功**: #52C41A (绿色)
- **警告**: #FA8C16 (橙色)
- **错误**: #F5222D (红色)
- **深灰**: #333333
- **浅灰**: #F5F7FA

### 响应式设计
- 支持移动端和桌面端
- 采用Grid和Flexbox布局
- 断点基于TailwindCSS标准

## 🔧 功能说明

### UI测试模块
1. **任务列表**: 显示所有UI测试任务，包含执行状态和成功率
2. **实时统计**: 饼状图展示测试成功率分布
3. **测试报告**: 可展开的详细报告，包含趋势图和汇总数据
4. **交互控制**: 支持任务的启动、暂停操作

### 接口测试模块
1. **接口管理**: 列表展示所有API接口及其状态
2. **响应监控**: 横向柱状图显示各接口响应时间
3. **快速配置**: 支持快速添加新的接口测试
4. **状态指示**: 通过颜色和图标显示接口健康状态

### 性能测试模块
1. **指标监控**: 实时显示CPU、内存、磁盘I/O等系统指标
2. **负载配置**: 可配置并发用户数、测试时长等参数
3. **趋势分析**: 折线图展示响应时间变化趋势
4. **吞吐量统计**: 柱状图显示不同时间段的请求处理能力

## 🎯 开发特性

- **组件化开发**: 高度模块化的Vue组件
- **响应式数据**: 基于Vue 3 Composition API
- **类型安全**: 支持TypeScript（可选）
- **热重载**: 开发环境下的快速热重载
- **代码分割**: 自动的路由级代码分割

## 🔮 未来规划

- [x] 添加用户权限管理
- [ ] 支持测试数据导出
- [ ] 集成更多测试工具
- [ ] 添加实时通知功能
- [ ] 支持自定义仪表板
- [ ] 集成CI/CD流水线
- [ ] 支持多种OAuth提供商（Google、Microsoft等）

## 📄 License

MIT License

## 🤝 贡献

欢迎提交 Issue 和 Pull Request 来改进这个项目。

## 📞 联系

如有问题，请创建 Issue 或联系项目维护者。
