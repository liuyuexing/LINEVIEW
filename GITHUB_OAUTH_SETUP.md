# GitHub OAuth 配置指南

本项目使用GitHub OAuth进行用户认证。以下是配置步骤：

## 1. 创建GitHub OAuth应用

### 步骤：
1. 登录GitHub账号
2. 进入 **Settings** > **Developer settings** > **OAuth Apps**
3. 点击 **New OAuth App**
4. 填写应用信息：
   - **Application name**: `测试平台管理系统`
   - **Homepage URL**: `http://localhost:5173` (开发环境)
   - **Authorization callback URL**: `http://localhost:5173/auth/callback`

## 2. 获取Client ID和Client Secret

创建完成后，你会获得：
- **Client ID**: 用于前端配置
- **Client Secret**: 用于后端API（请妥善保管）

## 3. 更新前端配置

编辑 `src/services/githubAuth.js` 文件：

```javascript
// 将 'your_github_client_id' 替换为你的实际Client ID
const GITHUB_CLIENT_ID = 'your_actual_client_id_here'
```

## 4. 后端API配置（可选）

如果需要完整的OAuth流程，需要实现后端API来处理token交换：

### 创建后端API端点：
- `POST /api/auth/github/callback` - 处理授权码交换
- `GET /api/auth/user` - 获取当前用户信息

### 示例后端代码（Node.js/Express）：

```javascript
const express = require('express')
const axios = require('axios')

const app = express()

app.post('/api/auth/github/callback', async (req, res) => {
  try {
    const { code } = req.body
    
    // 交换授权码为访问令牌
    const tokenResponse = await axios.post('https://github.com/login/oauth/access_token', {
      client_id: process.env.GITHUB_CLIENT_ID,
      client_secret: process.env.GITHUB_CLIENT_SECRET,
      code: code
    }, {
      headers: {
        'Accept': 'application/json'
      }
    })
    
    const { access_token } = tokenResponse.data
    
    // 获取用户信息
    const userResponse = await axios.get('https://api.github.com/user', {
      headers: {
        'Authorization': `token ${access_token}`,
        'Accept': 'application/vnd.github.v3+json'
      }
    })
    
    res.json({
      user: userResponse.data,
      access_token
    })
    
  } catch (error) {
    res.status(500).json({ error: '认证失败' })
  }
})
```

## 5. 环境变量配置

创建 `.env` 文件：

```env
# GitHub OAuth配置
GITHUB_CLIENT_ID=your_client_id_here
GITHUB_CLIENT_SECRET=your_client_secret_here

# 应用配置
VITE_APP_URL=http://localhost:5173
```

## 6. 安全注意事项

1. **Client Secret**: 永远不要在前端代码中暴露Client Secret
2. **HTTPS**: 生产环境必须使用HTTPS
3. **State参数**: 已实现CSRF保护
4. **Token存储**: 使用安全的token存储方式

## 7. 测试流程

1. 启动开发服务器：`npm run dev`
2. 访问 `http://localhost:5173/login`
3. 点击"使用GitHub登录"
4. 授权应用访问你的GitHub账号
5. 成功后会跳转到主页

## 8. 生产环境配置

部署到生产环境时，需要：

1. 更新GitHub OAuth应用的URL：
   - **Homepage URL**: `https://yourdomain.com`
   - **Authorization callback URL**: `https://yourdomain.com/auth/callback`

2. 更新环境变量：
   ```env
   GITHUB_CLIENT_ID=your_production_client_id
   VITE_APP_URL=https://yourdomain.com
   ```

3. 确保使用HTTPS协议

## 9. 故障排除

### 常见问题：

1. **"Invalid state parameter"**
   - 检查浏览器是否支持localStorage
   - 清除浏览器缓存

2. **"Missing authorization code"**
   - 检查回调URL配置是否正确
   - 确保GitHub OAuth应用配置正确

3. **CORS错误**
   - 确保后端API配置了正确的CORS头
   - 检查域名配置

### 调试技巧：

1. 打开浏览器开发者工具
2. 查看Network标签页的请求
3. 检查Console标签页的错误信息
4. 验证localStorage中的状态

## 10. 更多资源

- [GitHub OAuth文档](https://docs.github.com/en/developers/apps/building-oauth-apps)
- [OAuth 2.0规范](https://tools.ietf.org/html/rfc6749)
- [Vue.js认证最佳实践](https://vuejs.org/guide/best-practices/security.html)
