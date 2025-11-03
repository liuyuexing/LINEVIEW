# 登录功能使用指南

## 🚀 快速开始

### 演示模式（当前）
1. 启动开发服务器：`npm run dev`
2. 访问 `http://localhost:5173`
3. 系统会自动跳转到登录页面
4. 点击"使用GitHub登录"按钮
5. 等待2秒模拟登录过程
6. 登录成功后自动跳转到主页

### 真实GitHub登录模式
1. 按照 `GITHUB_OAUTH_SETUP.md` 配置GitHub OAuth应用
2. 更新 `src/services/githubAuth.js` 中的Client ID
3. 重启开发服务器
4. 点击登录按钮会跳转到GitHub授权页面
5. 授权后返回应用并自动登录

## 🔐 认证功能特性

### 用户状态管理
- ✅ 自动保存登录状态到本地存储
- ✅ 页面刷新后保持登录状态
- ✅ 安全的token管理
- ✅ 用户信息持久化

### 路由保护
- ✅ 未登录用户自动跳转到登录页
- ✅ 已登录用户不能访问登录页
- ✅ 所有测试页面需要登录才能访问

### 用户界面
- ✅ 美观的登录界面设计
- ✅ 加载动画和状态提示
- ✅ 用户头像和下拉菜单
- ✅ 退出登录功能

## 👤 用户信息显示

登录后，头部会显示：
- 用户头像（来自GitHub或默认头像）
- 用户名
- 邮箱地址
- 下拉菜单（包含退出登录选项）

## 🔄 登录流程

### 演示模式流程
```
点击登录 → 显示加载动画 → 模拟API调用 → 设置用户信息 → 跳转主页
```

### 真实GitHub登录流程
```
点击登录 → 跳转GitHub → 用户授权 → 回调处理 → 获取用户信息 → 跳转主页
```

## 🛠️ 技术实现

### 核心技术栈
- **Vue 3** - 前端框架
- **Pinia** - 状态管理
- **Vue Router** - 路由管理
- **GitHub OAuth** - 第三方认证

### 文件结构
```
src/
├── views/
│   ├── Login.vue              # 登录页面
│   └── AuthCallback.vue       # 认证回调页面
├── stores/
│   └── auth.js               # 认证状态管理
├── services/
│   └── githubAuth.js         # GitHub OAuth服务
└── components/layout/
    └── AppHeader.vue         # 头部组件（包含用户信息）
```

### 状态管理
- `useAuthStore` - 管理用户认证状态
- `user` - 用户信息
- `isAuthenticated` - 登录状态
- `token` - 访问令牌

## 🔧 配置选项

### 环境变量
```env
# GitHub OAuth配置
GITHUB_CLIENT_ID=your_client_id
GITHUB_CLIENT_SECRET=your_client_secret

# 应用配置
VITE_APP_URL=http://localhost:5173
```

### 本地存储
- `user` - 用户信息
- `isAuthenticated` - 认证状态
- `token` - 访问令牌
- `github_oauth_state` - OAuth状态参数

## 🚨 安全特性

### CSRF保护
- 使用随机state参数防止CSRF攻击
- 验证回调中的state参数

### 数据安全
- Client Secret不在前端暴露
- Token安全存储
- 用户信息加密传输

### 路由安全
- 路由守卫保护敏感页面
- 自动重定向未授权用户

## 🐛 故障排除

### 常见问题

1. **登录按钮无响应**
   - 检查控制台错误信息
   - 确认网络连接正常

2. **登录后立即退出**
   - 检查localStorage是否被禁用
   - 清除浏览器缓存

3. **GitHub授权失败**
   - 检查OAuth应用配置
   - 确认回调URL正确
   - 验证Client ID配置

### 调试技巧
1. 打开浏览器开发者工具
2. 查看Console标签页的错误信息
3. 检查Network标签页的请求状态
4. 验证localStorage中的数据

## 📝 开发说明

### 添加新的受保护页面
```javascript
// 在路由配置中添加meta属性
{
  path: '/new-page',
  name: 'NewPage',
  component: NewPage,
  meta: { requiresAuth: true }  // 需要登录
}
```

### 自定义用户信息
```javascript
// 在auth store中添加新的用户属性
const user = ref({
  id: '12345',
  username: 'testuser',
  email: 'test@example.com',
  avatar: 'https://example.com/avatar.jpg',
  name: 'Test User',
  // 添加自定义属性
  role: 'admin',
  permissions: ['read', 'write']
})
```

### 扩展认证提供商
```javascript
// 在githubAuth.js中添加新的认证方法
class AuthService {
  // 现有的GitHub认证
  async loginWithGitHub() { ... }
  
  // 添加新的认证方法
  async loginWithGoogle() { ... }
  async loginWithEmail() { ... }
}
```

## 📚 相关文档

- [GitHub OAuth配置指南](./GITHUB_OAUTH_SETUP.md)
- [Vue 3官方文档](https://vuejs.org/)
- [Pinia状态管理](https://pinia.vuejs.org/)
- [Vue Router路由管理](https://router.vuejs.org/)
