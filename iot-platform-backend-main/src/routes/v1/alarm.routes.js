// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const express = require('express')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const alarmController = require('../../controllers/alarm.api.controller')

/**
 * 文件作用：报警管理路由，服务报警列表和告警状态展示。
 * 所属流程：规则引擎产生告警 -> 报警记录查询 -> 前端列表展示。
 */
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const router = express.Router()

// 注册接口路由，将 HTTP 请求转交给智能鸟舍控制器处理。
router.get('/', alarmController.list)

// 导出当前模块能力，供智能鸟舍其他文件复用。
module.exports = router
