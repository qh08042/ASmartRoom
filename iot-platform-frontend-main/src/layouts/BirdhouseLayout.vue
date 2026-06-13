<!-- 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变页面结构或业务逻辑。 -->
<!-- 定义 Vue 模板区域，用于展示智能鸟舍前端界面。 -->
<template>
  <!-- 渲染布局容器，排列智能鸟舍页面元素。 -->
  <div class="layout-shell">
    <!-- 渲染智能鸟舍前端模板内容，此处根据上下文推测。 -->
    <aside class="layout-aside">
      <!-- 渲染布局容器，排列智能鸟舍页面元素。 -->
      <div class="brand-block">
        <!-- 渲染布局容器，排列智能鸟舍页面元素。 -->
        <div class="brand-title">{{ appStore.systemName }}</div>
        <!-- 渲染布局容器，排列智能鸟舍页面元素。 -->
        <div class="brand-subtitle">物联网接入 · 自动联动 · 可视化管理</div>
      </div>

      <!-- 渲染智能鸟舍前端模板内容，此处根据上下文推测。 -->
      <el-menu :default-active="activeMenu" router class="layout-menu">
        <!-- 渲染智能鸟舍前端模板内容，此处根据上下文推测。 -->
        <el-menu-item v-for="item in visibleMenus" :key="item.path" :index="item.path">
          <!-- 渲染智能鸟舍前端模板内容，此处根据上下文推测。 -->
          <el-icon><component :is="item.icon" /></el-icon>
          <!-- 渲染行内文本，展示智能鸟舍状态或说明。 -->
          <span>{{ item.label }}</span>
        </el-menu-item>
      </el-menu>
    </aside>

    <!-- 渲染布局容器，排列智能鸟舍页面元素。 -->
    <div class="layout-main">
      <!-- 渲染智能鸟舍前端模板内容，此处根据上下文推测。 -->
      <header class="layout-header">
        <!-- 渲染布局容器，排列智能鸟舍页面元素。 -->
        <div>
          <!-- 渲染布局容器，排列智能鸟舍页面元素。 -->
          <div class="header-title">{{ route.meta.title || appStore.systemName }}</div>
          
        </div>

        <!-- 渲染布局容器，排列智能鸟舍页面元素。 -->
        <div class="header-actions">
          <!-- 渲染智能鸟舍前端模板内容，此处根据上下文推测。 -->
          <el-tag type="primary" effect="light">{{ roleLabel }}</el-tag>
          <!-- 渲染行内文本，展示智能鸟舍状态或说明。 -->
          <span class="user-name">{{ authStore.displayName }}</span>
          <!-- 渲染按钮，触发智能鸟舍页面操作。 -->
          <el-button type="primary" plain @click="handleLogout">退出登录</el-button>
        </div>
      </header>

      <!-- 渲染智能鸟舍前端模板内容，此处根据上下文推测。 -->
      <main class="layout-content">
        <!-- 显示当前路由匹配的智能鸟舍页面组件。 -->
        <router-view />
      </main>
    </div>
  </div>
</template>

<script setup>
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import { computed } from 'vue'
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import { useRoute, useRouter } from 'vue-router'
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import { Bell, Cpu, DataBoard, Operation, User } from '@element-plus/icons-vue'

// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import { useAppStore } from '../stores/app'
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import { useAuthStore } from '../stores/auth'

/**
 * 文件作用：智能鸟舍后台主布局，提供侧边菜单、顶部用户信息和页面容器。
 * 所属流程：登录后进入后台 -> 按角色显示菜单 -> 渲染业务页面。
 */
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const route = useRoute()
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const router = useRouter()
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const authStore = useAuthStore()
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const appStore = useAppStore()

// 声明变量，保存智能鸟舍业务流程中的中间数据。
const menus = [
  // 执行 BirdhouseLayout.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  { path: '/dashboard', label: '仪表盘', icon: DataBoard },
  // 执行 BirdhouseLayout.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  { path: '/devices', label: '设备管理', icon: Cpu },
  // 执行 BirdhouseLayout.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  { path: '/control', label: '控制中心', icon: Operation },
  // 执行 BirdhouseLayout.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  { path: '/alarms', label: '告警管理', icon: Bell },
  // 执行 BirdhouseLayout.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  { path: '/users', label: '用户管理', icon: User, roles: ['admin'] }
]

// 用户管理菜单只对管理员显示，普通用户仍可访问设备、控制、报警等业务页面。
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const visibleMenus = computed(() => menus.filter((item) => !item.roles || item.roles.includes(authStore.role)))

// 声明变量，保存智能鸟舍业务流程中的中间数据。
const activeMenu = computed(() => {
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (route.path.startsWith('/devices/')) {
    // 返回当前函数处理结果，供调用方继续使用。
    return '/devices'
  }

  // 返回当前函数处理结果，供调用方继续使用。
  return route.path
})

