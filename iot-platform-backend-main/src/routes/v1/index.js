// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const express = require('express')

// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const authMiddleware = require('../../middlewares/auth')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const permission = require('../../middlewares/permission')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const authRoutes = require('./auth.routes')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const dashboardRoutes = require('./dashboard.routes')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const deviceRoutes = require('./device.routes')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const commandRoutes = require('./command.routes')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const alarmRoutes = require('./alarm.routes')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const thresholdRoutes = require('./threshold.routes')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const userRoutes = require('./user.routes')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const systemRoutes = require('./system.routes')

/**
 * 文件作用：v1 版本业务路由聚合，统一设置鉴权和管理员权限边界。
 * 所属流程：前端页面请求 -> JWT 鉴权 -> 对应业务模块 Controller。
 */

// 声明变量，保存智能鸟舍业务流程中的中间数据。
const router = express.Router()

// 注册接口路由，将 HTTP 请求转交给智能鸟舍控制器处理。
router.use('/health', systemRoutes)
// 登录、注册无需登录态；个人资料接口在 auth.routes 内单独加 JWT 鉴权。
// 注册接口路由，将 HTTP 请求转交给智能鸟舍控制器处理。
router.use('/auth', authRoutes)
// 仪表盘、设备、控制、报警和阈值页面均需要登录后访问。
// 注册接口路由，将 HTTP 请求转交给智能鸟舍控制器处理。
router.use('/dashboard', authMiddleware, dashboardRoutes)
// 注册接口路由，将 HTTP 请求转交给智能鸟舍控制器处理。
router.use('/devices', authMiddleware, deviceRoutes)
// 注册接口路由，将 HTTP 请求转交给智能鸟舍控制器处理。
router.use('/commands', authMiddleware, commandRoutes)
// 注册接口路由，将 HTTP 请求转交给智能鸟舍控制器处理。
router.use('/control', authMiddleware, commandRoutes)
// 注册接口路由，将 HTTP 请求转交给智能鸟舍控制器处理。
router.use('/alarms', authMiddleware, alarmRoutes)
// 注册接口路由，将 HTTP 请求转交给智能鸟舍控制器处理。
router.use('/thresholds', authMiddleware, thresholdRoutes)
// 用户管理属于管理员功能，普通用户不能访问该路由组。
// 注册接口路由，将 HTTP 请求转交给智能鸟舍控制器处理。
router.use('/users', authMiddleware, permission('admin'), userRoutes)

// 导出当前模块能力，供智能鸟舍其他文件复用。
module.exports = router
