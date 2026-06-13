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
          <el-input
            v-model="filters.keyword"
            placeholder="用户名 / 昵称"
            clearable
            class="filter-item"
          />
          <!-- 渲染下拉选择器，用于切换智能鸟舍筛选条件。 -->
          <el-select v-model="filters.role" placeholder="角色筛选" clearable class="filter-item">
            <!-- 渲染下拉选项，提供智能鸟舍可选数据。 -->
            <el-option label="管理员" value="admin" />
            <!-- 渲染下拉选项，提供智能鸟舍可选数据。 -->
            <el-option label="普通用户" value="user" />
          </el-select>
          <!-- 渲染下拉选择器，用于切换智能鸟舍筛选条件。 -->
          <el-select v-model="filters.status" placeholder="状态筛选" clearable class="filter-item">
            <!-- 渲染下拉选项，提供智能鸟舍可选数据。 -->
            <el-option label="启用" :value="1" />
            <!-- 渲染下拉选项，提供智能鸟舍可选数据。 -->
            <el-option label="停用" :value="0" />
          </el-select>
          <!-- 渲染按钮，触发智能鸟舍页面操作。 -->
          <el-button type="primary" @click="loadUsers">查询</el-button>
        </div>
      </div>

      <!-- 渲染表格，展示智能鸟舍业务数据列表。 -->
      <el-table :data="users" stripe v-loading="loading">
        <!-- 渲染表格，展示智能鸟舍业务数据列表。 -->
        <el-table-column prop="id" label="ID" width="70" />
        <!-- 渲染表格，展示智能鸟舍业务数据列表。 -->
        <el-table-column prop="username" label="用户名" min-width="140" />
        <!-- 渲染表格，展示智能鸟舍业务数据列表。 -->
        <el-table-column prop="nickname" label="昵称" min-width="140" />
        <!-- 渲染表格，展示智能鸟舍业务数据列表。 -->
        <el-table-column label="绑定鸟舍" width="110">
          <!-- 定义 Vue 模板区域，用于展示智能鸟舍前端界面。 -->
          <template #default="{ row }">
            <!-- 输出响应式文本，展示智能鸟舍页面数据。 -->
            {{ formatBirdhouse(row.birdhouseNo) }}
          </template>
        </el-table-column>
        <el-table-column label="角色" width="100">
          <!-- 定义 Vue 模板区域，用于展示智能鸟舍前端界面。 -->
          <template #default="{ row }">
            <!-- 渲染状态标签，展示智能鸟舍设备或告警状态。 -->
            <StatusTag :status="row.role" />
          </template>
        </el-table-column>
        <el-table-column label="状态" width="100">
          <!-- 定义 Vue 模板区域，用于展示智能鸟舍前端界面。 -->
          <template #default="{ row }">
            <!-- 渲染状态标签，展示智能鸟舍设备或告警状态。 -->
            <StatusTag :status="row.status" />
          </template>
        </el-table-column>
        <el-table-column prop="createdAt" label="创建时间" min-width="180">
          <!-- 定义 Vue 模板区域，用于展示智能鸟舍前端界面。 -->
          <template #default="{ row }">
            <!-- 输出响应式文本，展示智能鸟舍页面数据。 -->
            {{ formatDateTime(row.createdAt) }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="180" fixed="right">
          <!-- 定义 Vue 模板区域，用于展示智能鸟舍前端界面。 -->
          <template #default="{ row }">
            <!-- 渲染按钮，触发智能鸟舍页面操作。 -->
            <el-button link type="primary" @click="openEditDialog(row)">编辑</el-button>
            <!-- 渲染按钮，触发智能鸟舍页面操作。 -->
            <el-button link type="danger" @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <el-dialog v-model="dialogVisible" title="编辑用户" width="500px">
      <el-form ref="formRef" :model="form" :rules="rules" label-width="90px">
        <el-form-item label="用户名" prop="username">
          <el-input v-model="form.username" />
        </el-form-item>
        <el-form-item label="密码">
          <el-input
            v-model="form.password"
            type="password"
            show-password
            placeholder="留空表示不修改密码"
          />
        </el-form-item>
        <el-form-item label="昵称">
          <el-input v-model="form.nickname" />
        </el-form-item>
        <el-form-item label="角色" prop="role">
          <el-select v-model="form.role" class="full-width">
            <el-option label="管理员" value="admin" />
            <el-option label="普通用户" value="user" />
          </el-select>
        </el-form-item>
        <el-form-item label="绑定鸟舍" prop="birdhouseNo">
          <el-select v-model="form.birdhouseNo" class="full-width" clearable placeholder="请选择绑定鸟舍">
            <el-option label="鸟舍1" :value="1" />
            <el-option label="鸟舍2" :value="2" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="form.status" class="full-width">
            <el-option label="启用" :value="1" />
            <el-option label="停用" :value="0" />
          </el-select>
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
import { ElMessage, ElMessageBox } from 'element-plus'

// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import StatusTag from '../../components/StatusTagClean.vue'
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import { deleteUserApi, fetchUserList, updateUserApi } from '../../api/users'
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import { formatDateTime } from '../../utils/format'

/**
 * 文件作用：用户管理页面，供管理员维护账号、角色、状态和普通用户绑定鸟舍。
 * 所属流程：管理员操作 -> 用户 API -> 后端权限与绑定鸟舍规则生效。
 */
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const loading = ref(false)
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const saving = ref(false)
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const users = ref([])
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const dialogVisible = ref(false)
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const editingId = ref(null)
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const formRef = ref(null)

// 声明变量，保存智能鸟舍业务流程中的中间数据。
const filters = reactive({
  // 执行 UserView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  keyword: '',
  // 执行 UserView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  role: '',
  // 执行 UserView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  status: ''
})

// 声明变量，保存智能鸟舍业务流程中的中间数据。
const form = reactive({
  // 执行 UserView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  username: '',
  // 执行 UserView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  password: '',
  // 执行 UserView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  nickname: '',
  // 执行 UserView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  role: 'user',
  // 执行 UserView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  birdhouseNo: 1,
  // 执行 UserView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  status: 1
})

// 声明变量，保存智能鸟舍业务流程中的中间数据。
const rules = {
  // 执行 UserView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  // 执行 UserView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  role: [{ required: true, message: '请选择角色', trigger: 'change' }],
  // 执行 UserView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  birdhouseNo: [
    // 执行 UserView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    {
      // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
      validator: (_rule, value, callback) => {
        // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
        if (form.role === 'admin') {
          // 执行 UserView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
          callback()
          // 返回当前函数处理结果，供调用方继续使用。
          return
        }

        // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
        if (value === null || value === undefined || value === '') {
          // 执行 UserView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
          callback(new Error('普通用户必须绑定鸟舍'))
          // 返回当前函数处理结果，供调用方继续使用。
          return
        }

        // 执行 UserView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
        callback()
      },
      // 执行 UserView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
      trigger: 'change'
    }
  ]
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function resetForm() {
  // 执行 UserView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  form.username = ''
  // 执行 UserView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  form.password = ''
  // 执行 UserView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  form.nickname = ''
  // 执行 UserView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  form.role = 'user'
  // 执行 UserView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  form.birdhouseNo = 1
  // 执行 UserView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  form.status = 1
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function formatBirdhouse(value) {
  // 管理员账号可不绑定鸟舍，普通用户应显示具体绑定鸟舍编号。
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (value === null || value === undefined || value === '') {
    // 返回当前函数处理结果，供调用方继续使用。
    return '未绑定'
  }

  // 返回当前函数处理结果，供调用方继续使用。
  return `鸟舍${value}`
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function loadUsers() {
  // 用户列表仅管理员路由可访问，支持按关键字、角色和状态筛选。
  // 执行 UserView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  loading.value = true

  // 开始异常保护，避免设备、数据库或网络异常中断服务。
  try {
    // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
    users.value = await fetchUserList({
      // 执行 UserView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
      keyword: filters.keyword || undefined,
      // 执行 UserView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
      role: filters.role || undefined,
      // 执行 UserView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
      status: filters.status === '' ? undefined : filters.status
    })
  // 执行 UserView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  } finally {
    // 执行 UserView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    loading.value = false
  }
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function openEditDialog(row) {
  // 执行 UserView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  editingId.value = row.id
  // 执行 UserView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  form.username = row.username
  // 执行 UserView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  form.password = ''
  // 执行 UserView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  form.nickname = row.nickname || ''
  // 执行 UserView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  form.role = row.role
  // 执行 UserView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  form.birdhouseNo = row.birdhouseNo ?? null
  // 执行 UserView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  form.status = Number(row.status)
  // 执行 UserView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  dialogVisible.value = true
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function buildPayload() {
  // 管理员角色不需要绑定鸟舍，普通用户必须提交绑定鸟舍编号。
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const payload = {
    // 执行 UserView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    username: form.username.trim(),
    // 执行 UserView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    nickname: form.nickname.trim(),
    // 执行 UserView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    role: form.role,
    // 执行 UserView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    status: Number(form.status),
    // 执行 UserView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    birdhouseNo: form.role === 'admin' ? null : Number(form.birdhouseNo)
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (form.password.trim()) {
    // 执行 UserView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    payload.password = form.password.trim()
  }

  // 返回当前函数处理结果，供调用方继续使用。
  return payload
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function submitForm() {
  // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
  formRef.value?.validate(async (valid) => {
    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (!valid) {
      // 返回当前函数处理结果，供调用方继续使用。
      return
    }

    // 执行 UserView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    saving.value = true

    // 开始异常保护，避免设备、数据库或网络异常中断服务。
    try {
      // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
      await updateUserApi(editingId.value, buildPayload())
      // 执行 UserView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
      ElMessage.success('用户更新成功')
      // 执行 UserView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
      dialogVisible.value = false
      // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
      await loadUsers()
    // 执行 UserView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    } finally {
      // 执行 UserView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
      saving.value = false
    }
  })
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function handleDelete(row) {
  // 开始异常保护，避免设备、数据库或网络异常中断服务。
  try {
    // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
    await ElMessageBox.confirm(`确认删除用户 ${row.username} 吗？`, '删除确认', { type: 'warning' })
  // 执行 UserView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  } catch {
    // 返回当前函数处理结果，供调用方继续使用。
    return
  }

  // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
  await deleteUserApi(row.id)
  // 执行 UserView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  ElMessage.success('用户已删除')
  // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
  await loadUsers()
}

// 注册 Vue 响应式逻辑，驱动智能鸟舍前端页面更新。
onMounted(() => {
  // 执行 UserView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  resetForm()
  // 执行 UserView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  loadUsers()
})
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
  width: 160px;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.full-width {
  /* 设置尺寸约束，保证智能鸟舍页面模块稳定显示。 */
  width: 100%;
}
</style>
