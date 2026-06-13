<!-- 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变页面结构或业务逻辑。 -->
<!-- 定义 Vue 模板区域，用于展示智能鸟舍前端界面。 -->
<template>
  <!-- 渲染布局容器，排列智能鸟舍页面元素。 -->
  <div class="login-page" :style="pageStyle">
    <!-- 渲染布局容器，排列智能鸟舍页面元素。 -->
    <div class="login-card">
      <!-- 渲染智能鸟舍前端模板内容，此处根据上下文推测。 -->
      <img class="bird-decoration bird-top" :src="birdLarge" alt="" aria-hidden="true" />
      <!-- 渲染智能鸟舍前端模板内容，此处根据上下文推测。 -->
      <img class="bird-decoration bird-bottom" :src="birdSmall" alt="" aria-hidden="true" />

      <!-- 渲染布局容器，排列智能鸟舍页面元素。 -->
      <div class="card-content">
        <!-- 渲染布局容器，排列智能鸟舍页面元素。 -->
        <div class="panel-copy">
          <!-- 渲染布局容器，排列智能鸟舍页面元素。 -->
          <div class="eyebrow">SMART BIRDHOUSE</div>
          <!-- 渲染智能鸟舍前端模板内容，此处根据上下文推测。 -->
          <h1>智能鸟舍管理系统</h1>
          <!-- 渲染智能鸟舍前端模板内容，此处根据上下文推测。 -->
          <p class="panel-description">面向商用鸟舍场景的环境监测与联动控制平台</p>
        </div>

        <!-- 渲染布局容器，排列智能鸟舍页面元素。 -->
        <div class="panel-switch" role="tablist" aria-label="登录注册切换">
          <!-- 渲染智能鸟舍前端模板内容，此处根据上下文推测。 -->
          <button
            type="button"
            class="switch-button"
            :class="{ active: mode === 'login' }"
            @click="switchMode('login')"
          >
            <!-- 渲染智能鸟舍前端模板内容，此处根据上下文推测。 -->
            登录
          </button>
          <!-- 渲染智能鸟舍前端模板内容，此处根据上下文推测。 -->
          <button
            type="button"
            class="switch-button"
            :class="{ active: mode === 'register' }"
            @click="switchMode('register')"
          >
            <!-- 渲染智能鸟舍前端模板内容，此处根据上下文推测。 -->
            注册
          </button>
        </div>

        <!-- 渲染表单，收集智能鸟舍页面输入数据。 -->
        <el-form
          v-if="mode === 'login'"
          ref="loginFormRef"
          class="form-shell"
          :model="loginForm"
          :rules="loginRules"
          label-position="top"
          @submit.prevent
        >
          <!-- 渲染表单，收集智能鸟舍页面输入数据。 -->
          <el-form-item label="用户名" prop="username">
            <!-- 渲染智能鸟舍前端模板内容，此处根据上下文推测。 -->
            <el-input v-model="loginForm.username" placeholder="请输入用户名" />
          </el-form-item>
          <!-- 渲染表单，收集智能鸟舍页面输入数据。 -->
          <el-form-item label="密码" prop="password">
            <!-- 渲染智能鸟舍前端模板内容，此处根据上下文推测。 -->
            <el-input
              v-model="loginForm.password"
              type="password"
              show-password
              placeholder="请输入密码"
            />
          </el-form-item>

          <!-- 渲染按钮，触发智能鸟舍页面操作。 -->
          <el-button class="primary-button" type="primary" :loading="loginLoading" @click="handleLogin">
            <!-- 渲染智能鸟舍前端模板内容，此处根据上下文推测。 -->
            登录系统
          </el-button>

          <!-- 渲染布局容器，排列智能鸟舍页面元素。 -->
          <div class="panel-actions">
            <!-- 渲染行内文本，展示智能鸟舍状态或说明。 -->
            <span>还没有账号？</span>
            <!-- 渲染按钮，触发智能鸟舍页面操作。 -->
            <el-button link type="primary" @click="switchMode('register')">去注册</el-button>
          </div>
        </el-form>

        <!-- 渲染表单，收集智能鸟舍页面输入数据。 -->
        <el-form
          v-else
          ref="registerFormRef"
          class="form-shell"
          :model="registerForm"
          :rules="registerRules"
          label-position="top"
          @submit.prevent
        >
          <!-- 渲染表单，收集智能鸟舍页面输入数据。 -->
          <el-form-item label="用户名" prop="username">
            <!-- 渲染智能鸟舍前端模板内容，此处根据上下文推测。 -->
            <el-input v-model="registerForm.username" placeholder="请设置登录用户名" />
          </el-form-item>
          <!-- 渲染表单，收集智能鸟舍页面输入数据。 -->
          <el-form-item label="昵称" prop="nickname">
            <!-- 渲染智能鸟舍前端模板内容，此处根据上下文推测。 -->
            <el-input v-model="registerForm.nickname" placeholder="请输入昵称" />
          </el-form-item>
          <!-- 渲染表单，收集智能鸟舍页面输入数据。 -->
          <el-form-item label="密码" prop="password">
            <!-- 渲染智能鸟舍前端模板内容，此处根据上下文推测。 -->
            <el-input
              v-model="registerForm.password"
              type="password"
              show-password
              placeholder="请输入不少于 6 位的密码"
            />
          </el-form-item>
          <!-- 渲染表单，收集智能鸟舍页面输入数据。 -->
          <el-form-item label="绑定鸟舍" prop="birdhouseNo">
            <!-- 渲染下拉选择器，用于切换智能鸟舍筛选条件。 -->
            <el-select v-model="registerForm.birdhouseNo" placeholder="请选择绑定鸟舍" class="full-width">
              <!-- 渲染下拉选项，提供智能鸟舍可选数据。 -->
              <el-option :value="1" label="鸟舍 1" />
              <!-- 渲染下拉选项，提供智能鸟舍可选数据。 -->
              <el-option :value="2" label="鸟舍 2" />
            </el-select>
          </el-form-item>

          <!-- 渲染按钮，触发智能鸟舍页面操作。 -->
          <el-button class="primary-button" type="primary" :loading="registerLoading" @click="handleRegister">
            <!-- 渲染智能鸟舍前端模板内容，此处根据上下文推测。 -->
            提交注册
          </el-button>

          <!-- 渲染布局容器，排列智能鸟舍页面元素。 -->
          <div class="panel-actions">
            <!-- 渲染行内文本，展示智能鸟舍状态或说明。 -->
            <span>已有账号？</span>
            <!-- 渲染按钮，触发智能鸟舍页面操作。 -->
            <el-button link type="primary" @click="switchMode('login')">返回登录</el-button>
          </div>
        </el-form>
      </div>
    </div>
  </div>
