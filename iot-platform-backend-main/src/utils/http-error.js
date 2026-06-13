// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 定义服务类，封装智能鸟舍相关业务能力。
class AppError extends Error {
  /**
   * 构造业务异常，statusCode 会由统一错误处理中间件转换为 HTTP 响应状态。
   */
  // 定义类方法，执行智能鸟舍系统中的对应业务动作。
  constructor(statusCode, message, details = null) {
    // 执行 http-error.js 中的智能鸟舍业务代码，此处根据上下文推测。
    super(message)
    // 执行 http-error.js 中的智能鸟舍业务代码，此处根据上下文推测。
    this.statusCode = statusCode
    // 执行 http-error.js 中的智能鸟舍业务代码，此处根据上下文推测。
    this.details = details
  }
}

// 导出当前模块能力，供智能鸟舍其他文件复用。
module.exports = AppError
