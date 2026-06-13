// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const userDao = require('../dao/user.mysql.dao')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const { comparePassword, hashPassword } = require('../utils/password')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const { signToken } = require('../utils/token')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const AppError = require('../utils/http-error')

/**
 * 文件作用：认证 API Service，负责登录校验、注册普通用户和读取当前用户资料。
 * 所属流程：登录页 -> 用户校验 -> JWT 生成 -> 前端保存 token。
 */
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const allowedBirdhouseNumbers = [1, 2]

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function login(payload) {
  // 登录时校验账号、密码和账号状态，通过后签发包含角色和绑定鸟舍的 token。
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const username = payload.username?.trim()
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const password = payload.password?.trim()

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

  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const user = await userDao.findByUsername(username)

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!user || !comparePassword(password, user.password)) {
    // 抛出异常，阻止无效的智能鸟舍业务数据继续流转。
    throw new AppError(401, 'Invalid username or password')
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (Number(user.status) !== 1) {
    // 抛出异常，阻止无效的智能鸟舍业务数据继续流转。
    throw new AppError(403, 'User account is disabled')
  }

  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const safeUser = userDao.sanitizeUser(user)
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const token = signToken({
    // 执行 auth.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    id: safeUser.id,
    // 执行 auth.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    username: safeUser.username,
    // 执行 auth.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    role: safeUser.role,
    // 执行 auth.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    nickname: safeUser.nickname,
    // 执行 auth.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    birdhouseNo: safeUser.birdhouseNo ?? null
  })

  // 返回当前函数处理结果，供调用方继续使用。
  return {
    // 执行 auth.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    token,
    // 执行 auth.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    user: safeUser
  }
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function register(payload) {
  // 注册入口只创建普通用户，并要求绑定具体鸟舍。
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const username = payload.username?.trim()
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const nickname = payload.nickname?.trim()
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const password = payload.password?.trim()
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const birdhouseNo = Number(payload.birdhouse_no ?? payload.birdhouseNo)

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!username) {
    // 抛出异常，阻止无效的智能鸟舍业务数据继续流转。
    throw new AppError(400, 'Username is required')
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!nickname) {
    // 抛出异常，阻止无效的智能鸟舍业务数据继续流转。
    throw new AppError(400, 'Nickname is required')
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!password) {
    // 抛出异常，阻止无效的智能鸟舍业务数据继续流转。
    throw new AppError(400, 'Password is required')
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (password.length < 6) {
    // 抛出异常，阻止无效的智能鸟舍业务数据继续流转。
    throw new AppError(400, 'Password must be at least 6 characters')
  }

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!allowedBirdhouseNumbers.includes(birdhouseNo)) {
    // 抛出异常，阻止无效的智能鸟舍业务数据继续流转。
    throw new AppError(400, 'birdhouse_no must be 1 or 2')
  }

  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const existingUser = await userDao.findByUsername(username)

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (existingUser) {
    // 抛出异常，阻止无效的智能鸟舍业务数据继续流转。
    throw new AppError(409, 'Username already exists')
  }

  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const createdUser = await userDao.createUser({
    // 执行 auth.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    username,
    // 执行 auth.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    password: hashPassword(password),
    // 执行 auth.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    role: 'user',
    // 执行 auth.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    nickname,
    // 执行 auth.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    status: 1,
    // 执行 auth.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
    birdhouseNo
  })

  // 返回当前函数处理结果，供调用方继续使用。
  return userDao.sanitizeUser(createdUser)
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
async function getProfile(authUser) {
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const user = await userDao.findById(authUser.id)

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!user) {
    // 抛出异常，阻止无效的智能鸟舍业务数据继续流转。
    throw new AppError(404, 'User not found')
  }

  // 返回当前函数处理结果，供调用方继续使用。
  return user
}

// 导出当前模块能力，供智能鸟舍其他文件复用。
module.exports = {
  // 执行 auth.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
  login,
  // 执行 auth.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
  register,
  // 执行 auth.api.service.js 中的智能鸟舍业务代码，此处根据上下文推测。
  getProfile
}
