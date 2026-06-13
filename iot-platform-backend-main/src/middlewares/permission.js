// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const AppError = require('../utils/http-error')

/**
 * 文件作用：角色权限中间件，用于区分管理员与普通用户可访问的接口。
 * 所属流程：JWT 鉴权 -> req.user.role 判断 -> 放行或拒绝请求。
 */
// 导出当前模块能力，供智能鸟舍其他文件复用。
module.exports = (...roles) => {
  // 返回当前函数处理结果，供调用方继续使用。
  return (req, res, next) => {
    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (!req.user) {
      // 返回当前函数处理结果，供调用方继续使用。
      return next(new AppError(401, 'Unauthorized'))
    }

    // 当前项目中管理员角色为 admin，普通用户角色为 user。
    // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
    if (!roles.includes(req.user.role)) {
      // 返回当前函数处理结果，供调用方继续使用。
      return next(new AppError(403, 'Forbidden'))
    }

    // 执行 permission.js 中的智能鸟舍业务代码，此处根据上下文推测。
    next()
  }
}
