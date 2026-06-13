// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import { createRouter, createWebHistory } from 'vue-router'

// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import { pinia } from '../stores'
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import { useAuthStore } from '../stores/auth'

/**
 * 文件作用：前端路由配置，定义登录、仪表盘、设备、控制、报警和用户管理页面。
 * 所属流程：用户访问页面 -> 路由守卫校验 token 和角色 -> 渲染对应业务视图。
 */

// 声明变量，保存智能鸟舍业务流程中的中间数据。
const routes = [
  // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
  {
    // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
    path: '/login',
    // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
    name: 'login',
    // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
    component: () => import('../views/login/LoginView.vue'),
    // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
    meta: {
      // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
      title: '\u767b\u5f55',
      // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
      guestOnly: true
    }
  },
  // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
  {
    // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
    path: '/',
    // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
    component: () => import('../layouts/BirdhouseLayout.vue'),
    // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
    redirect: '/login',
    // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
    meta: {
      // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
      requiresAuth: true
    },
    // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
    children: [
      // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
      {
        // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
        path: 'dashboard',
        // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
        name: 'dashboard',
        // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
        component: () => import('../views/dashboard/DashboardLiveView.vue'),
        // 仪表盘展示双鸟舍实时环境、设备在线状态和最近告警。
        // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
        meta: { title: '\u4eea\u8868\u76d8' }
      },
      // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
      {
        // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
        path: 'devices',
        // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
        name: 'devices',
        // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
        component: () => import('../views/devices/DeviceListLiveView.vue'),
        // 设备管理页面展示设备档案、在线状态和最新上报值。
        // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
        meta: { title: '\u8bbe\u5907\u7ba1\u7406' }
      },
      // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
      {
        // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
        path: 'devices/:deviceId',
        // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
        name: 'device-detail',
        // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
        component: () => import('../views/devices/DeviceDetailLiveView.vue'),
        // 设备详情页面展示单台设备基本信息、最新状态和历史遥测曲线。
        // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
        meta: { title: '\u8bbe\u5907\u8be6\u60c5' }
      },
      // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
      {
        // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
        path: 'control',
        // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
        name: 'control',
        // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
        component: () => import('../views/control/ControlLiveView.vue'),
        // 控制中心用于执行器手动控制、阈值查看/编辑和控制日志展示。
        // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
        meta: { title: '\u63a7\u5236\u4e2d\u5fc3' }
      },
      // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
      {
        // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
        path: 'alarms',
        // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
        name: 'alarms',
        // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
        component: () => import('../views/alarms/AlarmLiveView.vue'),
        // 告警管理页面展示规则引擎生成的异常和恢复记录。
        // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
        meta: { title: '\u544a\u8b66\u7ba1\u7406' }
      },
      // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
      {
        // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
        path: 'users',
        // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
        name: 'users',
        // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
        component: () => import('../views/users/UserView.vue'),
        // 用户管理只允许管理员访问，普通用户会被路由守卫重定向到仪表盘。
        // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
        meta: { title: '\u7528\u6237\u7ba1\u7406', roles: ['admin'] }
      },
    ]
  }
]

// 声明变量，保存智能鸟舍业务流程中的中间数据。
const router = createRouter({
  // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
  history: createWebHistory(),
  // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
  routes
})

// 注册接口路由，将 HTTP 请求转交给智能鸟舍控制器处理。
router.beforeEach((to) => {
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const authStore = useAuthStore(pinia)
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const requiresAuth = to.matched.some((record) => record.meta.requiresAuth)
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const guestOnly = to.matched.some((record) => record.meta.guestOnly)

  // 已登录用户访问登录页时直接进入仪表盘，避免重复登录。
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (guestOnly && authStore.isLoggedIn) {
    // 返回当前函数处理结果，供调用方继续使用。
    return '/dashboard'
  }

  // 需要登录的页面必须存在有效 token 和用户信息，否则跳转登录页。
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (requiresAuth && !authStore.isLoggedIn) {
    // 返回当前函数处理结果，供调用方继续使用。
    return {
      // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
      path: '/login',
      // 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
      query: to.fullPath && to.fullPath !== '/' ? { redirect: to.fullPath } : {}
    }
  }

  // roles 用于控制管理员专属页面，例如用户管理。
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (to.meta.roles && !to.meta.roles.includes(authStore.role)) {
    // 返回当前函数处理结果，供调用方继续使用。
    return '/dashboard'
  }

  // 返回当前函数处理结果，供调用方继续使用。
  return true
})

// 执行 index.js 中的智能鸟舍业务代码，此处根据上下文推测。
export default router
