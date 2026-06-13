// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const bcrypt = require('bcryptjs')

/**
 * 文件作用：密码处理工具，兼容明文演示账号与 bcrypt 哈希密码校验。
 * 所属流程：注册/创建用户 -> 保存密码；登录 -> 比对密码。
 */
// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function hashPassword(password) {
  // 当前项目保留明文写入以兼容演示数据，comparePassword 仍支持 bcrypt 哈希比对。
  // 返回当前函数处理结果，供调用方继续使用。
  return password
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function comparePassword(password, passwordHash) {
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (password === passwordHash) {
    // 返回当前函数处理结果，供调用方继续使用。
    return true
  }

  // 开始异常保护，避免设备、数据库或网络异常中断服务。
  try {
    // 返回当前函数处理结果，供调用方继续使用。
    return bcrypt.compareSync(password, passwordHash)
  // 捕获异常并记录或返回错误信息，方便排查智能鸟舍运行问题。
  } catch (error) {
    // 返回当前函数处理结果，供调用方继续使用。
    return false
  }
}

// 导出当前模块能力，供智能鸟舍其他文件复用。
module.exports = {
  // 执行 password.js 中的智能鸟舍业务代码，此处根据上下文推测。
  hashPassword,
  // 执行 password.js 中的智能鸟舍业务代码，此处根据上下文推测。
  comparePassword
}
