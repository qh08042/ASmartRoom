<!-- 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变页面结构或业务逻辑。 -->
<!-- 定义 Vue 模板区域，用于展示智能鸟舍前端界面。 -->
<template>
  <!-- 渲染布局容器，排列智能鸟舍页面元素。 -->
  <div class="dashboard-page" v-loading="loading">
    <!-- 渲染页面区块，组织智能鸟舍界面内容。 -->
    <section class="toolbar-row">
      <!-- 渲染布局容器，排列智能鸟舍页面元素。 -->
      <div class="toolbar-left">
        <!-- 渲染布局容器，排列智能鸟舍页面元素。 -->
        <div>
          <!-- 渲染布局容器，排列智能鸟舍页面元素。 -->
          <div class="page-title">双鸟舍环境总览</div>
          <!-- 渲染布局容器，排列智能鸟舍页面元素。 -->
          <div class="page-subtitle">
            <!-- 渲染智能鸟舍前端模板内容，此处根据上下文推测。 -->
            管理员默认同时查看两个鸟舍，普通用户仅查看自己绑定的鸟舍。
          </div>
        </div>
        <!-- 渲染下拉选择器，用于切换智能鸟舍筛选条件。 -->
        <el-select
          v-if="authStore.role === 'admin'"
          v-model="filters.birdhouseNo"
          clearable
          placeholder="切换查看范围"
          style="width: 180px"
          @change="handleScopeChange"
        >
          <!-- 渲染下拉选项，提供智能鸟舍可选数据。 -->
          <el-option
            v-for="item in birdhouseScopeOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </div>
      <!-- 渲染按钮，触发智能鸟舍页面操作。 -->
      <el-button type="primary" @click="handleManualRefresh">刷新</el-button>
    </section>

    <!-- 渲染页面区块，组织智能鸟舍界面内容。 -->
    <section class="birdhouse-grid">
      <!-- 渲染卡片容器，承载智能鸟舍页面信息块。 -->
      <el-card
        v-for="overview in birdhouseOverviews"
        :key="overview.birdhouseNo"
        shadow="never"
        class="birdhouse-card"
      >
        <!-- 定义 Vue 模板区域，用于展示智能鸟舍前端界面。 -->
        <template #header>
          <!-- 渲染布局容器，排列智能鸟舍页面元素。 -->
          <div class="section-header">
            <!-- 渲染布局容器，排列智能鸟舍页面元素。 -->
            <div>
              <!-- 渲染布局容器，排列智能鸟舍页面元素。 -->
              <div class="section-title">鸟舍 {{ overview.birdhouseNo }} 环境概览</div>
              <!-- 渲染布局容器，排列智能鸟舍页面元素。 -->
              <div class="section-subtitle">{{ overview.subtitle }}</div>
            </div>
            <!-- 渲染智能鸟舍前端模板内容，此处根据上下文推测。 -->
            <el-tag type="primary" effect="light">{{ overview.scopeLabel }}</el-tag>
          </div>
        </template>

        <section class="metric-grid birdhouse-metric-grid">
          <MetricCard
            v-for="metric in overview.metrics"
            :key="metric.key"
            :label="metric.label"
            :value="metric.value"
            :unit="metric.unit"
            :hint="metric.hint"
            :accent="metric.accent"
          />
        </section>

        <section class="stats-tile-grid">
          <div v-for="stat in overview.stats" :key="stat.key" class="stat-tile">
            <div class="stat-label">{{ stat.label }}</div>
            <div class="stat-value">{{ stat.value }}</div>
          </div>
        </section>

        <section class="chart-grid birdhouse-chart-grid">
          <div class="chart-card">
            <TrendChart
              :data="chartData[overview.birdhouseNo].temperature"
              title="温度曲线"
              unit="℃"
              color="#f97316"
              height="240px"
            />
          </div>
          <div class="chart-card">
            <TrendChart
              :data="chartData[overview.birdhouseNo].humidity"
              title="湿度曲线"
              unit="%"
              color="#10b981"
              height="240px"
            />
          </div>
          <div class="chart-card">
            <TrendChart
              :data="chartData[overview.birdhouseNo].particle"
              title="粒子浓度曲线"
              unit="ug/m3"
              color="#1f6fb2"
              height="240px"
            />
          </div>
        </section>
      </el-card>
    </section>

    <section class="panel-grid">
      <el-card shadow="never">
        <!-- 定义 Vue 模板区域，用于展示智能鸟舍前端界面。 -->
        <template #header>
          <!-- 渲染布局容器，排列智能鸟舍页面元素。 -->
          <div class="panel-header">
            <!-- 渲染行内文本，展示智能鸟舍状态或说明。 -->
            <span>设备在线状态</span>
            <!-- 渲染行内文本，展示智能鸟舍状态或说明。 -->
            <span class="panel-subtitle">按当前可见鸟舍展示最新设备运行状态</span>
          </div>
        </template>

        <div v-if="visibleDevices.length === 0" class="empty-block">暂无设备档案</div>
        <div v-else class="status-list">
          <div v-for="device in visibleDevices" :key="device.deviceId" class="status-item">
            <div>
              <div class="status-name">{{ device.deviceName }}</div>
              <div class="status-meta">鸟舍 {{ device.birdhouseNo }} · {{ formatDeviceTypeClean(device.deviceType) }}</div>
              <div class="status-subtext">{{ deviceRealtimeMessage(device) }}</div>
            </div>
            <StatusTagPlain :status="device.status" />
          </div>
        </div>
      </el-card>

      <el-card shadow="never">
        <!-- 定义 Vue 模板区域，用于展示智能鸟舍前端界面。 -->
        <template #header>
          <!-- 渲染布局容器，排列智能鸟舍页面元素。 -->
          <div class="panel-header">
            <!-- 渲染行内文本，展示智能鸟舍状态或说明。 -->
            <span>最近告警</span>
            <!-- 渲染行内文本，展示智能鸟舍状态或说明。 -->
            <span class="panel-subtitle">展示当前可见鸟舍的最新告警记录</span>
          </div>
        </template>
        <el-table :data="recentAlarms" stripe height="360" empty-text="暂无告警记录">
          <el-table-column prop="birdhouseNo" label="鸟舍" width="80" />
          <el-table-column prop="alarmType" label="告警类型" min-width="140" />
          <el-table-column prop="currentValue" label="当前值" width="100" />
          <el-table-column prop="thresholdValue" label="阈值" width="100" />
          <el-table-column label="级别" width="100">
            <!-- 定义 Vue 模板区域，用于展示智能鸟舍前端界面。 -->
            <template #default="{ row }">
              <!-- 渲染状态标签，展示智能鸟舍设备或告警状态。 -->
              <StatusTagPlain :status="row.level" />
            </template>
          </el-table-column>
          <el-table-column prop="suggestedAction" label="建议动作" min-width="180" show-overflow-tooltip />
          <el-table-column label="状态" width="110">
            <!-- 定义 Vue 模板区域，用于展示智能鸟舍前端界面。 -->
            <template #default="{ row }">
              <!-- 渲染状态标签，展示智能鸟舍设备或告警状态。 -->
              <StatusTagPlain :status="row.status" />
            </template>
          </el-table-column>
          <el-table-column prop="alarmTime" label="告警时间" min-width="180">
            <!-- 定义 Vue 模板区域，用于展示智能鸟舍前端界面。 -->
            <template #default="{ row }">
              <!-- 输出响应式文本，展示智能鸟舍页面数据。 -->
              {{ formatDateTime(row.alarmTime) }}
            </template>
          </el-table-column>
        </el-table>
      </el-card>
    </section>
  </div>
