// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import request from '../utils/request'

/**
 * 文件作用：控制接口封装，对应后端 /control 模块。
 * 所属流程：控制中心 -> 手动控制/自动模式/日志 API -> 后端控制链路。
 */
// 执行 commands.js 中的智能鸟舍业务代码，此处根据上下文推测。
export function fetchCommandList(params = {}) {
  // 查询最近控制日志，展示手动、自动和 MQTT 控制结果。
  // 返回当前函数处理结果，供调用方继续使用。
  return request.get('/control/logs', { params })
}

// 执行 commands.js 中的智能鸟舍业务代码，此处根据上下文推测。
export function fetchAutoModeStatus() {
  // 返回当前函数处理结果，供调用方继续使用。
  return request.get('/control/auto-mode')
}

// 处理数据读写或状态维护相关代码，具体作用结合上下文理解。
export function updateAutoModeApi(enabled) {
  // 返回当前函数处理结果，供调用方继续使用。
  return request.post('/control/auto-mode', { enabled })
}

// 执行 commands.js 中的智能鸟舍业务代码，此处根据上下文推测。
export function manualControlApi(data) {
  // 下发执行器手动控制命令，最终由后端通过 PT WebSocket 发送到目标设备。
  // 返回当前函数处理结果，供调用方继续使用。
  return request.post('/control/manual', data)
}

// 执行 commands.js 中的智能鸟舍业务代码，此处根据上下文推测。
export function offAlarmApi(data) {
  // 返回当前函数处理结果，供调用方继续使用。
  return request.post('/control/off-alarm', data)
}
