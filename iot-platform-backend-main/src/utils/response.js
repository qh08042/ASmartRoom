// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function createPayload(code, message, data) {
  // 创建统一响应体，便于前端 Axios 拦截器按 code 判断成功或失败。
  // 返回当前函数处理结果，供调用方继续使用。
  return {
    // 执行 response.js 中的智能鸟舍业务代码，此处根据上下文推测。
    code,
    // 执行 response.js 中的智能鸟舍业务代码，此处根据上下文推测。
    message,
    // 执行 response.js 中的智能鸟舍业务代码，此处根据上下文推测。
    data,
    // 执行 response.js 中的智能鸟舍业务代码，此处根据上下文推测。
    timestamp: new Date().toISOString()
  }
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function success(res, data = null, message = 'success', status = 200) {
  // code=0 表示业务成功，data 承载页面需要展示的数据。
  // 返回当前函数处理结果，供调用方继续使用。
  return res.status(status).json(createPayload(0, message, data))
}

// 定义函数，处理智能鸟舍页面或接口中的一段业务逻辑。
function fail(res, message = 'error', status = 500, data = null) {
  // 失败时 code 复用 HTTP 状态码，前端可统一提示 message。
  // 返回当前函数处理结果，供调用方继续使用。
  return res.status(status).json(createPayload(status, message, data))
}

// 导出当前模块能力，供智能鸟舍其他文件复用。
module.exports = {
  // 执行 response.js 中的智能鸟舍业务代码，此处根据上下文推测。
  success,
  // 执行 response.js 中的智能鸟舍业务代码，此处根据上下文推测。
  fail
}
