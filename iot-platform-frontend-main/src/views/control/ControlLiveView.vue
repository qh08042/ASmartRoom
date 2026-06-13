<!-- 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变页面结构或业务逻辑。 -->
<!-- 定义 Vue 模板区域，用于展示智能鸟舍前端界面。 -->
<template>
  <!-- 渲染布局容器，排列智能鸟舍页面元素。 -->
  <div class="page-shell" v-loading="loading">
    <!-- 渲染卡片容器，承载智能鸟舍页面信息块。 -->
    <el-card shadow="never">
      <!-- 定义 Vue 模板区域，用于展示智能鸟舍前端界面。 -->
      <template #header>
        <!-- 渲染布局容器，排列智能鸟舍页面元素。 -->
        <div class="panel-header">执行器快捷控制</div>
      </template>
      <div v-if="actuatorDevices.length === 0" class="empty-text">当前没有可控制的执行器。</div>
      <div v-else class="device-card-grid">
        <div v-for="item in actuatorDevices" :key="item.deviceId" class="device-card">
          <div class="device-card-top">
            <div>
              <div class="device-name">{{ item.deviceName }}</div>
              <div class="device-meta">{{ formatDeviceType(item.deviceType) }} | 鸟舍 {{ item.birdhouseNo }}</div>
              <div class="device-note">{{ deviceRuntimeNote(item) }}</div>
            </div>
            <StatusTagRealtime :status="item.lastValue || item.status" />
          </div>

          <div class="device-actions">
            <!-- 定义 Vue 模板区域，用于展示智能鸟舍前端界面。 -->
            <template v-if="item.deviceType === 'air_conditioner'">
              <!-- 渲染按钮，触发智能鸟舍页面操作。 -->
              <el-button size="small" type="danger" :disabled="isDeviceOffline(item)" @click="sendQuickCommand(item, 'heat')">
                <!-- 渲染智能鸟舍前端模板内容，此处根据上下文推测。 -->
                制热
              </el-button>
              <!-- 渲染按钮，触发智能鸟舍页面操作。 -->
              <el-button size="small" type="primary" :disabled="isDeviceOffline(item)" @click="sendQuickCommand(item, 'cool')">
                <!-- 渲染智能鸟舍前端模板内容，此处根据上下文推测。 -->
                制冷
              </el-button>
              <!-- 渲染按钮，触发智能鸟舍页面操作。 -->
              <el-button size="small" :disabled="isDeviceOffline(item)" @click="sendQuickCommand(item, 'off')">
                <!-- 渲染智能鸟舍前端模板内容，此处根据上下文推测。 -->
                关闭
              </el-button>
            </template>
            <!-- 定义 Vue 模板区域，用于展示智能鸟舍前端界面。 -->
            <template v-else>
              <!-- 渲染按钮，触发智能鸟舍页面操作。 -->
              <el-button size="small" type="primary" :disabled="isDeviceOffline(item)" @click="sendQuickCommand(item, 'on')">
                <!-- 渲染智能鸟舍前端模板内容，此处根据上下文推测。 -->
                开启
              </el-button>
              <!-- 渲染按钮，触发智能鸟舍页面操作。 -->
              <el-button size="small" :disabled="isDeviceOffline(item)" @click="sendQuickCommand(item, 'off')">
                <!-- 渲染智能鸟舍前端模板内容，此处根据上下文推测。 -->
                关闭
              </el-button>
            </template>
            <el-button size="small" :disabled="isDeviceOffline(item)" @click="sendOffAlarm(buildOffAlarmPayload(item))">
              熄灯
            </el-button>
          </div>
        </div>
      </div>
    </el-card>

    <el-card shadow="never">
      <!-- 定义 Vue 模板区域，用于展示智能鸟舍前端界面。 -->
      <template #header>
        <!-- 渲染布局容器，排列智能鸟舍页面元素。 -->
        <div class="panel-header">
          <!-- 渲染行内文本，展示智能鸟舍状态或说明。 -->
          <span>阈值配置</span>
          <!-- 渲染布局容器，排列智能鸟舍页面元素。 -->
          <div class="panel-actions">
            <!-- 渲染智能鸟舍前端模板内容，此处根据上下文推测。 -->
            <el-tag v-if="!canEditThreshold" type="info" effect="plain">普通用户只读</el-tag>
            <!-- 渲染按钮，触发智能鸟舍页面操作。 -->
            <el-button size="small" :loading="thresholdLoading" @click="loadThresholds">刷新</el-button>
          </div>
        </div>
      </template>

      <el-table v-loading="thresholdLoading" :data="thresholds" stripe empty-text="暂无阈值配置">
        <el-table-column label="规则" min-width="150">
          <!-- 定义 Vue 模板区域，用于展示智能鸟舍前端界面。 -->
          <template #default="{ row }">
            <!-- 渲染布局容器，排列智能鸟舍页面元素。 -->
            <div class="rule-name">{{ formatRuleName(row) }}</div>
            <!-- 渲染布局容器，排列智能鸟舍页面元素。 -->
            <div class="rule-code">{{ row.ruleCode }}</div>
          </template>
        </el-table-column>
        <el-table-column prop="metricName" label="指标" width="110" />
        <el-table-column label="触发阈值" width="130">
          <!-- 定义 Vue 模板区域，用于展示智能鸟舍前端界面。 -->
          <template #default="{ row }">
            <!-- 输出响应式文本，展示智能鸟舍页面数据。 -->
            {{ formatThresholdValue(row, 'turnOnValue') }}
          </template>
        </el-table-column>
        <el-table-column label="恢复阈值" width="130">
          <!-- 定义 Vue 模板区域，用于展示智能鸟舍前端界面。 -->
          <template #default="{ row }">
            <!-- 输出响应式文本，展示智能鸟舍页面数据。 -->
            {{ formatThresholdValue(row, 'turnOffValue') }}
          </template>
        </el-table-column>
        <el-table-column label="目标设备" width="130">
          <!-- 定义 Vue 模板区域，用于展示智能鸟舍前端界面。 -->
          <template #default="{ row }">
            <!-- 输出响应式文本，展示智能鸟舍页面数据。 -->
            {{ formatDeviceType(row.targetDeviceType) }}
          </template>
        </el-table-column>
        <el-table-column label="自动联动" width="110">
          <!-- 定义 Vue 模板区域，用于展示智能鸟舍前端界面。 -->
          <template #default="{ row }">
            <!-- 渲染智能鸟舍前端模板内容，此处根据上下文推测。 -->
            <el-tag :type="Number(row.isEnabled) === 1 ? 'success' : 'info'" effect="light">
              <!-- 输出响应式文本，展示智能鸟舍页面数据。 -->
              {{ Number(row.isEnabled) === 1 ? '启用' : '停用' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="remark" label="说明" min-width="180" show-overflow-tooltip />
        <el-table-column label="操作" width="100" fixed="right">
          <!-- 定义 Vue 模板区域，用于展示智能鸟舍前端界面。 -->
          <template #default="{ row }">
            <!-- 渲染按钮，触发智能鸟舍页面操作。 -->
            <el-button v-if="canEditThreshold" size="small" type="primary" link @click="openThresholdDialog(row)">
              <!-- 渲染智能鸟舍前端模板内容，此处根据上下文推测。 -->
              修改
            </el-button>
            <!-- 渲染行内文本，展示智能鸟舍状态或说明。 -->
            <span v-else class="readonly-text">只读</span>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <el-card shadow="never">
      <!-- 定义 Vue 模板区域，用于展示智能鸟舍前端界面。 -->
      <template #header>
        <!-- 渲染布局容器，排列智能鸟舍页面元素。 -->
        <div class="panel-header">最近控制记录</div>
      </template>
      <el-table :data="commandLogs" stripe empty-text="暂无控制记录">
        <el-table-column prop="targetDeviceName" label="设备" min-width="160" />
        <el-table-column prop="source" label="来源" width="100" />
        <el-table-column prop="controlCommand" label="指令" width="140" />
        <el-table-column label="结果" width="100">
          <!-- 定义 Vue 模板区域，用于展示智能鸟舍前端界面。 -->
          <template #default="{ row }">
            <!-- 渲染状态标签，展示智能鸟舍设备或告警状态。 -->
            <StatusTagRealtime :status="row.executeResult" />
          </template>
        </el-table-column>
        <el-table-column prop="executedAt" label="执行时间" min-width="180">
          <!-- 定义 Vue 模板区域，用于展示智能鸟舍前端界面。 -->
          <template #default="{ row }">
            <!-- 输出响应式文本，展示智能鸟舍页面数据。 -->
            {{ formatDateTime(row.executedAt) }}
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <el-dialog v-model="thresholdDialogVisible" title="修改阈值配置" width="520px">
      <el-form ref="thresholdFormRef" :model="thresholdForm" :rules="thresholdRules" label-width="110px">
        <el-form-item label="规则">
          <el-input :model-value="formatRuleName(thresholdForm)" disabled />
        </el-form-item>
        <el-form-item label="指标">
          <el-input :model-value="thresholdForm.metricName" disabled />
        </el-form-item>
        <el-form-item label="目标设备">
          <el-input :model-value="formatDeviceType(thresholdForm.targetDeviceType)" disabled />
        </el-form-item>
        <el-form-item label="触发阈值" prop="turn_on_value">
          <el-input-number
            v-model="thresholdForm.turn_on_value"
            :precision="2"
            :step="1"
            controls-position="right"
            class="full-input"
          />
        </el-form-item>
        <el-form-item label="恢复阈值" prop="turn_off_value">
          <el-input-number
            v-model="thresholdForm.turn_off_value"
            :precision="2"
            :step="1"
            controls-position="right"
            class="full-input"
          />
        </el-form-item>
        <el-form-item label="自动联动">
          <el-switch v-model="thresholdForm.is_enabled" :active-value="1" :inactive-value="0" />
        </el-form-item>
        <el-form-item label="说明">
          <el-input v-model="thresholdForm.remark" type="textarea" :rows="3" maxlength="255" show-word-limit />
        </el-form-item>
      </el-form>
      <!-- 定义 Vue 模板区域，用于展示智能鸟舍前端界面。 -->
      <template #footer>
        <!-- 渲染按钮，触发智能鸟舍页面操作。 -->
        <el-button @click="thresholdDialogVisible = false">取消</el-button>
        <!-- 渲染按钮，触发智能鸟舍页面操作。 -->
        <el-button type="primary" :loading="thresholdSubmitLoading" @click="submitThreshold">
          <!-- 渲染智能鸟舍前端模板内容，此处根据上下文推测。 -->
          保存
        </el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import { computed, onMounted, reactive, ref } from 'vue'
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import { ElMessage } from 'element-plus'

// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import StatusTagRealtime from '../../components/StatusTagRealtime.vue'
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import {
  // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  fetchCommandList,
  // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  fetchAutoModeStatus,
  // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  manualControlApi,
  // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  offAlarmApi,
  // 处理数据读写或状态维护相关代码，具体作用结合上下文理解。
  updateAutoModeApi
// 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
} from '../../api/commands'
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import { fetchDeviceList } from '../../api/devices'
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import { fetchThresholdList, updateThresholdApi } from '../../api/thresholds'
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import { useAuthStore } from '../../stores/auth'
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import { formatDeviceType, isActuatorType } from '../../utils/device-meta'
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import { formatDateTime } from '../../utils/format'

/**
 * 文件作用：控制中心页面，提供执行器手动控制、阈值配置和控制日志展示。
 * 所属流程：前端按钮/阈值表单 -> 控制 API -> 后端控制分发到 PT 执行器。
 */
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const authStore = useAuthStore()
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const loading = ref(false)
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const commandLoading = ref(false)
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const thresholdLoading = ref(false)
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const thresholdSubmitLoading = ref(false)
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const thresholdDialogVisible = ref(false)
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const thresholdFormRef = ref()
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const devices = ref([])
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const commandLogs = ref([])
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const thresholds = ref([])

// 声明变量，保存智能鸟舍业务流程中的中间数据。
const thresholdForm = reactive({
  // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  id: null,
  // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  ruleCode: '',
  // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  metricName: '',
  // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  targetDeviceType: '',
  // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  turn_on_value: null,
  // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  turn_off_value: null,
  // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  is_enabled: 1,
  // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  remark: ''
})

// 声明变量，保存智能鸟舍业务流程中的中间数据。
const thresholdRules = {
  // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  turn_on_value: [{ required: true, message: '请输入触发阈值', trigger: 'blur' }],
  // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  turn_off_value: [{ required: true, message: '请输入恢复阈值', trigger: 'blur' }]
}

// 声明变量，保存智能鸟舍业务流程中的中间数据。
const ruleNameMap = {
  // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  PARTICLE_FAN: '粒子浓度超限开关 FFU',
  // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  TEMP_HEAT: '低温制热联动',
  // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  TEMP_COOL: '高温制冷联动',
  // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  HUMIDITY_HUMIDIFY: '低湿加湿联动',
  // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  HUMIDITY_DEHUMIDIFY: '高湿除湿联动'
}

// 声明变量，保存智能鸟舍业务流程中的中间数据。
const canEditThreshold = computed(() => authStore.role === 'admin')

// 声明变量，保存智能鸟舍业务流程中的中间数据。
const actuatorDevices = computed(() =>
  // 只展示空调、加湿器、除湿器和 FFU 风扇等可控制执行器。
  // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  [...devices.value]
    // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
    .filter((item) => isActuatorType(item.deviceType))
    // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
    .sort((a, b) => Number(a.birdhouseNo) - Number(b.birdhouseNo) || Number(a.deviceId) - Number(b.deviceId))
)

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function isDeviceOffline(device) {
  // 返回当前函数处理结果，供调用方继续使用。
  return !device || device.status !== 'online'
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function deviceRuntimeNote(device) {
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!device?.lastTime) {
    // 返回当前函数处理结果，供调用方继续使用。
    return '暂无 PT 状态回传，等待设备上报。'
  }

  // 返回当前函数处理结果，供调用方继续使用。
  return `最近状态更新时间：${formatDateTime(device.lastTime)}`
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function showCommandFeedback(result, successPrefix) {
  // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  ElMessage.success(`${successPrefix}已发送，当前值：${result?.value ?? '--'}`)
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function formatRuleName(row) {
  // 返回当前函数处理结果，供调用方继续使用。
  return ruleNameMap[row?.ruleCode] || row?.ruleCode || '--'
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function formatThresholdValue(row, key) {
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const value = Number(row?.[key])

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!Number.isFinite(value)) {
    // 返回当前函数处理结果，供调用方继续使用。
    return '--'
  }

  // 返回当前函数处理结果，供调用方继续使用。
  return `${value.toFixed(2)} ${row?.unit || ''}`.trim()
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function ensureAutoModeEnabled() {
  // 页面进入时确保自动模式处于开启状态，便于规则引擎进行环境联动演示。
  // 开始异常保护，避免设备、数据库或网络异常中断服务。
  try {
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const autoData = await fetchAutoModeStatus()

    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (autoData?.enabled === false) {
      // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
      await updateAutoModeApi(true)
    }
  // 捕获异常并记录或返回错误信息，方便排查智能鸟舍运行问题。
  } catch (error) {
    // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    console.warn('[ControlLiveView] ensure auto mode enabled failed:', error)
  }
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function loadPage() {
  // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  loading.value = true

  // 开始异常保护，避免设备、数据库或网络异常中断服务。
  try {
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const [deviceData, logData, thresholdData] = await Promise.all([
      // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
      fetchDeviceList(),
      // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
      fetchCommandList({ limit: 20 }),
      // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
      fetchThresholdList()
    // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    ])

    // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    devices.value = deviceData || []
    // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    commandLogs.value = logData || []
    // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    thresholds.value = thresholdData || []
    // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
    await ensureAutoModeEnabled()
  // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  } finally {
    // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    loading.value = false
  }
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function loadThresholds() {
  // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  thresholdLoading.value = true

  // 开始异常保护，避免设备、数据库或网络异常中断服务。
  try {
    // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
    thresholds.value = (await fetchThresholdList()) || []
  // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  } finally {
    // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    thresholdLoading.value = false
  }
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function openThresholdDialog(row) {
  // 阈值修改会影响自动控制规则，仅管理员允许编辑，普通用户只能查看。
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!canEditThreshold.value) {
    // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    ElMessage.warning('普通用户只能查看阈值配置')
    // 返回当前函数处理结果，供调用方继续使用。
    return
  }

  // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  Object.assign(thresholdForm, {
    // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    id: row.id,
    // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    ruleCode: row.ruleCode,
    // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    metricName: row.metricName,
    // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    targetDeviceType: row.targetDeviceType,
    // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    turn_on_value: Number(row.turnOnValue),
    // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    turn_off_value: Number(row.turnOffValue),
    // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    is_enabled: Number(row.isEnabled),
    // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    remark: row.remark || ''
  })
  // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  thresholdDialogVisible.value = true
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function submitThreshold() {
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!canEditThreshold.value) {
    // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    ElMessage.warning('普通用户没有修改阈值权限')
    // 返回当前函数处理结果，供调用方继续使用。
    return
  }

  // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
  await thresholdFormRef.value?.validate()
  // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  thresholdSubmitLoading.value = true

  // 开始异常保护，避免设备、数据库或网络异常中断服务。
  try {
    // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
    await updateThresholdApi(thresholdForm.id, {
      // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
      turn_on_value: thresholdForm.turn_on_value,
      // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
      turn_off_value: thresholdForm.turn_off_value,
      // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
      is_enabled: thresholdForm.is_enabled,
      // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
      remark: thresholdForm.remark
    })
    // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    ElMessage.success('阈值配置已更新，下次遥测上报将按新阈值判断')
    // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    thresholdDialogVisible.value = false
    // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
    await loadThresholds()
  // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  } finally {
    // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    thresholdSubmitLoading.value = false
  }
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function buildCommandPayload(device, actionValue) {
  // 空调控制使用 set_state，其他执行器使用 set_power，与后端控制分发约定保持一致。
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (device.deviceType === 'air_conditioner') {
    // 返回当前函数处理结果，供调用方继续使用。
    return {
      // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
      device_id: device.deviceId,
      // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
      command: 'set_state',
      // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
      payload: {
        // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
        state: actionValue
      }
    }
  }

  // 返回当前函数处理结果，供调用方继续使用。
  return {
    // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    device_id: device.deviceId,
    // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    command: 'set_power',
    // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    payload: {
      // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
      state: actionValue
    }
  }
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function buildOffAlarmPayload(device) {
  // 返回当前函数处理结果，供调用方继续使用。
  return {
    // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    device_id: device.deviceId
  }
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function sendManual(payload) {
  // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  commandLoading.value = true

  // 开始异常保护，避免设备、数据库或网络异常中断服务。
  try {
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const result = await manualControlApi(payload)
    // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    showCommandFeedback(result, '控制命令')
    // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
    await loadPage()
  // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  } finally {
    // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    commandLoading.value = false
  }
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function sendOffAlarm(payload) {
  // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  commandLoading.value = true

  // 开始异常保护，避免设备、数据库或网络异常中断服务。
  try {
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const result = await offAlarmApi(payload)
    // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    showCommandFeedback(result, '熄灯命令')
    // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
    await loadPage()
  // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  } finally {
    // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    commandLoading.value = false
  }
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function sendQuickCommand(device, actionValue) {
  // 离线执行器不允许下发控制，避免前端展示“已发送”但 PT 无连接接收。
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (isDeviceOffline(device)) {
    // 执行 ControlLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    ElMessage.warning('目标执行器当前离线，无法发送命令')
    // 返回当前函数处理结果，供调用方继续使用。
    return
  }

  // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
  await sendManual(buildCommandPayload(device, actionValue))
}

// 注册 Vue 响应式逻辑，驱动智能鸟舍前端页面更新。
onMounted(loadPage)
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
.panel-header {
  /* 设置显示布局方式，影响智能鸟舍页面元素排列。 */
  display: flex;
  /* 设置布局对齐规则，使智能鸟舍页面内容排列整齐。 */
  align-items: center;
  /* 设置布局对齐规则，使智能鸟舍页面内容排列整齐。 */
  justify-content: space-between;
  /* 设置间距，调整智能鸟舍页面元素之间的距离。 */
  gap: 12px;
  /* 设置文字样式，提升智能鸟舍页面信息可读性。 */
  font-weight: 700;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.panel-actions {
  /* 设置显示布局方式，影响智能鸟舍页面元素排列。 */
  display: flex;
  /* 设置布局对齐规则，使智能鸟舍页面内容排列整齐。 */
  align-items: center;
  /* 设置间距，调整智能鸟舍页面元素之间的距离。 */
  gap: 8px;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.rule-name {
  /* 设置文字样式，提升智能鸟舍页面信息可读性。 */
  font-weight: 700;
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  color: #163047;
}

/* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
.rule-code,
/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.readonly-text {
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  color: #64748b;
  /* 设置文字样式，提升智能鸟舍页面信息可读性。 */
  font-size: 12px;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.full-input {
  /* 设置尺寸约束，保证智能鸟舍页面模块稳定显示。 */
  width: 100%;
}

/* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
.empty-text,
/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.device-note {
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  color: #64748b;
  /* 设置文字样式，提升智能鸟舍页面信息可读性。 */
  font-size: 13px;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.device-card-grid {
  /* 设置显示布局方式，影响智能鸟舍页面元素排列。 */
  display: grid;
  /* 设置布局对齐规则，使智能鸟舍页面内容排列整齐。 */
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  /* 设置间距，调整智能鸟舍页面元素之间的距离。 */
  gap: 16px;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.device-card {
  /* 设置间距，调整智能鸟舍页面元素之间的距离。 */
  padding: 16px;
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  border-radius: 16px;
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  border: 1px solid #d9e6f2;
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  background: #f9fbfe;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.device-card-top {
  /* 设置显示布局方式，影响智能鸟舍页面元素排列。 */
  display: flex;
  /* 设置布局对齐规则，使智能鸟舍页面内容排列整齐。 */
  justify-content: space-between;
  /* 设置间距，调整智能鸟舍页面元素之间的距离。 */
  gap: 12px;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.device-name {
  /* 设置文字样式，提升智能鸟舍页面信息可读性。 */
  font-weight: 700;
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  color: #163047;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.device-meta {
  /* 设置间距，调整智能鸟舍页面元素之间的距离。 */
  margin-top: 4px;
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  color: #64748b;
  /* 设置文字样式，提升智能鸟舍页面信息可读性。 */
  font-size: 12px;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.device-actions {
  /* 设置间距，调整智能鸟舍页面元素之间的距离。 */
  margin-top: 16px;
  /* 设置显示布局方式，影响智能鸟舍页面元素排列。 */
  display: flex;
  /* 设置间距，调整智能鸟舍页面元素之间的距离。 */
  gap: 8px;
  /* 设置布局对齐规则，使智能鸟舍页面内容排列整齐。 */
  flex-wrap: wrap;
}
</style>
