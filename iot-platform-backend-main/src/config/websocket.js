// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 引入后端模块，供智能鸟舍接口、服务或数据访问逻辑使用。
const config = require('./index')

/**
 * 文件作用：导出 Packet Tracer WebSocket 接入路径。
 * 所属流程：设备接入 -> WebSocket 长连接 -> 平台处理。
 */
// 导出当前模块能力，供智能鸟舍其他文件复用。
module.exports = {
  // 执行 websocket.js 中的智能鸟舍业务代码，此处根据上下文推测。
  path: config.websocket.path
}