// 声明变量，保存智能鸟舍业务流程中的中间数据。
const roleLabel = computed(() => {
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (authStore.role === 'admin') {
    // 返回当前函数处理结果，供调用方继续使用。
    return '管理员'
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (authStore.role === 'user') {
    // 返回当前函数处理结果，供调用方继续使用。
    return '普通用户'
  }

  // 返回当前函数处理结果，供调用方继续使用。
  return '访客'
})

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function handleLogout() {
  // 退出登录时清空 Pinia 和 localStorage 中的会话信息。
  // 执行 BirdhouseLayout.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  authStore.clearSession()
  // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
  await router.replace('/login')
}
</script>

<style scoped>
/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.layout-shell {
  /* 设置尺寸约束，保证智能鸟舍页面模块稳定显示。 */
  min-height: 100vh;
  /* 设置显示布局方式，影响智能鸟舍页面元素排列。 */
  display: grid;
  /* 设置布局对齐规则，使智能鸟舍页面内容排列整齐。 */
  grid-template-columns: 250px 1fr;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.layout-aside {
  /* 设置间距，调整智能鸟舍页面元素之间的距离。 */
  padding: 22px 16px;
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  background:
    /* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
    linear-gradient(180deg, rgba(255, 255, 255, 0.06), rgba(255, 255, 255, 0)),
    /* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
    linear-gradient(180deg, #12304e 0%, #163b5f 100%);
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  color: #fff;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.brand-block {
  /* 设置间距，调整智能鸟舍页面元素之间的距离。 */
  padding: 10px 10px 22px;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.brand-title {
  /* 设置文字样式，提升智能鸟舍页面信息可读性。 */
  font-size: 22px;
  /* 设置文字样式，提升智能鸟舍页面信息可读性。 */
  font-weight: 700;
  /* 设置文字样式，提升智能鸟舍页面信息可读性。 */
  line-height: 1.4;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.brand-subtitle {
  /* 设置间距，调整智能鸟舍页面元素之间的距离。 */
  margin-top: 8px;
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  color: rgba(255, 255, 255, 0.7);
  /* 设置文字样式，提升智能鸟舍页面信息可读性。 */
  font-size: 13px;
  /* 设置文字样式，提升智能鸟舍页面信息可读性。 */
  line-height: 1.6;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.layout-menu {
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  border-right: none;
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  background: transparent;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.layout-menu :deep(.el-menu-item) {
  /* 设置尺寸约束，保证智能鸟舍页面模块稳定显示。 */
  height: 46px;
  /* 设置间距，调整智能鸟舍页面元素之间的距离。 */
  margin-bottom: 8px;
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  border-radius: 12px;
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  color: rgba(255, 255, 255, 0.82);
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.layout-menu :deep(.el-menu-item.is-active) {
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  background: rgba(255, 255, 255, 0.14);
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  color: #fff;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.layout-main {
  /* 设置显示布局方式，影响智能鸟舍页面元素排列。 */
  display: flex;
  /* 设置布局对齐规则，使智能鸟舍页面内容排列整齐。 */
  flex-direction: column;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.layout-header {
  /* 设置显示布局方式，影响智能鸟舍页面元素排列。 */
  display: flex;
  /* 设置布局对齐规则，使智能鸟舍页面内容排列整齐。 */
  justify-content: space-between;
  /* 设置布局对齐规则，使智能鸟舍页面内容排列整齐。 */
  align-items: center;
  /* 设置间距，调整智能鸟舍页面元素之间的距离。 */
  gap: 16px;
  /* 设置间距，调整智能鸟舍页面元素之间的距离。 */
  padding: 18px 24px;
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  background: rgba(255, 255, 255, 0.82);
  /* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
  backdrop-filter: blur(14px);
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  border-bottom: 1px solid #d8e5f3;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.header-title {
  /* 设置文字样式，提升智能鸟舍页面信息可读性。 */
  font-size: 22px;
  /* 设置文字样式，提升智能鸟舍页面信息可读性。 */
  font-weight: 700;
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  color: #163047;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.header-subtitle {
  /* 设置间距，调整智能鸟舍页面元素之间的距离。 */
  margin-top: 6px;
  /* 设置文字样式，提升智能鸟舍页面信息可读性。 */
  font-size: 13px;
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  color: #64748b;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.header-actions {
  /* 设置显示布局方式，影响智能鸟舍页面元素排列。 */
  display: flex;
  /* 设置布局对齐规则，使智能鸟舍页面内容排列整齐。 */
  align-items: center;
  /* 设置间距，调整智能鸟舍页面元素之间的距离。 */
  gap: 12px;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.user-name {
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  color: #3b4d5f;
  /* 设置文字样式，提升智能鸟舍页面信息可读性。 */
  font-weight: 600;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.layout-content {
  /* 设置间距，调整智能鸟舍页面元素之间的距离。 */
  padding: 24px;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
@media (max-width: 960px) {
  /* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
  .layout-shell {
    /* 设置布局对齐规则，使智能鸟舍页面内容排列整齐。 */
    grid-template-columns: 1fr;
  }

  /* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
  .layout-header {
    /* 设置布局对齐规则，使智能鸟舍页面内容排列整齐。 */
    flex-direction: column;
    /* 设置布局对齐规则，使智能鸟舍页面内容排列整齐。 */
    align-items: flex-start;
  }

  /* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
  .layout-content {
    /* 设置间距，调整智能鸟舍页面元素之间的距离。 */
    padding: 16px;
  }
}
</style>
