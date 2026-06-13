// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const express = require('express')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const thresholdController = require('../../controllers/threshold.api.controller')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const permission = require('../../middlewares/permission')

/**
 * 文件作用：阈值规则路由，服务控制中心的自动联动规则配置。
 * 所属流程：阈值展示 -> 管理员调整 -> 规则引擎按新阈值判断。
 */
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const router = express.Router()

// 注册接口路由，将 HTTP 请求转交给智能鸟舍控制器处理。
router.get('/', thresholdController.list)
// 注册接口路由，将 HTTP 请求转交给智能鸟舍控制器处理。
router.get('/:id', thresholdController.detail)
// 阈值修改会影响自动控制策略，仅管理员允许操作。
// 注册接口路由，将 HTTP 请求转交给智能鸟舍控制器处理。
router.put('/:id', permission('admin'), thresholdController.update)

// 导出当前模块能力，供智能鸟舍其他文件复用。
module.exports = router
