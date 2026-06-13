// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const userDao = require('../dao/user.mysql.dao')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const AppError = require('../utils/http-error')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const { hashPassword } = require('../utils/password')

// 声明变量，保存智能鸟舍业务流程中的中间数据。
const allowedRoles = ['admin', 'user']
/**
 * 文件作用：用户 API Service，负责账号管理、角色校验和普通用户绑定鸟舍规则。
 * 所属流程：管理员维护用户 -> 普通用户绑定鸟舍 -> 页面数据按鸟舍过滤。
 */
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const allowedBirdhouseNumbers = [1, 2]

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function normalizeBirdhouseNo(value, { allowNull = false } = {}) {
  // 当前项目展示两个鸟舍，普通用户必须绑定 1 或 2，管理员可不绑定。
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (value === undefined) {
    // 返回当前函数处理结果，供调用方继续使用。
    return undefined
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (value === null || value === '') {
    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (allowNull) {
      // 返回当前函数处理结果，供调用方继续使用。
      return null
    }

    // 抛出异常，阻止无效的智能鸟舍业务数据继续流转。
    throw new AppError(400, 'birdhouse_no is required')
  }

  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const numericValue = Number(value)

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!allowedBirdhouseNumbers.includes(numericValue)) {
    // 抛出异常，阻止无效的智能鸟舍业务数据继续流转。
    throw new AppError(400, 'birdhouse_no must be 1 or 2')
  }

  // 返回当前函数处理结果，供调用方继续使用。
  return numericValue
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function listUsers(query) {
  // 返回当前函数处理结果，供调用方继续使用。
  return userDao.listUsers(query)
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function getUser(id) {
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const user = await userDao.findById(id)

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!user) {
    // 抛出异常，阻止无效的智能鸟舍业务数据继续流转。
    throw new AppError(404, 'User not found')
  }

  // 返回当前函数处理结果，供调用方继续使用。
  return user
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function createUser(payload) {
  // 创建用户时对用户名、密码、角色和绑定鸟舍进行业务校验。
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const username = payload.username?.trim()
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const password = payload.password?.trim()
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const role = payload.role || 'user'
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const birdhouseNo = normalizeBirdhouseNo(payload.birdhouse_no ?? payload.birdhouseNo, {
    // 执行 user.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    allowNull: role === 'admin'
  })

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!username) {
    // 抛出异常，阻止无效的智能鸟舍业务数据继续流转。
    throw new AppError(400, 'Username is required')
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!password) {
    // 抛出异常，阻止无效的智能鸟舍业务数据继续流转。
    throw new AppError(400, 'Password is required')
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!allowedRoles.includes(role)) {
    // 抛出异常，阻止无效的智能鸟舍业务数据继续流转。
    throw new AppError(400, 'Invalid role')
  }

  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const existingUser = await userDao.findByUsername(username)

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (existingUser) {
    // 抛出异常，阻止无效的智能鸟舍业务数据继续流转。
    throw new AppError(409, 'Username already exists')
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (role === 'user' && birdhouseNo === undefined) {
    // 抛出异常，阻止无效的智能鸟舍业务数据继续流转。
    throw new AppError(400, 'birdhouse_no is required for normal users')
  }

  // 返回当前函数处理结果，供调用方继续使用。
  return userDao.createUser({
    // 执行 user.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    username,
    // 执行 user.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    password: hashPassword(password),
    // 执行 user.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    role,
    // 执行 user.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    nickname: payload.nickname?.trim() || null,
    // 执行 user.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    status: payload.status === undefined ? 1 : Number(payload.status),
    // 执行 user.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    birdhouseNo: birdhouseNo === undefined ? null : birdhouseNo
  })
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function updateUser(id, payload) {
  // 更新用户时保留未提交字段，并重新校验普通用户的绑定鸟舍。
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const currentUser = await userDao.findById(id)

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!currentUser) {
    // 抛出异常，阻止无效的智能鸟舍业务数据继续流转。
    throw new AppError(404, 'User not found')
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (payload.username !== undefined) {
    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const username = payload.username.trim()

    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (!username) {
      // 抛出异常，阻止无效的智能鸟舍业务数据继续流转。
      throw new AppError(400, 'Username is required')
    }

    // 声明变量，保存智能鸟舍业务流程中的中间数据。
    const existingUser = await userDao.findByUsername(username)
    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (existingUser && Number(existingUser.id) !== Number(id)) {
      // 抛出异常，阻止无效的智能鸟舍业务数据继续流转。
      throw new AppError(409, 'Username already exists')
    }
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (payload.role !== undefined && !allowedRoles.includes(payload.role)) {
    // 抛出异常，阻止无效的智能鸟舍业务数据继续流转。
    throw new AppError(400, 'Invalid role')
  }

  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const updatePayload = {}
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const nextRole = payload.role !== undefined ? payload.role : currentUser.role
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const hasBirdhouseField = Object.prototype.hasOwnProperty.call(payload, 'birdhouse_no') ||
    // 执行 user.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    Object.prototype.hasOwnProperty.call(payload, 'birdhouseNo')
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const nextBirdhouseNo = hasBirdhouseField
    // 执行 user.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    ? normalizeBirdhouseNo(payload.birdhouse_no ?? payload.birdhouseNo, {
        // 执行 user.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
        allowNull: nextRole === 'admin'
      })
    // 执行 user.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    : currentUser.birdhouseNo

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (payload.username !== undefined) updatePayload.username = payload.username.trim()
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (payload.password !== undefined) {
    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (!payload.password.trim()) {
      // 抛出异常，阻止无效的智能鸟舍业务数据继续流转。
      throw new AppError(400, 'Password cannot be empty')
    }

    // 处理数据读写或状态维护相关代码，具体作用结合上下文理解。
    updatePayload.password = hashPassword(payload.password.trim())
  }
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (payload.role !== undefined) updatePayload.role = payload.role
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (payload.nickname !== undefined) updatePayload.nickname = payload.nickname.trim()
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (payload.status !== undefined) updatePayload.status = Number(payload.status)
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (hasBirdhouseField) updatePayload.birdhouseNo = nextBirdhouseNo

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (nextRole === 'user' && !nextBirdhouseNo) {
    // 抛出异常，阻止无效的智能鸟舍业务数据继续流转。
    throw new AppError(400, 'birdhouse_no is required for normal users')
  }

  // 返回当前函数处理结果，供调用方继续使用。
  return userDao.updateUser(id, updatePayload)
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function deleteUser(id) {
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const deleted = await userDao.deleteUser(id)

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!deleted) {
    // 抛出异常，阻止无效的智能鸟舍业务数据继续流转。
    throw new AppError(404, 'User not found')
  }

  // 返回当前函数处理结果，供调用方继续使用。
  return true
}

// 导出当前模块能力，供智能鸟舍其他文件复用。
module.exports = {
  // 执行 user.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
  listUsers,
  // 执行 user.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
  getUser,
  // 执行 user.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
  createUser,
  // 处理数据读写或状态维护相关代码，具体作用结合上下文理解。
  updateUser,
  // 处理数据读写或状态维护相关代码，具体作用结合上下文理解。
  deleteUser
}
