# Smart Birdhouse Frontend

基于 Vue 3、Element Plus 和 ECharts 的商用智能鸟舍管理前端。

## 技术栈

- Vue 3
- Vue Router
- Pinia
- Axios
- Element Plus
- ECharts
- Vite

## 页面清单

- 登录页
- Dashboard 首页
- 设备管理页
- 设备详情页
- 控制页
- 告警页
- 用户管理页
- 阈值配置页

## 环境变量

复制 `.env.example` 为 `.env`，按本地后端地址修改：

```env
VITE_API_BASE=http://127.0.0.1:3000
```

前端会自动把请求拼接为 `${VITE_API_BASE}/api/v1`。

## 安装依赖

```bash
npm install
```

## 开发启动

```bash
npm run dev
```

默认开发地址通常为 `http://127.0.0.1:5173`。

## 生产构建

```bash
npm run build
```

构建产物输出到 `dist/`，后续可由 Node.js 后端统一托管。

## 联调说明

1. 先启动 MySQL、后端服务和 Mosquitto。
2. 确认后端可访问 `http://127.0.0.1:3000/api/v1/health`。
3. 启动前端并访问登录页。
4. 使用默认管理员账号登录：
   - 用户名：`admin`
   - 密码：`123456`

## 演示重点

- Dashboard 查看温度、湿度、粒子浓度和告警概览
- 设备管理查看鸟舍设备在线状态和最近数据
- 控制页切换自动模式并执行手动控制
- 告警页查看超限记录
- 阈值配置页修改自动联动阈值