</template>

<script setup>
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import { computed, onBeforeUnmount, onMounted, reactive, ref } from 'vue'

// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import MetricCard from '../../components/MetricCard.vue'
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import StatusTagPlain from '../../components/StatusTagPlain.vue'
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import TrendChart from '../../components/TrendChart.vue'
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import { fetchAlarmList } from '../../api/alarms'
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import { fetchDeviceHistory, fetchDeviceList } from '../../api/devices'
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import { useAuthStore } from '../../stores/auth'
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import { formatDateTime, sortHistoryPoints } from '../../utils/format'
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import { birdhouseScopeOptions, formatDeviceTypeClean } from '../../utils/realtime-dicts'

/**
 * 文件作用：仪表盘实时总览页面，展示鸟舍环境指标、设备在线状态和最近告警。
 * 所属流程：设备/报警接口 -> 前端聚合 -> 双鸟舍或单鸟舍可视化展示。
 */
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const METRIC_CONFIGS = [
  // 执行 DashboardLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  { key: 'temperature', deviceType: 'temperature_sensor', label: '温度', accent: '#f97316', unitFallback: '℃' },
  // 执行 DashboardLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  { key: 'humidity', deviceType: 'humidity_sensor', label: '湿度', accent: '#10b981', unitFallback: '%' },
  // 执行 DashboardLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  { key: 'particle', deviceType: 'particle_sensor', label: '粒子浓度', accent: '#1f6fb2', unitFallback: 'ug/m3' }
]
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const REFRESH_INTERVAL_MS = 3000

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function createEmptyChartGroup() {
  // 返回当前函数处理结果，供调用方继续使用。
  return {
    // 执行 DashboardLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    temperature: [],
    // 执行 DashboardLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    humidity: [],
    // 执行 DashboardLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    particle: []
  }
}

