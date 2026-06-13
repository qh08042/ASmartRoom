// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const express = require('express')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const commandController = require('../../controllers/command.api.controller')

/**
 * 文件作用：控制路由，服务控制中心页面的手动控制、熄灯、自动模式和控制日志。
 * 所属流程：前端控制请求 -> 命令服务 -> PT 网关下发到执行器。
 */
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const router = express.Router()

// /control/logs 与 /commands 复用同一查询逻辑，兼容不同前端菜单入口。
// 注册接口路由，将 HTTP 请求转交给智能鸟舍控制器处理。
router.get('/', commandController.list)
// 注册接口路由，将 HTTP 请求转交给智能鸟舍控制器处理。
router.get('/logs', commandController.list)
// 注册接口路由，将 HTTP 请求转交给智能鸟舍控制器处理。
router.get('/auto-mode', commandController.getAutoMode)
// 注册接口路由，将 HTTP 请求转交给智能鸟舍控制器处理。
router.post('/auto-mode', commandController.updateAutoMode)
// 注册接口路由，将 HTTP 请求转交给智能鸟舍控制器处理。
router.post('/manual', commandController.manualControl)
// 注册接口路由，将 HTTP 请求转交给智能鸟舍控制器处理。
router.post('/off-alarm', commandController.offAlarm)

// 导出当前模块能力，供智能鸟舍其他文件复用。
module.exports = router
