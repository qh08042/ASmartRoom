// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const jwt = require('jsonwebtoken')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const config = require('../config')

/**
 * 文件作用：JWT 签发与校验工具。
 * 所属流程：登录成功 -> 生成 token；请求进入 -> 校验 token。
 */
// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function signToken(payload, expiresIn = '8h') {
  // 返回当前函数处理结果，供调用方继续使用。
  return jwt.sign(payload, config.jwtSecret, { expiresIn })
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function verifyToken(token) {
  // 返回当前函数处理结果，供调用方继续使用。
  return jwt.verify(token, config.jwtSecret)
}

// 导出当前模块能力，供智能鸟舍其他文件复用。
module.exports = {
  // 执行 token.js 中的智能鸟舍业务代码，此处根据上下文推测。
  signToken,
  // 执行 token.js 中的智能鸟舍业务代码，此处根据上下文推测。
  verifyToken
}
