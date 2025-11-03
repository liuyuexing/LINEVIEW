// GitHub OAuth配置
const GITHUB_CLIENT_ID = 'your_github_client_id' // 需要替换为实际的GitHub OAuth App Client ID
const GITHUB_REDIRECT_URI = window.location.origin + '/auth/callback'
const GITHUB_SCOPE = 'read:user user:email'

class GitHubAuthService {
  constructor() {
    this.clientId = GITHUB_CLIENT_ID
    this.redirectUri = GITHUB_REDIRECT_URI
    this.scope = GITHUB_SCOPE
  }

  // 获取GitHub授权URL
  getAuthUrl() {
    const params = new URLSearchParams({
      client_id: this.clientId,
      redirect_uri: this.redirectUri,
      scope: this.scope,
      state: this.generateState()
    })
    
    return `https://github.com/login/oauth/authorize?${params.toString()}`
  }

  // 生成随机state参数防止CSRF攻击
  generateState() {
    const state = Math.random().toString(36).substring(2, 15)
    localStorage.setItem('github_oauth_state', state)
    return state
  }

  // 验证state参数
  validateState(state) {
    const savedState = localStorage.getItem('github_oauth_state')
    localStorage.removeItem('github_oauth_state')
    return state === savedState
  }

  // 处理授权回调
  async handleCallback(code, state) {
    if (!this.validateState(state)) {
      throw new Error('Invalid state parameter')
    }

    try {
      // 在实际项目中，这里需要调用后端API来交换access token
      // 由于这是前端演示，我们使用模拟数据
      const userData = await this.getMockUserData()
      return userData
    } catch (error) {
      console.error('GitHub认证失败:', error)
      throw error
    }
  }

  // 获取用户信息（模拟）
  async getMockUserData() {
    // 模拟API调用延迟
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    return {
      id: '12345',
      username: 'testuser',
      email: 'test@example.com',
      avatar: 'https://avatars.githubusercontent.com/u/12345?v=4',
      name: 'Test User',
      loginTime: new Date().toISOString(),
      provider: 'github'
    }
  }

  // 实际的GitHub API调用（需要后端支持）
  async exchangeCodeForToken(code) {
    const response = await fetch('/api/auth/github/callback', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ code })
    })

    if (!response.ok) {
      throw new Error('Failed to exchange code for token')
    }

    return await response.json()
  }

  // 获取GitHub用户信息
  async getGitHubUserInfo(accessToken) {
    const response = await fetch('https://api.github.com/user', {
      headers: {
        'Authorization': `token ${accessToken}`,
        'Accept': 'application/vnd.github.v3+json'
      }
    })

    if (!response.ok) {
      throw new Error('Failed to get GitHub user info')
    }

    return await response.json()
  }

  // 获取GitHub用户邮箱
  async getGitHubUserEmails(accessToken) {
    const response = await fetch('https://api.github.com/user/emails', {
      headers: {
        'Authorization': `token ${accessToken}`,
        'Accept': 'application/vnd.github.v3+json'
      }
    })

    if (!response.ok) {
      throw new Error('Failed to get GitHub user emails')
    }

    const emails = await response.json()
    return emails.find(email => email.primary)?.email || emails[0]?.email
  }

  // 检查URL中是否有授权码
  checkForAuthCode() {
    const urlParams = new URLSearchParams(window.location.search)
    const code = urlParams.get('code')
    const state = urlParams.get('state')
    
    if (code && state) {
      // 清除URL中的参数
      const newUrl = window.location.pathname
      window.history.replaceState({}, document.title, newUrl)
      
      return { code, state }
    }
    
    return null
  }
}

// 创建单例实例
const githubAuthService = new GitHubAuthService()

export default githubAuthService
