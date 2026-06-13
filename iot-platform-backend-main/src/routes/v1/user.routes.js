// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const express = require('express')
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const userController = require('../../controllers/user.api.controller')

/**
 * 文件作用：用户管理路由，服务管理员维护账号、角色和绑定鸟舍。
 * 所属流程：管理员管理用户 -> 普通用户绑定鸟舍 -> 权限过滤生效。
 */
// 声明变量，保存智能鸟舍业务流程中的中间数据。
const router = express.Router()

// 注册接口路由，将 HTTP 请求转交给智能鸟舍控制器处理。
router.get('/', userController.list)
// 注册接口路由，将 HTTP 请求转交给智能鸟舍控制器处理。
router.get('/:id', userController.detail)
// 注册接口路由，将 HTTP 请求转交给智能鸟舍控制器处理。
router.post('/', userController.create)
// 注册接口路由，将 HTTP 请求转交给智能鸟舍控制器处理。
router.put('/:id', userController.update)
// 注册接口路由，将 HTTP 请求转交给智能鸟舍控制器处理。
router.delete('/:id', userController.remove)

// 导出当前模块能力，供智能鸟舍其他文件复用。
module.exports = router
