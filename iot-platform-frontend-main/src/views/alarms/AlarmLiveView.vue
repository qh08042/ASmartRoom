<!-- 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变页面结构或业务逻辑。 -->
<!-- 定义 Vue 模板区域，用于展示智能鸟舍前端界面。 -->
<template>
  <!-- 渲染布局容器，排列智能鸟舍页面元素。 -->
  <div class="page-shell">
    <!-- 渲染卡片容器，承载智能鸟舍页面信息块。 -->
    <el-card shadow="never">
      <!-- 渲染布局容器，排列智能鸟舍页面元素。 -->
      <div class="toolbar">
        <!-- 渲染下拉选择器，用于切换智能鸟舍筛选条件。 -->
        <el-select v-model="filters.birdhouseNo" clearable placeholder="选择鸟舍" class="filter-item">
          <!-- 渲染下拉选项，提供智能鸟舍可选数据。 -->
          <el-option label="鸟舍 1" :value="1" />
          <!-- 渲染下拉选项，提供智能鸟舍可选数据。 -->
          <el-option label="鸟舍 2" :value="2" />
        </el-select>
        <!-- 渲染下拉选择器，用于切换智能鸟舍筛选条件。 -->
        <el-select v-model="filters.level" clearable placeholder="告警级别" class="filter-item">
          <!-- 渲染下拉选项，提供智能鸟舍可选数据。 -->
          <el-option label="提示" value="info" />
          <!-- 渲染下拉选项，提供智能鸟舍可选数据。 -->
          <el-option label="警告" value="warning" />
          <!-- 渲染下拉选项，提供智能鸟舍可选数据。 -->
          <el-option label="严重" value="critical" />
        </el-select>
        <!-- 渲染下拉选择器，用于切换智能鸟舍筛选条件。 -->
        <el-select v-model="filters.status" clearable placeholder="告警状态" class="filter-item">
          <!-- 渲染下拉选项，提供智能鸟舍可选数据。 -->
          <el-option label="告警中" value="active" />
          <!-- 渲染下拉选项，提供智能鸟舍可选数据。 -->
          <el-option label="已恢复" value="resolved" />
        </el-select>
        <!-- 渲染按钮，触发智能鸟舍页面操作。 -->
        <el-button type="primary" @click="loadAlarms">查询</el-button>
      </div>

      <!-- 渲染表格，展示智能鸟舍业务数据列表。 -->
      <el-table :data="alarms" stripe v-loading="loading" empty-text="暂无真实告警记录">
        <!-- 渲染表格，展示智能鸟舍业务数据列表。 -->
        <el-table-column prop="birdhouseNo" label="鸟舍" width="90" />
        <!-- 渲染表格，展示智能鸟舍业务数据列表。 -->
        <el-table-column prop="alarmType" label="告警类型" min-width="150" />
        <!-- 渲染表格，展示智能鸟舍业务数据列表。 -->
        <el-table-column prop="currentValue" label="当前值" width="100" />
        <!-- 渲染表格，展示智能鸟舍业务数据列表。 -->
        <el-table-column prop="thresholdValue" label="阈值" width="100" />
        <!-- 渲染表格，展示智能鸟舍业务数据列表。 -->
        <el-table-column label="级别" width="110">
          <!-- 定义 Vue 模板区域，用于展示智能鸟舍前端界面。 -->
          <template #default="{ row }">
            <!-- 渲染状态标签，展示智能鸟舍设备或告警状态。 -->
            <StatusTagRealtime :status="row.level" />
          </template>
        </el-table-column>
        <el-table-column prop="suggestedAction" label="建议动作" min-width="220" />
        <el-table-column label="状态" width="100">
          <!-- 定义 Vue 模板区域，用于展示智能鸟舍前端界面。 -->
          <template #default="{ row }">
            <!-- 渲染状态标签，展示智能鸟舍设备或告警状态。 -->
            <StatusTagRealtime :status="row.status" />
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
  </div>
</template>

<script setup>
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import { onMounted, reactive, ref } from 'vue'

// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import StatusTagRealtime from '../../components/StatusTagRealtime.vue'
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import { fetchAlarmList } from '../../api/alarms'
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import { formatDateTime } from '../../utils/format'

/**
 * 文件作用：报警管理页面，按鸟舍、级别和状态查询规则引擎生成的报警记录。
 * 所属流程：规则引擎写入报警 -> 报警接口查询 -> 表格展示处理建议和恢复状态。
 */
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const loading = ref(false)
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const alarms = ref([])
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const filters = reactive({
  // 执行 AlarmLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  birdhouseNo: '',
  // 执行 AlarmLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  level: '',
  // 执行 AlarmLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  status: ''
})

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function loadAlarms() {
  // 管理员可按鸟舍筛选，普通用户由后端自动限制为绑定鸟舍报警。
  // 执行 AlarmLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  loading.value = true

  // 开始异常保护，避免设备、数据库或网络异常中断服务。
  try {
    // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
    alarms.value = await fetchAlarmList({
      // 执行 AlarmLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
      birdhouseNo: filters.birdhouseNo || undefined,
      // 执行 AlarmLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
      level: filters.level || undefined,
      // 执行 AlarmLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
      status: filters.status || undefined,
      // 执行 AlarmLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
      limit: 100
    })
  // 执行 AlarmLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  } finally {
    // 执行 AlarmLiveView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    loading.value = false
  }
}

// 注册 Vue 响应式逻辑，驱动智能鸟舍前端页面更新。
onMounted(loadAlarms)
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
  /* 设置间距，调整智能鸟舍页面元素之间的距离。 */
  gap: 12px;
  /* 设置布局对齐规则，使智能鸟舍页面内容排列整齐。 */
  flex-wrap: wrap;
  /* 设置间距，调整智能鸟舍页面元素之间的距离。 */
  margin-bottom: 16px;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.filter-item {
  /* 设置尺寸约束，保证智能鸟舍页面模块稳定显示。 */
  width: 160px;
}
</style>
