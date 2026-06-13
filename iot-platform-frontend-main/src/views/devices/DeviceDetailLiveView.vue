<!-- 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变页面结构或业务逻辑。 -->
<!-- 定义 Vue 模板区域，用于展示智能鸟舍前端界面。 -->
<template>
  <!-- 渲染布局容器，排列智能鸟舍页面元素。 -->
  <div class="page-shell" v-loading="loading">
    <!-- 渲染布局容器，排列智能鸟舍页面元素。 -->
    <div class="page-actions">
      <!-- 渲染按钮，触发智能鸟舍页面操作。 -->
      <el-button @click="router.push('/devices')">返回设备列表</el-button>
      <!-- 渲染按钮，触发智能鸟舍页面操作。 -->
      <el-button type="primary" @click="loadDetail">刷新</el-button>
    </div>

    <!-- 渲染页面区块，组织智能鸟舍界面内容。 -->
    <section class="detail-grid">
      <!-- 渲染卡片容器，承载智能鸟舍页面信息块。 -->
      <el-card shadow="never">
        <!-- 定义 Vue 模板区域，用于展示智能鸟舍前端界面。 -->
        <template #header>
          <!-- 渲染布局容器，排列智能鸟舍页面元素。 -->
          <div class="panel-header">基本信息</div>
        </template>
        <el-descriptions :column="2" border>
          <el-descriptions-item label="设备 ID">{{ device.deviceId }}</el-descriptions-item>
          <el-descriptions-item label="设备名称">{{ device.deviceName }}</el-descriptions-item>
          <el-descriptions-item label="设备类型">{{ formatDeviceTypeClean(device.deviceType) }}</el-descriptions-item>
          <el-descriptions-item label="鸟舍编号">{{ device.birdhouseNo }}</el-descriptions-item>
          <el-descriptions-item label="在线状态">
            <StatusTagPlain :status="device.status" />
          </el-descriptions-item>
          <el-descriptions-item label="当前显示">{{ realtimeValueDisplay }}</el-descriptions-item>
          <el-descriptions-item label="最近上报">{{ formatDateTime(device.lastTime) }}</el-descriptions-item>
          <el-descriptions-item label="说明">{{ realtimeMessage }}</el-descriptions-item>
        </el-descriptions>
      </el-card>

      <el-card shadow="never">
        <!-- 定义 Vue 模板区域，用于展示智能鸟舍前端界面。 -->
        <template #header>
          <!-- 渲染布局容器，排列智能鸟舍页面元素。 -->
          <div class="panel-header">最近状态</div>
        </template>
        <el-descriptions :column="1" border>
          <el-descriptions-item label="指标类型">{{ latestStatus.metricType || '--' }}</el-descriptions-item>
          <el-descriptions-item label="最近遥测">{{ latestTelemetryDisplay }}</el-descriptions-item>
          <el-descriptions-item label="记录时间">{{ formatDateTime(latestStatus.recordTime) }}</el-descriptions-item>
          <el-descriptions-item label="状态说明">{{ latestStatusMessage }}</el-descriptions-item>
        </el-descriptions>
      </el-card>
    </section>

    <el-card shadow="never">
      <!-- 定义 Vue 模板区域，用于展示智能鸟舍前端界面。 -->
      <template #header>
        <!-- 渲染布局容器，排列智能鸟舍页面元素。 -->
        <div class="panel-header">
          <!-- 渲染行内文本，展示智能鸟舍状态或说明。 -->
          <span>{{ chartTitle }}</span>
          <!-- 渲染下拉选择器，用于切换智能鸟舍筛选条件。 -->
          <el-select v-model="historyLimit" style="width: 120px" @change="loadHistory">
            <!-- 渲染下拉选项，提供智能鸟舍可选数据。 -->
            <el-option :value="5" label="最近 5 条" />
            <!-- 渲染下拉选项，提供智能鸟舍可选数据。 -->
            <el-option :value="10" label="最近 10 条" />
            <!-- 渲染下拉选项，提供智能鸟舍可选数据。 -->
            <el-option :value="20" label="最近 20 条" />
            <!-- 渲染下拉选项，提供智能鸟舍可选数据。 -->
            <el-option :value="50" label="最近 50 条" />
          </el-select>
        </div>
      </template>
      <TrendChart :data="chartPoints" :title="chartTitle" :unit="device.unit || latestStatus.telemetryUnit || ''" />
    </el-card>

    <el-card shadow="never">
      <!-- 定义 Vue 模板区域，用于展示智能鸟舍前端界面。 -->
      <template #header>
        <!-- 渲染布局容器，排列智能鸟舍页面元素。 -->
        <div class="panel-header">历史记录</div>
      </template>
      <el-table :data="historyItems" stripe empty-text="暂无 PT 历史记录">
        <el-table-column prop="value" label="值" width="120" />
        <el-table-column prop="unit" label="单位" width="100" />
        <el-table-column prop="metricType" label="指标类型" width="140" />
        <el-table-column prop="recordTime" label="记录时间">
          <!-- 定义 Vue 模板区域，用于展示智能鸟舍前端界面。 -->
          <template #default="{ row }">
            <!-- 输出响应式文本，展示智能鸟舍页面数据。 -->
            {{ formatDateTime(row.recordTime) }}
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup>
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import { computed, onMounted, ref } from 'vue'
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import { useRoute, useRouter } from 'vue-router'

// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import StatusTagPlain from '../../components/StatusTagPlain.vue'
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import TrendChart from '../../components/TrendChart.vue'
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import { fetchDeviceDetail, fetchDeviceHistory, fetchDeviceLatestStatus } from '../../api/devices'
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import { formatDateTime, formatValue, sortHistoryPoints } from '../../utils/format'
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import { formatDeviceTypeClean, inferMetricTypeClean, metricLabelClean } from '../../utils/realtime-dicts'

/**
 * 文件作用：设备详情页面，展示单台设备基本信息、最新状态和历史遥测曲线。
 * 所属流程：设备详情接口 -> 最新状态接口 -> 遥测历史接口 -> 页面展示。
 */
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const route = useRoute()
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const router = useRouter()
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const loading = ref(false)
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const historyLimit = ref(20)
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const device = ref({})
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const latestStatus = ref({})
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const historyItems = ref([])

// 声明变量，保存智能鸟舍业务流程中的中间数据。
const metricType = computed(() => inferMetricTypeClean(device.value.deviceType))
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const chartTitle = computed(() => (metricType.value ? `${metricLabelClean(metricType.value)}历史曲线` : '设备历史曲线'))
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const chartPoints = computed(() =>
  // 执行 DeviceDetailLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  sortHistoryPoints(
    // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
    historyItems.value.map((item) => ({
      // 执行 DeviceDetailLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
      ts: item.recordTime,
      // 执行 DeviceDetailLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
      value: item.value
    // 执行 DeviceDetailLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    }))
  )
)

// 声明变量，保存智能鸟舍业务流程中的中间数据。
const realtimeValueDisplay = computed(() => {
  // 设备最新值只有在实时窗口内才作为当前值展示，过期数据只作为历史参考。
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!device.value.lastTime) {
    // 返回当前函数处理结果，供调用方继续使用。
    return '暂无 PT 上报数据'
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!device.value.runtimeFresh) {
    // 返回当前函数处理结果，供调用方继续使用。
    return '最近数据已过期，等待 PT 再次上报'
  }

  // 返回当前函数处理结果，供调用方继续使用。
  return formatValue(device.value.lastValue, device.value.unit)
})

// 声明变量，保存智能鸟舍业务流程中的中间数据。
const realtimeMessage = computed(() => {
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!device.value.lastTime) {
    // 返回当前函数处理结果，供调用方继续使用。
    return '设备尚未通过 PT 上报任何实时数据'
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!device.value.runtimeFresh) {
    // 返回当前函数处理结果，供调用方继续使用。
    return '设备当前视为离线，最后一次数据已超过实时窗口'
  }

  // 返回当前函数处理结果，供调用方继续使用。
  return '设备在线，当前显示为最新 PT 上报数据'
})

