# 安装和运行指南

## 环境要求

在运行这个Vue项目之前，你需要安装Node.js和npm。

## 安装Node.js

### 方法1: 官网下载（推荐）
1. 访问 [Node.js官网](https://nodejs.org/)
2. 下载LTS版本（长期支持版本）
3. 运行安装程序并按照提示完成安装

### 方法2: 使用Homebrew（macOS）
```bash
# 安装Homebrew（如果还没有安装）
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# 使用Homebrew安装Node.js
brew install node
```

### 方法3: 使用nvm（推荐开发者）
```bash
# 安装nvm
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash

# 重启终端或执行
source ~/.bashrc

# 安装最新LTS版本的Node.js
nvm install --lts
nvm use --lts
```

## 验证安装

安装完成后，在终端中运行以下命令验证：

```bash
node --version
npm --version
```

你应该看到类似这样的输出：
```
v18.17.0
9.6.7
```

## 运行项目

### 1. 进入项目目录
```bash
cd /Users/ningz/IdeaProjects/LineView
```

### 2. 安装项目依赖
```bash
npm install
```

这个命令会安装以下主要依赖：
- Vue 3.3.8
- Vue Router 4.2.5
- Pinia 2.1.7
- ECharts 5.4.3
- TailwindCSS 3.3.6
- Vite 5.0.0

### 3. 启动开发服务器
```bash
npm run dev
```

### 4. 访问应用
开发服务器启动后，打开浏览器访问：
```
http://localhost:3000
```

## 可用的npm命令

- `npm run dev` - 启动开发服务器
- `npm run build` - 构建生产版本
- `npm run preview` - 预览构建结果

## 项目特性

✅ **已实现的功能：**
- 响应式布局设计
- UI测试模块（任务管理、成功率统计、报告展示）
- 接口测试模块（API管理、响应时间监控）
- 性能测试模块（指标监控、负载测试配置）
- ECharts图表集成（饼图、折线图、柱状图）
- 路由导航和页面切换
- 现代化UI设计

## 故障排除

### 常见问题

**Q: npm install 失败？**
A: 尝试清除npm缓存：`npm cache clean --force`

**Q: 端口3000被占用？**
A: Vite会自动寻找可用端口，或者修改vite.config.js中的端口配置

**Q: 图表显示异常？**
A: 确保浏览器支持ES6+，建议使用Chrome、Firefox、Safari最新版本

**Q: 样式不生效？**
A: 检查TailwindCSS是否正确配置，确保postcss.config.js存在

### 开发环境建议

- **代码编辑器**: VS Code + Vetur/Volar插件
- **浏览器**: Chrome DevTools进行调试
- **Node.js版本**: 推荐使用LTS版本

## 下一步

安装完成后，你可以：

1. 查看 `README.md` 了解项目详情
2. 阅读 `DEVELOPMENT.md` 学习开发规范
3. 开始自定义和扩展功能

## 技术支持

如果在安装或运行过程中遇到问题，请：

1. 检查Node.js和npm版本是否符合要求
2. 确保网络连接正常（npm下载依赖需要网络）
3. 查看终端错误信息
4. 参考项目文档或创建Issue

---

**祝你使用愉快！** 🚀
