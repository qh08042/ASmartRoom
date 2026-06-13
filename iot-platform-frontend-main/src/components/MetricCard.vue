<!-- 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变页面结构或业务逻辑。 -->
<!-- 定义 Vue 模板区域，用于展示智能鸟舍前端界面。 -->
<template>
  <!-- 渲染卡片容器，承载智能鸟舍页面信息块。 -->
  <el-card shadow="hover" class="metric-card" :style="{ '--metric-accent': accent }">
    <!-- 渲染布局容器，排列智能鸟舍页面元素。 -->
    <div class="metric-label">{{ label }}</div>
    <!-- 渲染布局容器，排列智能鸟舍页面元素。 -->
    <div class="metric-value">
      <!-- 渲染行内文本，展示智能鸟舍状态或说明。 -->
      <span>{{ valueDisplay }}</span>
      <!-- 渲染智能鸟舍前端模板内容，此处根据上下文推测。 -->
      <small v-if="unit">{{ unit }}</small>
    </div>
    <!-- 渲染布局容器，排列智能鸟舍页面元素。 -->
    <div v-if="hint" class="metric-hint">{{ hint }}</div>
  </el-card>
</template>

<script setup>
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import { computed } from 'vue'

/**
 * 文件作用：实时指标卡片组件，用于展示温度、湿度、粒子浓度等关键数值。
 * 所属流程：仪表盘汇总数据 -> MetricCard -> 指标卡片展示。
 */
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const props = defineProps({
  // label 为指标名称，例如温度、湿度或粒子浓度。
  // 执行 MetricCard.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  label: {
    // 执行 MetricCard.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    type: String,
    // 执行 MetricCard.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    default: ''
  },
  // 执行 MetricCard.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  value: {
    // 执行 MetricCard.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    type: [String, Number],
    // 执行 MetricCard.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    default: '--'
  },
  // 执行 MetricCard.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  unit: {
    // 执行 MetricCard.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    type: String,
    // 执行 MetricCard.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    default: ''
  },
  // 执行 MetricCard.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  hint: {
    // 执行 MetricCard.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    type: String,
    // 执行 MetricCard.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    default: ''
  },
  // 执行 MetricCard.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  accent: {
    // 执行 MetricCard.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    type: String,
    // 执行 MetricCard.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    default: '#1f6fb2'
  }
})

// 声明变量，保存智能鸟舍业务流程中的中间数据。
const valueDisplay = computed(() => {
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (props.value === undefined || props.value === null || props.value === '') {
    // 返回当前函数处理结果，供调用方继续使用。
    return '--'
  }

  // 返回当前函数处理结果，供调用方继续使用。
  return props.value
})
</script>

<style scoped>
/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.metric-card {
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  border-radius: 18px;
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  border: 1px solid #d8e5f3;
  /* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
  position: relative;
  /* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
  overflow: hidden;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.metric-card::before {
  /* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
  content: '';
  /* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
  position: absolute;
  /* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
  inset: 0 auto 0 0;
  /* 设置尺寸约束，保证智能鸟舍页面模块稳定显示。 */
  width: 4px;
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  background: var(--metric-accent);
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.metric-label {
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  color: #64748b;
  /* 设置文字样式，提升智能鸟舍页面信息可读性。 */
  font-size: 14px;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.metric-value {
  /* 设置间距，调整智能鸟舍页面元素之间的距离。 */
  margin-top: 14px;
  /* 设置显示布局方式，影响智能鸟舍页面元素排列。 */
  display: flex;
  /* 设置布局对齐规则，使智能鸟舍页面内容排列整齐。 */
  align-items: flex-end;
  /* 设置间距，调整智能鸟舍页面元素之间的距离。 */
  gap: 6px;
  /* 设置文字样式，提升智能鸟舍页面信息可读性。 */
  font-size: 30px;
  /* 设置文字样式，提升智能鸟舍页面信息可读性。 */
  font-weight: 700;
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  color: #163047;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.metric-value small {
  /* 设置文字样式，提升智能鸟舍页面信息可读性。 */
  font-size: 14px;
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  color: #64748b;
  /* 设置间距，调整智能鸟舍页面元素之间的距离。 */
  margin-bottom: 4px;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.metric-hint {
  /* 设置间距，调整智能鸟舍页面元素之间的距离。 */
  margin-top: 12px;
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  color: #6b7280;
  /* 设置文字样式，提升智能鸟舍页面信息可读性。 */
  font-size: 13px;
}
</style>