</template>

<script setup>
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import { reactive, ref } from 'vue'
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import { useRouter } from 'vue-router'
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import { ElMessage } from 'element-plus'

// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import birdLarge from '../../assets/login/bird-large.png'
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import birdSmall from '../../assets/login/bird-small.png'
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import loginBg from '../../assets/login/login-bg.png'
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import { loginApi, registerApi } from '../../api/auth'
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import { useAuthStore } from '../../stores/auth'

/**
 * 文件作用：登录注册页面，负责用户登录、普通用户注册和登录态保存。
 * 所属流程：输入账号信息 -> 调用认证 API -> 保存 token -> 进入仪表盘。
 */
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const router = useRouter()
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const authStore = useAuthStore()
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const mode = ref('login')
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const loginFormRef = ref(null)
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const registerFormRef = ref(null)
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const loginLoading = ref(false)
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const registerLoading = ref(false)

// 声明变量，保存智能鸟舍业务流程中的中间数据。
const pageStyle = {
  // 执行 LoginView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  '--login-bg': `url(${loginBg})`
}

// 声明变量，保存智能鸟舍业务流程中的中间数据。
const loginForm = reactive({
  // 执行 LoginView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  username: '',
  // 执行 LoginView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  password: ''
})

// 声明变量，保存智能鸟舍业务流程中的中间数据。
const registerForm = reactive({
  // 执行 LoginView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  username: '',
  // 执行 LoginView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  nickname: '',
  // 执行 LoginView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  password: '',
  // 执行 LoginView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  birdhouseNo: 1
})

// 声明变量，保存智能鸟舍业务流程中的中间数据。
const loginRules = {
  // 执行 LoginView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  // 执行 LoginView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }]
}

