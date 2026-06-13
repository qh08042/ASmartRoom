<!-- 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变页面结构或业务逻辑。 -->
<!-- 定义 Vue 模板区域，用于展示智能鸟舍前端界面。 -->
<template>
  <!-- 渲染布局容器，排列智能鸟舍页面元素。 -->
  <div class="page-shell">
    <!-- 渲染卡片容器，承载智能鸟舍页面信息块。 -->
    <el-card shadow="never">
      <!-- 渲染布局容器，排列智能鸟舍页面元素。 -->
      <div class="toolbar">
        <!-- 渲染布局容器，排列智能鸟舍页面元素。 -->
        <div class="toolbar-filters">
          <!-- 渲染智能鸟舍前端模板内容，此处根据上下文推测。 -->
          <el-input v-model="filters.keyword" placeholder="设备名称 / 设备 ID" clearable class="filter-item" />
          <!-- 渲染下拉选择器，用于切换智能鸟舍筛选条件。 -->
          <el-select v-model="filters.birdhouseNo" placeholder="按鸟舍筛选" clearable class="filter-item">
            <!-- 渲染下拉选项，提供智能鸟舍可选数据。 -->
            <el-option v-for="item in birdhouseScopeOptions.slice(1)" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
          <!-- 渲染下拉选择器，用于切换智能鸟舍筛选条件。 -->
          <el-select v-model="filters.deviceType" placeholder="设备类型" clearable class="filter-item">
            <!-- 渲染下拉选项，提供智能鸟舍可选数据。 -->
            <el-option v-for="item in deviceTypeOptionsClean" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
          <!-- 渲染下拉选择器，用于切换智能鸟舍筛选条件。 -->
          <el-select v-model="filters.status" placeholder="在线状态" clearable class="filter-item">
            <!-- 渲染下拉选项，提供智能鸟舍可选数据。 -->
            <el-option label="在线" value="online" />
            <!-- 渲染下拉选项，提供智能鸟舍可选数据。 -->
            <el-option label="离线" value="offline" />
          </el-select>
          <!-- 渲染按钮，触发智能鸟舍页面操作。 -->
          <el-button type="primary" @click="loadDevices">查询</el-button>
        </div>

        <!-- 渲染按钮，触发智能鸟舍页面操作。 -->
        <el-button v-if="authStore.role === 'admin'" type="primary" @click="openCreateDialog">新增设备</el-button>
      </div>

      <!-- 渲染表格，展示智能鸟舍业务数据列表。 -->
      <el-table :data="devices" stripe v-loading="loading" empty-text="暂无设备档案">
        <!-- 渲染表格，展示智能鸟舍业务数据列表。 -->
        <el-table-column prop="deviceId" label="设备 ID" width="90" />
        <!-- 渲染表格，展示智能鸟舍业务数据列表。 -->
        <el-table-column prop="deviceName" label="设备名称" min-width="180" />
        <!-- 渲染表格，展示智能鸟舍业务数据列表。 -->
        <el-table-column label="设备类型" min-width="140">
          <!-- 定义 Vue 模板区域，用于展示智能鸟舍前端界面。 -->
          <template #default="{ row }">
            <!-- 输出响应式文本，展示智能鸟舍页面数据。 -->
            {{ formatDeviceTypeClean(row.deviceType) }}
          </template>
        </el-table-column>
        <el-table-column prop="birdhouseNo" label="鸟舍" width="80" />
        <el-table-column label="状态" width="100">
          <!-- 定义 Vue 模板区域，用于展示智能鸟舍前端界面。 -->
          <template #default="{ row }">
            <!-- 渲染状态标签，展示智能鸟舍设备或告警状态。 -->
            <StatusTagPlain :status="row.status" />
          </template>
        </el-table-column>
        <el-table-column label="最近状态" min-width="180">
          <!-- 定义 Vue 模板区域，用于展示智能鸟舍前端界面。 -->
          <template #default="{ row }">
            <!-- 输出响应式文本，展示智能鸟舍页面数据。 -->
            {{ formatRealtimeValue(row) }}
          </template>
        </el-table-column>
        <el-table-column prop="lastTime" label="最近上报时间" min-width="180">
          <!-- 定义 Vue 模板区域，用于展示智能鸟舍前端界面。 -->
          <template #default="{ row }">
            <!-- 输出响应式文本，展示智能鸟舍页面数据。 -->
            {{ formatDateTime(row.lastTime) }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="240" fixed="right">
          <!-- 定义 Vue 模板区域，用于展示智能鸟舍前端界面。 -->
          <template #default="{ row }">
            <!-- 渲染按钮，触发智能鸟舍页面操作。 -->
            <el-button link type="primary" @click="router.push(`/devices/${row.deviceId}`)">详情</el-button>
            <!-- 渲染按钮，触发智能鸟舍页面操作。 -->
            <el-button v-if="authStore.role === 'admin'" link type="primary" @click="openEditDialog(row)">编辑</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <el-dialog v-model="dialogVisible" :title="dialogMode === 'create' ? '新增设备' : '编辑设备'" width="520px">
      <el-form ref="formRef" :model="form" :rules="rules" label-width="96px">
        <el-form-item label="设备 ID" prop="device_id">
          <el-input-number v-model="form.device_id" :min="1" class="full-width" />
        </el-form-item>
        <el-form-item label="设备名称" prop="device_name">
          <el-input v-model="form.device_name" />
        </el-form-item>
        <el-form-item label="设备类型" prop="device_type">
          <el-select v-model="form.device_type" class="full-width">
            <el-option v-for="item in deviceTypeOptionsClean" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="鸟舍编号" prop="birdhouse_no">
          <el-select v-model="form.birdhouse_no" class="full-width">
            <el-option label="鸟舍 1" :value="1" />
            <el-option label="鸟舍 2" :value="2" />
          </el-select>
        </el-form-item>
        <el-form-item label="单位">
          <el-input v-model="form.unit" placeholder="可选，建议由 PT 实际上报覆盖" />
        </el-form-item>
      </el-form>
      <!-- 定义 Vue 模板区域，用于展示智能鸟舍前端界面。 -->
      <template #footer>
        <!-- 渲染按钮，触发智能鸟舍页面操作。 -->
        <el-button @click="dialogVisible = false">取消</el-button>
        <!-- 渲染按钮，触发智能鸟舍页面操作。 -->
        <el-button type="primary" :loading="saving" @click="submitForm">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import { onMounted, reactive, ref } from 'vue'
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import { ElMessage } from 'element-plus'
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import { useRouter } from 'vue-router'

// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import StatusTagPlain from '../../components/StatusTagPlain.vue'
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import { createDeviceApi, fetchDeviceList, updateDeviceApi } from '../../api/devices'
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import { useAuthStore } from '../../stores/auth'
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import { formatDateTime, formatValue } from '../../utils/format'
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import { birdhouseScopeOptions, deviceTypeOptionsClean, formatDeviceTypeClean } from '../../utils/realtime-dicts'

/**
 * 文件作用：设备管理页面，展示设备档案、筛选条件、在线状态和最新上报值。
 * 所属流程：设备接口 -> 表格展示 -> 管理员新增/编辑设备档案。
 */
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const router = useRouter()
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const authStore = useAuthStore()
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const loading = ref(false)
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const saving = ref(false)
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const devices = ref([])
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const dialogVisible = ref(false)
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const dialogMode = ref('create')
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const editingDeviceId = ref(null)
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const formRef = ref(null)

// 声明变量，保存智能鸟舍业务流程中的中间数据。
const filters = reactive({
  // 执行 DeviceListLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  keyword: '',
  // 执行 DeviceListLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  birdhouseNo: '',
  // 执行 DeviceListLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  deviceType: '',
  // 执行 DeviceListLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  status: ''
})

// 声明变量，保存智能鸟舍业务流程中的中间数据。
const form = reactive({
  // 执行 DeviceListLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  device_id: null,
  // 执行 DeviceListLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  device_name: '',
  // 执行 DeviceListLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  device_type: 'temperature_sensor',
  // 执行 DeviceListLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  birdhouse_no: 1,
  // 执行 DeviceListLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  unit: ''
})

// 声明变量，保存智能鸟舍业务流程中的中间数据。
const rules = {
  // 执行 DeviceListLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  device_id: [{ required: true, message: '请输入设备 ID', trigger: 'change' }],
  // 执行 DeviceListLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  device_name: [{ required: true, message: '请输入设备名称', trigger: 'blur' }],
  // 执行 DeviceListLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  device_type: [{ required: true, message: '请选择设备类型', trigger: 'change' }],
  // 执行 DeviceListLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  birdhouse_no: [{ required: true, message: '请选择鸟舍编号', trigger: 'change' }]
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function resetForm() {
  // 执行 DeviceListLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  form.device_id = null
  // 执行 DeviceListLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  form.device_name = ''
  // 执行 DeviceListLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  form.device_type = 'temperature_sensor'
  // 执行 DeviceListLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  form.birdhouse_no = 1
  // 执行 DeviceListLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  form.unit = ''
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function formatRealtimeValue(device) {
  // 根据后端计算的 runtimeFresh 展示实时值或数据过期提示。
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!device.lastTime) {
    // 返回当前函数处理结果，供调用方继续使用。
    return '暂无 PT 上报数据'
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!device.runtimeFresh) {
    // 返回当前函数处理结果，供调用方继续使用。
    return '最近数据已过期，等待 PT 再次上报'
  }

  // 返回当前函数处理结果，供调用方继续使用。
  return formatValue(device.lastValue, device.unit)
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function loadDevices() {
  // 查询条件来自页面筛选栏，普通用户仍由后端按绑定鸟舍再次过滤。
  // 执行 DeviceListLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  loading.value = true

  // 开始异常保护，避免设备、数据库或网络异常中断服务。
  try {
    // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
    devices.value = await fetchDeviceList({
      // 执行 DeviceListLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
      keyword: filters.keyword || undefined,
      // 执行 DeviceListLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
      birdhouseNo: filters.birdhouseNo || undefined,
      // 执行 DeviceListLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
      deviceType: filters.deviceType || undefined,
      // 执行 DeviceListLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
      status: filters.status || undefined
    })
  // 执行 DeviceListLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  } finally {
    // 执行 DeviceListLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    loading.value = false
  }
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function openCreateDialog() {
  // 新增设备仅管理员可见，默认创建温度传感器档案。
  // 执行 DeviceListLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  dialogMode.value = 'create'
  // 执行 DeviceListLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  editingDeviceId.value = null
  // 执行 DeviceListLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  resetForm()
  // 执行 DeviceListLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  dialogVisible.value = true
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function openEditDialog(row) {
  // 执行 DeviceListLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  dialogMode.value = 'edit'
  // 执行 DeviceListLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  editingDeviceId.value = row.deviceId
  // 执行 DeviceListLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  form.device_id = row.deviceId
  // 执行 DeviceListLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  form.device_name = row.deviceName
  // 执行 DeviceListLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  form.device_type = row.deviceType
  // 执行 DeviceListLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  form.birdhouse_no = row.birdhouseNo
  // 执行 DeviceListLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  form.unit = row.unit || ''
  // 执行 DeviceListLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  dialogVisible.value = true
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function buildPayload() {
  // 返回当前函数处理结果，供调用方继续使用。
  return {
    // 执行 DeviceListLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    device_id: Number(form.device_id),
    // 执行 DeviceListLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    device_name: form.device_name,
    // 执行 DeviceListLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    device_type: form.device_type,
    // 执行 DeviceListLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    birdhouse_no: Number(form.birdhouse_no),
    // 执行 DeviceListLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    unit: form.unit || null
  }
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function submitForm() {
  // 表单通过后调用新增或更新接口，不在前端直接修改设备列表数据。
  // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
  formRef.value?.validate(async (valid) => {
    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (!valid) {
      // 返回当前函数处理结果，供调用方继续使用。
      return
    }

    // 执行 DeviceListLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    saving.value = true

    // 开始异常保护，避免设备、数据库或网络异常中断服务。
    try {
      // 声明变量，保存智能鸟舍业务流程中的中间数据。
      const payload = buildPayload()

      // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
      if (dialogMode.value === 'create') {
        // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
        await createDeviceApi(payload)
        // 执行 DeviceListLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
        ElMessage.success('设备新增成功')
      // 执行 DeviceListLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
      } else {
        // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
        await updateDeviceApi(editingDeviceId.value, payload)
        // 执行 DeviceListLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
        ElMessage.success('设备更新成功')
      }

      // 执行 DeviceListLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
      dialogVisible.value = false
      // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
      await loadDevices()
    // 执行 DeviceListLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    } finally {
      // 执行 DeviceListLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
      saving.value = false
    }
  })
}

// 注册 Vue 响应式逻辑，驱动智能鸟舍前端页面更新。
onMounted(loadDevices)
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
.toolbar {
  /* 设置显示布局方式，影响智能鸟舍页面元素排列。 */
  display: flex;
  /* 设置布局对齐规则，使智能鸟舍页面内容排列整齐。 */
  justify-content: space-between;
  /* 设置间距，调整智能鸟舍页面元素之间的距离。 */
  gap: 16px;
  /* 设置间距，调整智能鸟舍页面元素之间的距离。 */
  margin-bottom: 16px;
  /* 设置布局对齐规则，使智能鸟舍页面内容排列整齐。 */
  flex-wrap: wrap;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.toolbar-filters {
  /* 设置显示布局方式，影响智能鸟舍页面元素排列。 */
  display: flex;
  /* 设置间距，调整智能鸟舍页面元素之间的距离。 */
  gap: 12px;
  /* 设置布局对齐规则，使智能鸟舍页面内容排列整齐。 */
  flex-wrap: wrap;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.filter-item {
  /* 设置尺寸约束，保证智能鸟舍页面模块稳定显示。 */
  width: 180px;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.full-width {
  /* 设置尺寸约束，保证智能鸟舍页面模块稳定显示。 */
  width: 100%;
}
</style>
