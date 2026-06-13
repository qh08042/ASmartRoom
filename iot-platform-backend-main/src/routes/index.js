// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const express = require('express')

/**
 * 文件作用：REST API 总路由入口，负责挂载版本化接口。
 * 所属流程：HTTP 请求 -> /api -> /api/v1 业务路由。
 */
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const router = express.Router()
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const v1Routes = require('./v1')

// 注册接口路由，将 HTTP 请求转交给智能鸟舍控制器处理。
router.use('/v1', v1Routes)

// 导出当前模块能力，供智能鸟舍其他文件复用。
module.exports = router