// 声明变量，保存智能鸟舍业务流程中的中间数据。
const registerRules = {
  // 执行 LoginView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  // 执行 LoginView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  nickname: [{ required: true, message: '请输入昵称', trigger: 'blur' }],
  // 执行 LoginView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  password: [
    // 执行 LoginView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    { required: true, message: '请输入密码', trigger: 'blur' },
    // 执行 LoginView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    { min: 6, message: '密码长度不能少于 6 位', trigger: 'blur' }
  ],
  // 执行 LoginView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  birdhouseNo: [{ required: true, message: '请选择绑定鸟舍', trigger: 'change' }]
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function switchMode(nextMode) {
  // 执行 LoginView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
  mode.value = nextMode
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function handleLogin() {
  // 登录成功后将 token 与用户信息写入 auth store，路由守卫据此放行后台页面。
  // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
  loginFormRef.value?.validate(async (valid) => {
    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (!valid) {
      // 返回当前函数处理结果，供调用方继续使用。
      return
    }

    // 执行 LoginView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    loginLoading.value = true

    // 开始异常保护，避免设备、数据库或网络异常中断服务。
    try {
      // 声明变量，保存智能鸟舍业务流程中的中间数据。
      const data = await loginApi(loginForm)
      // 执行 LoginView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
      authStore.setSession(data)
      // 执行 LoginView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
      ElMessage.success('登录成功')
      // 注册接口路由，将 HTTP 请求转交给智能鸟舍控制器处理。
      router.push('/dashboard')
    // 执行 LoginView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    } finally {
      // 执行 LoginView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
      loginLoading.value = false
    }
  })
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function handleRegister() {
  // 注册入口创建普通用户并绑定鸟舍，注册成功后回到登录表单。
  // 定义箭头函数回调，用于处理智能鸟舍异步或响应式逻辑。
  registerFormRef.value?.validate(async (valid) => {
    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (!valid) {
      // 返回当前函数处理结果，供调用方继续使用。
      return
    }

    // 执行 LoginView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    registerLoading.value = true

    // 开始异常保护，避免设备、数据库或网络异常中断服务。
    try {
      // 等待异步操作完成，例如数据库读写、接口请求或设备指令执行。
      await registerApi({
        // 执行 LoginView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
        username: registerForm.username,
        // 执行 LoginView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
        nickname: registerForm.nickname,
        // 执行 LoginView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
        password: registerForm.password,
        // 执行 LoginView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
        birdhouseNo: registerForm.birdhouseNo
      })

      // 执行 LoginView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
      loginForm.username = registerForm.username
      // 执行 LoginView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
      loginForm.password = ''
      // 执行 LoginView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
      registerForm.nickname = ''
      // 执行 LoginView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
      registerForm.password = ''
      // 执行 LoginView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
      registerForm.birdhouseNo = 1
      // 执行 LoginView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
      switchMode('login')
      // 执行 LoginView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
      ElMessage.success('注册成功，请使用新账号登录')
    // 执行 LoginView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
    } finally {
      // 执行 LoginView.vue 中的智能鸟舍业务代码，此处根据上下文推测。
      registerLoading.value = false
    }
  })
}
</script>

<style scoped>
/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.login-page {
  /* 设置尺寸约束，保证智能鸟舍页面模块稳定显示。 */
  min-height: 100vh;
  /* 设置显示布局方式，影响智能鸟舍页面元素排列。 */
  display: grid;
  /* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
  place-items: center;
  /* 设置间距，调整智能鸟舍页面元素之间的距离。 */
  padding: 32px 20px;
  /* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
  position: relative;
  /* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
  overflow: hidden;
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  background-image:
    /* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
    linear-gradient(180deg, rgba(244, 250, 255, 0.42), rgba(236, 246, 255, 0.5)),
    /* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
    var(--login-bg);
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  background-position: center;
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  background-repeat: no-repeat;
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  background-size: cover;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.login-page::before {
  /* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
  content: '';
  /* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
  position: absolute;
  /* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
  inset: 0;
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  background:
    /* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
    radial-gradient(circle at top center, rgba(255, 255, 255, 0.3), transparent 42%),
    /* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
    linear-gradient(180deg, rgba(255, 255, 255, 0.12), rgba(227, 240, 251, 0.26));
  /* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
  pointer-events: none;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.login-card {
  /* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
  position: relative;
  /* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
  z-index: 1;
  /* 设置尺寸约束，保证智能鸟舍页面模块稳定显示。 */
  width: min(460px, 100%);
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  border-radius: 28px;
  /* 设置间距，调整智能鸟舍页面元素之间的距离。 */
  padding: 38px 34px 30px;
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  background: rgba(255, 255, 255, 0.94);
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  border: 1px solid rgba(181, 208, 232, 0.72);
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  box-shadow: 0 28px 72px rgba(26, 61, 93, 0.16);
  /* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
  backdrop-filter: blur(10px);
  /* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
  isolation: isolate;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.login-card::before {
  /* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
  content: '';
  /* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
  position: absolute;
  /* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
  inset: 0;
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  border-radius: inherit;
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  background: linear-gradient(135deg, rgba(119, 184, 230, 0.08), rgba(255, 255, 255, 0));
  /* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
  z-index: 0;
  /* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
  pointer-events: none;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.card-content {
  /* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
  position: relative;
  /* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
  z-index: 3;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.bird-decoration {
  /* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
  position: absolute;
  /* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
  z-index: 1;
  /* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
  pointer-events: none;
  /* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
  user-select: none;
  /* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
  filter: drop-shadow(0 14px 28px rgba(25, 54, 91, 0.14));
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.bird-top {
  /* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
  top: -26px;
  /* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
  left: -38px;
  /* 设置尺寸约束，保证智能鸟舍页面模块稳定显示。 */
  width: 122px;
  /* 设置尺寸约束，保证智能鸟舍页面模块稳定显示。 */
  height: auto;
  /* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
  z-index: 1;
  /* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
  pointer-events: none;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.bird-bottom {
  /* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
  right: -16px;
  /* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
  bottom: -22px;
  /* 设置尺寸约束，保证智能鸟舍页面模块稳定显示。 */
  width: 108px;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.panel-copy {
  /* 设置间距，调整智能鸟舍页面元素之间的距离。 */
  margin-bottom: 22px;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.eyebrow {
  /* 设置间距，调整智能鸟舍页面元素之间的距离。 */
  margin-bottom: 10px;
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  color: #2b76b9;
  /* 设置文字样式，提升智能鸟舍页面信息可读性。 */
  font-size: 13px;
  /* 设置文字样式，提升智能鸟舍页面信息可读性。 */
  font-weight: 700;
  /* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
  letter-spacing: 0.22em;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
h1 {
  /* 设置间距，调整智能鸟舍页面元素之间的距离。 */
  margin: 0;
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  color: #17324f;
  /* 设置文字样式，提升智能鸟舍页面信息可读性。 */
  font-size: 31px;
  /* 设置文字样式，提升智能鸟舍页面信息可读性。 */
  line-height: 1.2;
  /* 设置文字样式，提升智能鸟舍页面信息可读性。 */
  font-weight: 700;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.panel-description {
  /* 设置间距，调整智能鸟舍页面元素之间的距离。 */
  margin: 10px 0 0;
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  color: #61809c;
  /* 设置文字样式，提升智能鸟舍页面信息可读性。 */
  font-size: 14px;
  /* 设置文字样式，提升智能鸟舍页面信息可读性。 */
  line-height: 1.6;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.panel-switch {
  /* 设置显示布局方式，影响智能鸟舍页面元素排列。 */
  display: grid;
  /* 设置布局对齐规则，使智能鸟舍页面内容排列整齐。 */
  grid-template-columns: repeat(2, minmax(0, 1fr));
  /* 设置间距，调整智能鸟舍页面元素之间的距离。 */
  gap: 8px;
  /* 设置间距，调整智能鸟舍页面元素之间的距离。 */
  margin-bottom: 24px;
  /* 设置间距，调整智能鸟舍页面元素之间的距离。 */
  padding: 6px;
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  border-radius: 999px;
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  background: rgba(230, 241, 250, 0.95);
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  border: 1px solid rgba(183, 209, 231, 0.58);
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.switch-button {
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  border: 0;
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  border-radius: 999px;
  /* 设置间距，调整智能鸟舍页面元素之间的距离。 */
  padding: 11px 14px;
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  color: #62829c;
  /* 设置文字样式，提升智能鸟舍页面信息可读性。 */
  font-size: 14px;
  /* 设置文字样式，提升智能鸟舍页面信息可读性。 */
  font-weight: 600;
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  background: transparent;
  /* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
  cursor: pointer;
  /* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
  transition: all 0.2s ease;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.switch-button.active {
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  color: #174970;
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  background: #ffffff;
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  box-shadow: 0 10px 22px rgba(43, 118, 185, 0.16);
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.switch-button:hover {
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  color: #174970;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.form-shell :deep(.el-form-item) {
  /* 设置间距，调整智能鸟舍页面元素之间的距离。 */
  margin-bottom: 18px;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.form-shell :deep(.el-form-item__label) {
  /* 设置间距，调整智能鸟舍页面元素之间的距离。 */
  padding-bottom: 6px;
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  color: #4e6984;
  /* 设置文字样式，提升智能鸟舍页面信息可读性。 */
  font-size: 13px;
  /* 设置文字样式，提升智能鸟舍页面信息可读性。 */
  font-weight: 600;
}

/* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
.form-shell :deep(.el-input__wrapper),
/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.form-shell :deep(.el-select__wrapper) {
  /* 设置尺寸约束，保证智能鸟舍页面模块稳定显示。 */
  min-height: 46px;
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  border-radius: 14px;
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  box-shadow: 0 0 0 1px #d9e8f3 inset;
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  background: rgba(255, 255, 255, 0.96);
  /* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
  transition: box-shadow 0.2s ease, transform 0.2s ease;
}

/* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
.form-shell :deep(.el-input__wrapper.is-focus),
/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.form-shell :deep(.el-select__wrapper.is-focused) {
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  box-shadow: 0 0 0 1px #59a6e8 inset, 0 0 0 4px rgba(89, 166, 232, 0.15);
}

/* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
.form-shell :deep(.el-input__inner),
/* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
.form-shell :deep(.el-select__placeholder),
/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.form-shell :deep(.el-select__selected-item) {
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  color: #17324f;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.primary-button {
  /* 设置尺寸约束，保证智能鸟舍页面模块稳定显示。 */
  width: 100%;
  /* 设置尺寸约束，保证智能鸟舍页面模块稳定显示。 */
  height: 46px;
  /* 设置间距，调整智能鸟舍页面元素之间的距离。 */
  margin-top: 10px;
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  border: 0;
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  border-radius: 14px;
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  background: linear-gradient(135deg, #4f9edc, #2d79bb);
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  box-shadow: 0 16px 28px rgba(43, 118, 185, 0.22);
  /* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
  transition: transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.primary-button:hover {
  /* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
  transform: translateY(-1px);
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  box-shadow: 0 18px 30px rgba(43, 118, 185, 0.26);
  /* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
  filter: saturate(1.04);
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.panel-actions {
  /* 设置显示布局方式，影响智能鸟舍页面元素排列。 */
  display: flex;
  /* 设置布局对齐规则，使智能鸟舍页面内容排列整齐。 */
  justify-content: center;
  /* 设置布局对齐规则，使智能鸟舍页面内容排列整齐。 */
  align-items: center;
  /* 设置间距，调整智能鸟舍页面元素之间的距离。 */
  gap: 6px;
  /* 设置间距，调整智能鸟舍页面元素之间的距离。 */
  margin-top: 16px;
  /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
  color: #64819b;
  /* 设置文字样式，提升智能鸟舍页面信息可读性。 */
  font-size: 14px;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.panel-actions :deep(.el-button) {
  /* 设置间距，调整智能鸟舍页面元素之间的距离。 */
  padding: 0;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
.full-width {
  /* 设置尺寸约束，保证智能鸟舍页面模块稳定显示。 */
  width: 100%;
}

/* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
@media (max-width: 640px) {
  /* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
  .login-page {
    /* 设置间距，调整智能鸟舍页面元素之间的距离。 */
    padding: 24px 16px;
  }

  /* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
  .login-card {
    /* 设置间距，调整智能鸟舍页面元素之间的距离。 */
    padding: 30px 22px 24px;
    /* 设置颜色、边框或阴影，优化智能鸟舍页面视觉层次。 */
    border-radius: 24px;
  }

  /* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
  .bird-top {
    /* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
    top: -20px;
    /* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
    left: -24px;
    /* 设置尺寸约束，保证智能鸟舍页面模块稳定显示。 */
    width: 88px;
  }

  /* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
  .bird-bottom {
    /* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
    right: -8px;
    /* 设置智能鸟舍页面样式属性，此处根据上下文推测。 */
    bottom: -14px;
    /* 设置尺寸约束，保证智能鸟舍页面模块稳定显示。 */
    width: 82px;
  }

  /* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
  h1 {
    /* 设置文字样式，提升智能鸟舍页面信息可读性。 */
    font-size: 26px;
  }

  /* 定义样式选择器，控制智能鸟舍页面对应区域外观。 */
  .panel-description {
    /* 设置文字样式，提升智能鸟舍页面信息可读性。 */
    font-size: 13px;
  }
}
</style>
