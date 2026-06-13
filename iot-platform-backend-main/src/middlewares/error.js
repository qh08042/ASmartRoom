// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const { fail } = require('../utils/response')

/**
 * 文件作用：统一错误处理中间件，将异常转换为固定响应格式。
 * 所属流程：Controller/Service 抛错 -> Express 捕获 -> fail 响应前端。
 */
// 导出当前模块能力，供智能鸟舍其他文件复用。
module.exports = (err, req, res, next) => {
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const statusCode = err.statusCode || 500
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const message = err.message || 'Internal Server Error'

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (statusCode >= 500) {
    // 执行 error.js 中的智能鸟舍业务代码，此处根据上下文推测。
    console.error(err)
  }

  // 执行 error.js 中的智能鸟舍业务代码，此处根据上下文推测。
  fail(res, message, statusCode, err.details || null)
}
