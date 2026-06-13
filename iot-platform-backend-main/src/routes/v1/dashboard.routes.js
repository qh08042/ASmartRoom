// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const express = require('express')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const dashboardController = require('../../controllers/dashboard.api.controller')

/**
 * 文件作用：仪表盘路由，服务首页实时概览数据。
 * 所属流程：设备状态汇总 -> 告警汇总 -> 前端可视化展示。
 */
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const router = express.Router()

// 注册接口路由，将 HTTP 请求转交给智能鸟舍控制器处理。
router.get('/summary', dashboardController.summary)

// 导出当前模块能力，供智能鸟舍其他文件复用。
module.exports = router
