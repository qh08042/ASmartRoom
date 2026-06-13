// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const express = require('express')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const authController = require('../../controllers/auth.api.controller')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const authMiddleware = require('../../middlewares/auth')

/**
 * 文件作用：认证路由，服务登录页、注册页和当前用户信息读取。
 * 所属流程：用户登录 -> JWT 签发 -> 前端保存登录态。
 */
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const router = express.Router()

// 注册接口路由，将 HTTP 请求转交给智能鸟舍控制器处理。
router.post('/login', authController.login)
// 注册接口路由，将 HTTP 请求转交给智能鸟舍控制器处理。
router.post('/register', authController.register)
// profile 依赖 token 中的用户身份，用于刷新前端全局用户信息。
// 注册接口路由，将 HTTP 请求转交给智能鸟舍控制器处理。
router.get('/profile', authMiddleware, authController.profile)

// 导出当前模块能力，供智能鸟舍其他文件复用。
module.exports = router
