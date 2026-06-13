// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const { verifyToken } = require('../utils/token')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const AppError = require('../utils/http-error')

/**
 * 文件作用：JWT 鉴权中间件，解析 Bearer Token 并挂载登录用户身份。
 * 所属流程：前端请求 -> Token 校验 -> req.user 供权限和业务过滤使用。
 */
// 导出当前模块能力，供智能鸟舍其他文件复用。
module.exports = (req, res, next) => {
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const authHeader = req.headers.authorization || ''

  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!authHeader.startsWith('Bearer ')) {
    // 返回当前函数处理结果，供调用方继续使用。
    return next(new AppError(401, 'Unauthorized'))
  }

  // 去掉 Bearer 前缀后校验 JWT，校验通过的用户信息会挂载到 req.user。
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const token = authHeader.slice(7)

  // 开始异常保护，避免设备、数据库或网络异常中断服务。
  try {
    // 执行 auth.js 中的智能鸟舍业务代码，此处根据上下文推测。
    req.user = verifyToken(token)
    // 执行 auth.js 中的智能鸟舍业务代码，此处根据上下文推测。
    next()
  // 捕获异常并记录或返回错误信息，方便排查智能鸟舍运行问题。
  } catch (error) {
    // 执行 auth.js 中的智能鸟舍业务代码，此处根据上下文推测。
    next(new AppError(401, 'Token expired or invalid'))
  }
}
