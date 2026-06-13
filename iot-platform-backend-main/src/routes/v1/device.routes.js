// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const express = require('express')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const deviceController = require('../../controllers/device.api.controller')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const telemetryController = require('../../controllers/telemetry.api.controller')

/**
 * 文件作用：设备管理路由，服务设备列表、设备详情和遥测历史页面。
 * 所属流程：设备档案管理 -> 实时状态查看 -> 历史遥测查询。
 */
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const router = express.Router()

// 注册接口路由，将 HTTP 请求转交给智能鸟舍控制器处理。
router.get('/', deviceController.list)
// 注册接口路由，将 HTTP 请求转交给智能鸟舍控制器处理。
router.post('/', deviceController.create)
// 最新状态和遥测历史用于设备详情页展示当前值与曲线数据。
// 注册接口路由，将 HTTP 请求转交给智能鸟舍控制器处理。
router.get('/:deviceId/status/latest', deviceController.latestStatus)
// 注册接口路由，将 HTTP 请求转交给智能鸟舍控制器处理。
router.get('/:deviceId/telemetry/history', telemetryController.getDeviceHistory)
// 注册接口路由，将 HTTP 请求转交给智能鸟舍控制器处理。
router.get('/:deviceId', deviceController.detail)
// 注册接口路由，将 HTTP 请求转交给智能鸟舍控制器处理。
router.put('/:deviceId', deviceController.update)
// 注册接口路由，将 HTTP 请求转交给智能鸟舍控制器处理。
router.delete('/:deviceId', deviceController.remove)

// 导出当前模块能力，供智能鸟舍其他文件复用。
module.exports = router
