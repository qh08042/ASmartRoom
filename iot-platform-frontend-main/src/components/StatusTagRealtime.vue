<!-- 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变页面结构或业务逻辑。 -->
<!-- 定义 Vue 模板区域，用于展示智能鸟舍前端界面。 -->
<template>
  <!-- 渲染智能鸟舍前端模板内容，此处根据上下文推测。 -->
  <el-tag :type="current.type" effect="light" round>
    <!-- 输出响应式文本，展示智能鸟舍页面数据。 -->
    {{ current.label }}
  </el-tag>
</template>

<script setup>
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import { computed } from 'vue'

/**
 * 文件作用：实时状态标签组件，用于控制中心和报警页面展示执行结果、在线状态和开关状态。
 * 所属流程：后端实时状态字段 -> 中文标签 -> 页面状态提示。
 */
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const props = defineProps({
  // 执行 StatusTagRealtime.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  status: {
    // 执行 StatusTagRealtime.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    type: [String, Number],
    // 执行 StatusTagRealtime.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    default: ''
  }
})

// 声明变量，保存智能鸟舍业务流程中的中间数据。
const statusMap = {
  // 执行 StatusTagRealtime.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  online: { type: 'success', label: '在线' },
  // 执行 StatusTagRealtime.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  offline: { type: 'danger', label: '离线' },
  // 执行 StatusTagRealtime.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  active: { type: 'danger', label: '告警中' },
  // 执行 StatusTagRealtime.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  resolved: { type: 'success', label: '已恢复' },
  // 执行 StatusTagRealtime.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  info: { type: 'info', label: '提示' },
  // 执行 StatusTagRealtime.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  warning: { type: 'warning', label: '警告' },
  // 执行 StatusTagRealtime.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  critical: { type: 'danger', label: '严重' },
  // 执行 StatusTagRealtime.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  success: { type: 'success', label: '成功' },
  // 执行 StatusTagRealtime.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  failed: { type: 'danger', label: '失败' },
  // 执行 StatusTagRealtime.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  pending: { type: 'warning', label: '待执行' },
  // 执行 StatusTagRealtime.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  queued: { type: 'warning', label: '已入队' },
  // 执行 StatusTagRealtime.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  on: { type: 'success', label: '开启' },
  // 执行 StatusTagRealtime.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  off: { type: 'info', label: '关闭' },
  // 执行 StatusTagRealtime.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  heat: { type: 'danger', label: '制热' },
  // 执行 StatusTagRealtime.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  cool: { type: 'primary', label: '制冷' },
  // 执行 StatusTagRealtime.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  admin: { type: 'danger', label: '管理员' },
  // 执行 StatusTagRealtime.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  user: { type: 'info', label: '普通用户' },
  // 执行 StatusTagRealtime.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  1: { type: 'success', label: '已开启' },
  // 执行 StatusTagRealtime.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  0: { type: 'info', label: '已关闭' }
}

// 声明变量，保存智能鸟舍业务流程中的中间数据。
const current = computed(() => {
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const key = String(props.status ?? '')
  // 返回当前函数处理结果，供调用方继续使用。
  return statusMap[key] || { type: 'info', label: key || '--' }
})
</script>
