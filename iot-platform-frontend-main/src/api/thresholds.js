// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import request from '../utils/request'

/**
 * 文件作用：阈值接口封装，对应后端 /thresholds 模块。
 * 所属流程：控制中心阈值表格 -> 查询或管理员更新自动联动规则。
 */
// 执行 thresholds.js 中的智能鸟舍业务代码，此处根据上下文推测。
export function fetchThresholdList(params = {}) {
  // 返回当前函数处理结果，供调用方继续使用。
  return request.get('/thresholds', { params })
}

// 处理数据读写或状态维护相关代码，具体作用结合上下文理解。
export function updateThresholdApi(id, data) {
  // 返回当前函数处理结果，供调用方继续使用。
  return request.put(`/thresholds/${id}`, data)
}