// 声明变量，保存智能鸟舍业务流程中的中间数据。
const authStore = useAuthStore()
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const loading = ref(false)
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const devices = ref([])
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const alarms = ref([])
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const filters = reactive({
  // 执行 DashboardLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  birdhouseNo: ''
})
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const chartData = reactive({
  // 执行 DashboardLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  1: createEmptyChartGroup(),
  // 执行 DashboardLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  2: createEmptyChartGroup()
})

// 声明变量，保存智能鸟舍业务流程中的中间数据。
let timer = null
// 声明变量，保存智能鸟舍业务流程中的中间数据。
let isFetching = false
// 声明变量，保存智能鸟舍业务流程中的中间数据。
let pendingRefresh = false

// 声明变量，保存智能鸟舍业务流程中的中间数据。
const boundBirdhouseNo = computed(() => Number(authStore.user?.birdhouseNo ?? authStore.user?.birdhouse_no ?? 0))

// 声明变量，保存智能鸟舍业务流程中的中间数据。
const visibleBirdhouseNos = computed(() => {
  // 管理员可切换查看全部或单个鸟舍；普通用户固定查看账号绑定鸟舍。
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (authStore.role === 'admin') {
    // 返回当前函数处理结果，供调用方继续使用。
    return filters.birdhouseNo ? [Number(filters.birdhouseNo)] : [1, 2]
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (boundBirdhouseNo.value) {
    // 返回当前函数处理结果，供调用方继续使用。
    return [boundBirdhouseNo.value]
  }

  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const existing = [...new Set(devices.value.map((item) => Number(item.birdhouseNo)).filter(Boolean))]
  // 返回当前函数处理结果，供调用方继续使用。
  return existing.length ? existing : [1]
})

// 声明变量，保存智能鸟舍业务流程中的中间数据。
const visibleDevices = computed(() => {
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const visibleSet = new Set(visibleBirdhouseNos.value)
  // 返回当前函数处理结果，供调用方继续使用。
  return [...devices.value]
    // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
    .filter((item) => visibleSet.has(Number(item.birdhouseNo)))
    // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
    .sort((a, b) => Number(a.birdhouseNo) - Number(b.birdhouseNo) || Number(a.deviceId) - Number(b.deviceId))
})

// 声明变量，保存智能鸟舍业务流程中的中间数据。
const recentAlarms = computed(() => {
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const visibleSet = new Set(visibleBirdhouseNos.value)
  // 返回当前函数处理结果，供调用方继续使用。
  return [...alarms.value]
    // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
    .filter((item) => visibleSet.has(Number(item.birdhouseNo)))
    // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
    .sort((a, b) => new Date(b.alarmTime) - new Date(a.alarmTime))
    // 执行 DashboardLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    .slice(0, 10)
})

// 声明变量，保存智能鸟舍业务流程中的中间数据。
const birdhouseOverviews = computed(() =>
  // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
  visibleBirdhouseNos.value.map((birdhouseNo) => {
    // 每个鸟舍独立计算设备数量、在线数量、异常数量和环境指标卡片。
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const currentDevices = visibleDevices.value.filter((item) => Number(item.birdhouseNo) === Number(birdhouseNo))
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const activeAlarmCount = alarms.value.filter(
      // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
      (item) => Number(item.birdhouseNo) === Number(birdhouseNo) && item.status === 'active'
    // 执行 DashboardLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    ).length
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const total = currentDevices.length
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const online = currentDevices.filter((item) => item.status === 'online').length
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const offline = total - online
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const abnormalCount = Math.min(total, offline + activeAlarmCount)
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const normalCount = Math.max(total - abnormalCount, 0)
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const normalRate = total ? `${Math.round((normalCount / total) * 100)}%` : '--'

    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const metrics = METRIC_CONFIGS.map((config) => {
      // 声明变量，保存智能鸟舍业务流程中的中间数据。
      const device = currentDevices.find((item) => item.deviceType === config.deviceType)

      // 返回当前函数处理结果，供调用方继续使用。
      return {
        // 执行 DashboardLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
        key: config.key,
        // 执行 DashboardLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
        label: config.label,
        // 执行 DashboardLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
        value: device?.lastValue ?? '--',
        // 执行 DashboardLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
        unit: device?.lastValue !== undefined && device?.lastValue !== null && device?.lastValue !== '' ? device?.unit || config.unitFallback : '',
        // 执行 DashboardLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
        hint: buildMetricHint(device),
        // 执行 DashboardLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
        accent: config.accent
      }
    })

    // 返回当前函数处理结果，供调用方继续使用。
    return {
      // 执行 DashboardLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
      birdhouseNo,
      // 执行 DashboardLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
      scopeLabel: authStore.role === 'admin' ? '管理员视图' : '当前用户视图',
      // 执行 DashboardLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
      subtitle: total ? `共 ${total} 台设备，在线 ${online} 台` : '暂无设备档案，等待 PT 接入',
      // 执行 DashboardLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
      metrics,
      // 执行 DashboardLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
      stats: [
        // 执行 DashboardLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
        { key: 'deviceCount', label: '设备总数', value: total || 0 },
        // 执行 DashboardLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
        { key: 'onlineCount', label: '在线设备', value: online },
        // 执行 DashboardLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
        { key: 'normalCount', label: '正常数量', value: normalCount },
        // 执行 DashboardLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
        { key: 'abnormalCount', label: '异常数量', value: abnormalCount },
        // 执行 DashboardLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
        { key: 'normalRate', label: '正常率', value: normalRate },
        // 执行 DashboardLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
        { key: 'activeAlarmCount', label: '活动告警', value: activeAlarmCount }
      ]
    }
  })
)

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function buildMetricHint(device) {
  // 指标卡片提示最近更新时间，帮助判断当前值是否来自最新 PT 上报。
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!device?.lastTime) {
    // 返回当前函数处理结果，供调用方继续使用。
    return '暂无实时数据，等待 PT 上报'
  }

  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const prefix = device.runtimeFresh === false ? '最近更新时间（数据较旧）' : '最近更新时间'
  // 返回当前函数处理结果，供调用方继续使用。
  return `${prefix}：${formatDateTime(device.lastTime)}`
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function deviceRealtimeMessage(device) {
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!device?.lastTime) {
    // 返回当前函数处理结果，供调用方继续使用。
    return '暂无实时数据，等待 PT 上报'
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (device.runtimeFresh === false) {
    // 返回当前函数处理结果，供调用方继续使用。
    return `最近更新时间：${formatDateTime(device.lastTime)}，当前数据较旧`
  }

  // 返回当前函数处理结果，供调用方继续使用。
  return `最近更新时间：${formatDateTime(device.lastTime)}`
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function mapHistory(items = []) {
  // 返回当前函数处理结果，供调用方继续使用。
  return sortHistoryPoints(
    // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
    items.map((item) => ({
      // 执行 DashboardLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
      ts: item.recordTime,
      // 执行 DashboardLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
      value: item.value
    // 执行 DashboardLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    }))
  )
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function buildScopeParams() {
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (authStore.role !== 'admin') {
    // 返回当前函数处理结果，供调用方继续使用。
    return {}
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!filters.birdhouseNo) {
    // 返回当前函数处理结果，供调用方继续使用。
    return {}
  }

  // 返回当前函数处理结果，供调用方继续使用。
  return {
    // 执行 DashboardLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    birdhouseNo: Number(filters.birdhouseNo)
  }
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function loadCharts() {
  // 按每个鸟舍的传感器设备分别查询温度、湿度和粒子浓度历史曲线。
  // 执行 DashboardLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  chartData[1] = createEmptyChartGroup()
  // 执行 DashboardLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  chartData[2] = createEmptyChartGroup()

  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const tasks = []

  // 遍历数据集合，逐项处理智能鸟舍相关记录。
  for (const birdhouseNo of visibleBirdhouseNos.value) {
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const currentDevices = visibleDevices.value.filter((item) => Number(item.birdhouseNo) === Number(birdhouseNo))

    // 遍历数据集合，逐项处理智能鸟舍相关记录。
    for (const metric of METRIC_CONFIGS) {
      // 声明变量，保存智能鸟舍业务流程中的中间数据。
      const sensorDevice = currentDevices.find((item) => item.deviceType === metric.deviceType)

      // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
      if (!sensorDevice) {
        // 执行 DashboardLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
        chartData[birdhouseNo][metric.key] = []
        // 执行 DashboardLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
        continue
      }

      // 执行 DashboardLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
      tasks.push(
        // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
        fetchDeviceHistory(sensorDevice.deviceId, { metricType: metric.key, limit: 12 }).then((result) => {
          // 执行 DashboardLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
          chartData[birdhouseNo][metric.key] = mapHistory(result.items || [])
        })
      )
    }
  }

  // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
  await Promise.allSettled(tasks)
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function loadDashboard(options = {}) {
  // 仪表盘周期刷新设备和报警数据，避免页面停留时状态过期。
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const { queueIfFetching = false } = options

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (isFetching) {
    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (queueIfFetching) {
      // 执行 DashboardLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
      pendingRefresh = true
    }
    // 返回当前函数处理结果，供调用方继续使用。
    return
  }

  // 执行 DashboardLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  isFetching = true
  // 执行 DashboardLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  loading.value = true

  // 开始异常保护，避免设备、数据库或网络异常中断服务。
  try {
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const params = buildScopeParams()
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const [deviceData, alarmData] = await Promise.all([
      // 执行 DashboardLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
      fetchDeviceList(params),
      // 执行 DashboardLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
      fetchAlarmList({ ...params, limit: 50 })
    // 执行 DashboardLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    ])

    // 执行 DashboardLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    devices.value = Array.isArray(deviceData) ? deviceData : []
    // 执行 DashboardLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    alarms.value = Array.isArray(alarmData) ? alarmData : []

    // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
    await loadCharts()
  // 执行 DashboardLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  } finally {
    // 执行 DashboardLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    loading.value = false
    // 执行 DashboardLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    isFetching = false

    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (pendingRefresh) {
      // 执行 DashboardLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
      pendingRefresh = false
      // 执行 DashboardLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
      loadDashboard()
    }
  }
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function startAutoRefresh() {
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (timer) {
    // 返回当前函数处理结果，供调用方继续使用。
    return
  }

  // 执行 DashboardLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  timer = window.setInterval(loadDashboard, REFRESH_INTERVAL_MS)
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function stopAutoRefresh() {
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (timer) {
    // 执行 DashboardLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    window.clearInterval(timer)
    // 执行 DashboardLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    timer = null
  }
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function handleScopeChange() {
  // 执行 DashboardLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  loadDashboard({ queueIfFetching: true })
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function handleManualRefresh() {
  // 执行 DashboardLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  loadDashboard({ queueIfFetching: true })
}

// 注册 Vue 响应式逻辑，驱动智能鸟舍前端页面更新。
onMounted(() => {
  // 执行 DashboardLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  loadDashboard()
  // 执行 DashboardLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  startAutoRefresh()
})

// 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
onBeforeUnmount(() => {
  // 执行 DashboardLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  stopAutoRefresh()
})
</script>

<style scoped>
/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.dashboard-page {
  /* 设置显示布局方式，影响智能鸟舍页面元素排列。 */
  display: grid;
  /* 设置间距，调整智能鸟舍页面元素之间的距离。 */
  gap: 20px;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.toolbar-row {
  /* 设置显示布局方式，影响智能鸟舍页面元素排列。 */
  display: flex;
  /* 设置布局对齐规则，使智能鸟舍页面内容排列整齐。 */
  justify-content: space-between;
  /* 设置布局对齐规则，使智能鸟舍页面内容排列整齐。 */
  align-items: center;
  /* 设置间距，调整智能鸟舍页面元素之间的距离。 */
  gap: 16px;
  /* 设置布局对齐规则，使智能鸟舍页面内容排列整齐。 */
  flex-wrap: wrap;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.toolbar-left {
  /* 设置显示布局方式，影响智能鸟舍页面元素排列。 */
  display: flex;
  /* 设置布局对齐规则，使智能鸟舍页面内容排列整齐。 */
  align-items: center;
  /* 设置间距，调整智能鸟舍页面元素之间的距离。 */
  gap: 16px;
  /* 设置布局对齐规则，使智能鸟舍页面内容排列整齐。 */
  flex-wrap: wrap;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.page-title {
  /* 设置文字样式，提升智能鸟舍页面信息可读性。 */
  font-size: 24px;
  /* 设置文字样式，提升智能鸟舍页面信息可读性。 */
  font-weight: 700;
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  color: #163047;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.page-subtitle {
  /* 设置间距，调整智能鸟舍页面元素之间的距离。 */
  margin-top: 6px;
  /* 设置文字样式，提升智能鸟舍页面信息可读性。 */
  font-size: 13px;
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  color: #64748b;
}

/* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
.birdhouse-grid,
/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.panel-grid {
  /* 设置显示布局方式，影响智能鸟舍页面元素排列。 */
  display: grid;
  /* 设置间距，调整智能鸟舍页面元素之间的距离。 */
  gap: 16px;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.birdhouse-grid {
  /* 设置布局对齐规则，使智能鸟舍页面内容排列整齐。 */
  grid-template-columns: repeat(auto-fit, minmax(420px, 1fr));
}

/* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
.metric-grid,
/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.chart-grid {
  /* 设置显示布局方式，影响智能鸟舍页面元素排列。 */
  display: grid;
  /* 设置间距，调整智能鸟舍页面元素之间的距离。 */
  gap: 16px;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.birdhouse-metric-grid {
  /* 设置布局对齐规则，使智能鸟舍页面内容排列整齐。 */
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.birdhouse-chart-grid {
  /* 设置布局对齐规则，使智能鸟舍页面内容排列整齐。 */
  grid-template-columns: 1fr;
  /* 设置间距，调整智能鸟舍页面元素之间的距离。 */
  margin-top: 18px;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.stats-tile-grid {
  /* 设置间距，调整智能鸟舍页面元素之间的距离。 */
  margin-top: 18px;
  /* 设置显示布局方式，影响智能鸟舍页面元素排列。 */
  display: grid;
  /* 设置布局对齐规则，使智能鸟舍页面内容排列整齐。 */
  grid-template-columns: repeat(3, minmax(0, 1fr));
  /* 设置间距，调整智能鸟舍页面元素之间的距离。 */
  gap: 12px;
}

/* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
.stat-tile,
/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.chart-card {
  /* 设置间距，调整智能鸟舍页面元素之间的距离。 */
  padding: 14px 16px;
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  border-radius: 16px;
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  background: #f8fbfe;
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  border: 1px solid #e0ebf5;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.stat-label {
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  color: #64748b;
  /* 设置文字样式，提升智能鸟舍页面信息可读性。 */
  font-size: 13px;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.stat-value {
  /* 设置间距，调整智能鸟舍页面元素之间的距离。 */
  margin-top: 10px;
  /* 设置文字样式，提升智能鸟舍页面信息可读性。 */
  font-size: 24px;
  /* 设置文字样式，提升智能鸟舍页面信息可读性。 */
  font-weight: 700;
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  color: #163047;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.panel-grid {
  /* 设置布局对齐规则，使智能鸟舍页面内容排列整齐。 */
  grid-template-columns: 1fr 1.2fr;
}

/* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
.section-header,
/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.panel-header {
  /* 设置显示布局方式，影响智能鸟舍页面元素排列。 */
  display: flex;
  /* 设置布局对齐规则，使智能鸟舍页面内容排列整齐。 */
  justify-content: space-between;
  /* 设置布局对齐规则，使智能鸟舍页面内容排列整齐。 */
  align-items: center;
  /* 设置间距，调整智能鸟舍页面元素之间的距离。 */
  gap: 12px;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.section-title {
  /* 设置文字样式，提升智能鸟舍页面信息可读性。 */
  font-size: 18px;
  /* 设置文字样式，提升智能鸟舍页面信息可读性。 */
  font-weight: 700;
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  color: #163047;
}

/* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
.section-subtitle,
/* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
.panel-subtitle,
/* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
.status-meta,
/* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
.status-subtext,
/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.empty-block {
  /* 设置间距，调整智能鸟舍页面元素之间的距离。 */
  margin-top: 4px;
  /* 设置文字样式，提升智能鸟舍页面信息可读性。 */
  font-size: 12px;
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  color: #6b7280;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.status-list {
  /* 设置显示布局方式，影响智能鸟舍页面元素排列。 */
  display: grid;
  /* 设置间距，调整智能鸟舍页面元素之间的距离。 */
  gap: 12px;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.status-item {
  /* 设置显示布局方式，影响智能鸟舍页面元素排列。 */
  display: flex;
  /* 设置布局对齐规则，使智能鸟舍页面内容排列整齐。 */
  justify-content: space-between;
  /* 设置布局对齐规则，使智能鸟舍页面内容排列整齐。 */
  align-items: center;
  /* 设置间距，调整智能鸟舍页面元素之间的距离。 */
  gap: 12px;
  /* 设置间距，调整智能鸟舍页面元素之间的距离。 */
  padding: 14px 16px;
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  border-radius: 14px;
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  background: #f8fbfe;
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  border: 1px solid #e0ebf5;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.status-name {
  /* 设置文字样式，提升智能鸟舍页面信息可读性。 */
  font-weight: 600;
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  color: #163047;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
@media (max-width: 1200px) {
  /* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
  .panel-grid {
    /* 设置布局对齐规则，使智能鸟舍页面内容排列整齐。 */
    grid-template-columns: 1fr;
  }
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
@media (max-width: 960px) {
  /* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
  .birdhouse-grid {
    /* 设置布局对齐规则，使智能鸟舍页面内容排列整齐。 */
    grid-template-columns: 1fr;
  }

  /* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
  .birdhouse-metric-grid,
  /* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
  .stats-tile-grid {
    /* 设置布局对齐规则，使智能鸟舍页面内容排列整齐。 */
    grid-template-columns: 1fr;
  }
}
</style>
