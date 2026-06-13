// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 引入前端模块或组件，供智能鸟舍页面逻辑使用。
import request from '../utils/request'

/**
 * 文件作用：报警接口封装，对应后端 /alarms 模块。
 * 所属流程：报警管理/仪表盘页面 -> 查询规则引擎生成的报警记录。
 */
// 执行 alarms.js 中的智能鸟舍业务代码，此处根据上下文推测。
export function fetchAlarmList(params = {}) {
  // 返回当前函数处理结果，供调用方继续使用。
  return request.get('/alarms', { params })
}