// 声明变量，保存智能鸟舍业务流程中的中间数据。
const latestTelemetryDisplay = computed(() => {
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!latestStatus.value.recordTime) {
    // 返回当前函数处理结果，供调用方继续使用。
    return '暂无遥测历史'
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!latestStatus.value.telemetryFresh) {
    // 返回当前函数处理结果，供调用方继续使用。
    return '最近遥测已过期'
  }

  // 返回当前函数处理结果，供调用方继续使用。
  return formatValue(latestStatus.value.telemetryValue, latestStatus.value.telemetryUnit)
})

// 声明变量，保存智能鸟舍业务流程中的中间数据。
const latestStatusMessage = computed(() => {
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!latestStatus.value.recordTime) {
    // 返回当前函数处理结果，供调用方继续使用。
    return '暂无 PT 遥测记录'
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!latestStatus.value.telemetryFresh) {
    // 返回当前函数处理结果，供调用方继续使用。
    return '这是一条历史记录，当前等待 PT 再次上报'
  }

  // 返回当前函数处理结果，供调用方继续使用。
  return '当前记录处于实时窗口内'
})

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function loadHistory() {
  // 根据设备类型推断指标类型，查询对应遥测历史用于曲线展示。
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const result = await fetchDeviceHistory(route.params.deviceId, {
    // 执行 DeviceDetailLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    metricType: metricType.value || undefined,
    // 执行 DeviceDetailLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    limit: historyLimit.value
  })

  // 执行 DeviceDetailLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  historyItems.value = result.items || []
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function loadDetail() {
  // 详情和最新状态并行加载，历史数据在拿到设备类型后再查询。
  // 执行 DeviceDetailLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  loading.value = true

  // 开始异常保护，避免设备、数据库或网络异常中断服务。
  try {
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const [detailData, latestData] = await Promise.all([
      // 执行 DeviceDetailLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
      fetchDeviceDetail(route.params.deviceId),
      // 执行 DeviceDetailLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
      fetchDeviceLatestStatus(route.params.deviceId)
    // 执行 DeviceDetailLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    ])

    // 执行 DeviceDetailLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    device.value = detailData || {}
    // 执行 DeviceDetailLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    latestStatus.value = latestData || {}
    // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
    await loadHistory()
  // 执行 DeviceDetailLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  } finally {
    // 执行 DeviceDetailLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    loading.value = false
  }
}

// 注册 Vue 响应式逻辑，驱动智能鸟舍前端页面更新。
onMounted(loadDetail)
</script>

<style scoped>
/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.page-shell {
  /* 设置显示布局方式，影响智能鸟舍页面元素排列。 */
  display: grid;
  /* 设置间距，调整智能鸟舍页面元素之间的距离。 */
  gap: 20px;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.page-actions {
  /* 设置显示布局方式，影响智能鸟舍页面元素排列。 */
  display: flex;
  /* 设置间距，调整智能鸟舍页面元素之间的距离。 */
  gap: 12px;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.detail-grid {
  /* 设置显示布局方式，影响智能鸟舍页面元素排列。 */
  display: grid;
  /* 设置间距，调整智能鸟舍页面元素之间的距离。 */
  gap: 16px;
  /* 设置布局对齐规则，使智能鸟舍页面内容排列整齐。 */
  grid-template-columns: 1.3fr 1fr;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.panel-header {
  /* 设置显示布局方式，影响智能鸟舍页面元素排列。 */
  display: flex;
  /* 设置布局对齐规则，使智能鸟舍页面内容排列整齐。 */
  justify-content: space-between;
  /* 设置布局对齐规则，使智能鸟舍页面内容排列整齐。 */
  align-items: center;
  /* 设置文字样式，提升智能鸟舍页面信息可读性。 */
  font-weight: 700;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
@media (max-width: 960px) {
  /* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
  .detail-grid {
    /* 设置布局对齐规则，使智能鸟舍页面内容排列整齐。 */
    grid-template-columns: 1fr;
  }
}
</style>
