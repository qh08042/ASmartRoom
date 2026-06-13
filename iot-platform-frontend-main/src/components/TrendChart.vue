<!-- 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变页面结构或业务逻辑。 -->
<!-- 定义 Vue 模板区域，用于展示智能鸟舍前端界面。 -->
<template>
  <!-- 渲染布局容器，排列智能鸟舍页面元素。 -->
  <div ref="chartRef" class="chart-container" :style="{ height }"></div>
</template>

<script setup>
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import { nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import * as echarts from 'echarts'

// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import { formatDateTime } from '../utils/format'

/**
 * 文件作用：ECharts 折线图组件，用于展示设备历史遥测曲线。
 * 所属流程：历史遥测接口 -> 时间序列数据 -> 温度/湿度/粒子趋势图。
 */
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const props = defineProps({
  // data 为历史点位数组，通常包含 recordTime/ts 和 value。
  // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  data: {
    // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    type: Array,
    // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
    default: () => []
  },
  // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  title: {
    // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    type: String,
    // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    default: ''
  },
  // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  unit: {
    // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    type: String,
    // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    default: ''
  },
  // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  color: {
    // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    type: String,
    // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    default: '#1f6fb2'
  },
  // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  height: {
    // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    type: String,
    // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    default: '280px'
  }
})

// 声明变量，保存智能鸟舍业务流程中的中间数据。
const chartRef = ref(null)
// 声明变量，保存智能鸟舍业务流程中的中间数据。
let chartInstance = null
// 声明变量，保存智能鸟舍业务流程中的中间数据。
let resizeObserver = null

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function ensureChart() {
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (chartInstance) {
    // 返回当前函数处理结果，供调用方继续使用。
    return true
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!chartRef.value) {
    // 返回当前函数处理结果，供调用方继续使用。
    return false
  }

  // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  chartInstance = echarts.init(chartRef.value)
  // 返回当前函数处理结果，供调用方继续使用。
  return true
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function renderChart() {
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!ensureChart()) {
    // 返回当前函数处理结果，供调用方继续使用。
    return
  }

  // 将后端历史记录转换为图表横轴时间和纵轴数值。
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const points = Array.isArray(props.data) ? props.data : []
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const xAxisData = points.map((item) => formatDateTime(item.recordTime || item.ts))
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const yAxisData = points.map((item) => Number(item.value))

  // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  chartInstance.setOption(
    // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    {
      // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
      color: [props.color],
      // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
      grid: {
        // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
        left: 38,
        // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
        right: 24,
        // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
        top: 48,
        // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
        bottom: 30
      },
      // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
      title: {
        // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
        text: props.title,
        // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
        left: 16,
        // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
        top: 10,
        // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
        textStyle: {
          // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
          fontSize: 15,
          // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
          fontWeight: 700,
          // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
          color: '#163047'
        }
      },
      // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
      tooltip: {
        // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
        trigger: 'axis'
      },
      // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
      xAxis: {
        // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
        type: 'category',
        // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
        boundaryGap: false,
        // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
        data: xAxisData,
        // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
        axisLabel: {
          // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
          color: '#6b7280',
          // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
          formatter: (value) => value.slice(11, 16)
        }
      },
      // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
      yAxis: {
        // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
        type: 'value',
        // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
        name: props.unit,
        // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
        axisLabel: {
          // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
          color: '#6b7280'
        },
        // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
        splitLine: {
          // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
          lineStyle: {
            // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
            color: '#e4edf6'
          }
        }
      },
      // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
      graphic: points.length
        // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
        ? undefined
        // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
        : {
            // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
            type: 'text',
            // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
            left: 'center',
            // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
            top: 'middle',
            // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
            style: {
              // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
              text: '暂无数据',
              // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
              fontSize: 14,
              // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
              fill: '#94a3b8'
            }
          },
      // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
      series: [
        // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
        {
          // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
          type: 'line',
          // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
          smooth: true,
          // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
          showSymbol: false,
          // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
          areaStyle: {
            // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
            color: props.color + '22'
          },
          // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
          lineStyle: {
            // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
            width: 3
          },
          // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
          data: yAxisData
        }
      ]
    },
    // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    { notMerge: true }
  )
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function resizeChart() {
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (chartInstance) {
    // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    chartInstance.resize()
  }
}

// 注册 Vue 响应式逻辑，驱动智能鸟舍前端页面更新。
watch(
  // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
  () => [props.data, props.title, props.unit, props.color],
  // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
  () => {
    // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    nextTick(renderChart)
  },
  // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  { deep: true }
)

// 注册 Vue 响应式逻辑，驱动智能鸟舍前端页面更新。
onMounted(() => {
  // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  nextTick(renderChart)

  // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
  resizeObserver = new ResizeObserver(() => {
    // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    resizeChart()
  })

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (chartRef.value) {
    // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    resizeObserver.observe(chartRef.value)
  }

  // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  window.addEventListener('resize', resizeChart)
})

// 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
onUnmounted(() => {
  // 组件销毁时释放图表实例和监听器，避免页面切换后残留资源。
  // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  window.removeEventListener('resize', resizeChart)

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (resizeObserver) {
    // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    resizeObserver.disconnect()
    // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    resizeObserver = null
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (chartInstance) {
    // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    chartInstance.dispose()
    // 执行 TrendChart.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    chartInstance = null
  }
})
</script>

<style scoped>
/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.chart-container {
  /* 设置尺寸约束，保证智能鸟舍页面模块稳定显示。 */
  width: 100%;
}
</style>
