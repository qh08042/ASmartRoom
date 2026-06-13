// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 执行 realtime-dicts.js 中的智能鸟舍业务代码，此处根据上下文推测。
export const birdhouseScopeOptions = [
  // 执行 realtime-dicts.js 中的智能鸟舍业务代码，此处根据上下文推测。
  { label: '双鸟舍总览', value: '' },
  // 执行 realtime-dicts.js 中的智能鸟舍业务代码，此处根据上下文推测。
  { label: '仅看鸟舍 1', value: 1 },
  // 执行 realtime-dicts.js 中的智能鸟舍业务代码，此处根据上下文推测。
  { label: '仅看鸟舍 2', value: 2 }
]

/**
 * 文件作用：实时页面字典工具，统一鸟舍范围、设备类型和指标名称展示。
 * 所属流程：后端字段值 -> 前端中文标签 -> 页面筛选和状态展示。
 */
// 执行 realtime-dicts.js 中的智能鸟舍业务代码，此处根据上下文推测。
export const deviceTypeOptionsClean = [
  // 执行 realtime-dicts.js 中的智能鸟舍业务代码，此处根据上下文推测。
  { label: '温度传感器', value: 'temperature_sensor' },
  // 执行 realtime-dicts.js 中的智能鸟舍业务代码，此处根据上下文推测。
  { label: '湿度传感器', value: 'humidity_sensor' },
  // 执行 realtime-dicts.js 中的智能鸟舍业务代码，此处根据上下文推测。
  { label: '粒子传感器', value: 'particle_sensor' },
  // 执行 realtime-dicts.js 中的智能鸟舍业务代码，此处根据上下文推测。
  { label: '空调', value: 'air_conditioner' },
  // 执行 realtime-dicts.js 中的智能鸟舍业务代码，此处根据上下文推测。
  { label: 'FFU 风扇', value: 'fan' },
  // 执行 realtime-dicts.js 中的智能鸟舍业务代码，此处根据上下文推测。
  { label: '加湿器', value: 'humidifier' },
  // 执行 realtime-dicts.js 中的智能鸟舍业务代码，此处根据上下文推测。
  { label: '除湿器', value: 'dehumidifier' }
]

// 声明变量，保存智能鸟舍业务流程中的中间数据。
const deviceTypeLabelMap = Object.fromEntries(deviceTypeOptionsClean.map((item) => [item.value, item.label]))

// 执行 realtime-dicts.js 中的智能鸟舍业务代码，此处根据上下文推测。
export function formatDeviceTypeClean(type) {
  // 返回当前函数处理结果，供调用方继续使用。
  return deviceTypeLabelMap[type] || type || '--'
}

// 执行 realtime-dicts.js 中的智能鸟舍业务代码，此处根据上下文推测。
export function inferMetricTypeClean(deviceType) {
  // 根据传感器设备类型推断指标类型，用于设备详情历史曲线查询。
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const mapping = {
    // 执行 realtime-dicts.js 中的智能鸟舍业务代码，此处根据上下文推测。
    temperature_sensor: 'temperature',
    // 执行 realtime-dicts.js 中的智能鸟舍业务代码，此处根据上下文推测。
    humidity_sensor: 'humidity',
    // 执行 realtime-dicts.js 中的智能鸟舍业务代码，此处根据上下文推测。
    particle_sensor: 'particle'
  }

  // 返回当前函数处理结果，供调用方继续使用。
  return mapping[deviceType] || ''
}

// 执行 realtime-dicts.js 中的智能鸟舍业务代码，此处根据上下文推测。
export function metricLabelClean(metricType) {
  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const mapping = {
    // 执行 realtime-dicts.js 中的智能鸟舍业务代码，此处根据上下文推测。
    temperature: '温度',
    // 执行 realtime-dicts.js 中的智能鸟舍业务代码，此处根据上下文推测。
    humidity: '湿度',
    // 执行 realtime-dicts.js 中的智能鸟舍业务代码，此处根据上下文推测。
    particle: '粒子浓度'
  }

  // 返回当前函数处理结果，供调用方继续使用。
  return mapping[metricType] || metricType || '--'
}
