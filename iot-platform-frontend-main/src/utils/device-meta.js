// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 执行 device-meta.js 中的智能鸟舍业务代码，此处根据上下文推测。
export const birdhouseOptions = [
  // 执行 device-meta.js 中的智能鸟舍业务代码，此处根据上下文推测。
  { label: '全部鸟舍', value: '' },
  // 执行 device-meta.js 中的智能鸟舍业务代码，此处根据上下文推测。
  { label: '鸟舍 1', value: 1 },
  // 执行 device-meta.js 中的智能鸟舍业务代码，此处根据上下文推测。
  { label: '鸟舍 2', value: 2 }
]

/**
 * 文件作用：设备元数据字典，提供设备类型名称和执行器类型判断。
 * 所属流程：设备列表/控制中心 -> 设备类型字段 -> 中文展示和控制按钮判断。
 */
// 执行 device-meta.js 中的智能鸟舍业务代码，此处根据上下文推测。
export const deviceTypeOptions = [
  // 执行 device-meta.js 中的智能鸟舍业务代码，此处根据上下文推测。
  { label: '温度传感器', value: 'temperature_sensor' },
  // 执行 device-meta.js 中的智能鸟舍业务代码，此处根据上下文推测。
  { label: '湿度传感器', value: 'humidity_sensor' },
  // 执行 device-meta.js 中的智能鸟舍业务代码，此处根据上下文推测。
  { label: '粒子传感器', value: 'particle_sensor' },
  // 执行 device-meta.js 中的智能鸟舍业务代码，此处根据上下文推测。
  { label: '空调', value: 'air_conditioner' },
  // 执行 device-meta.js 中的智能鸟舍业务代码，此处根据上下文推测。
  { label: 'FFU 风扇', value: 'fan' },
  // 执行 device-meta.js 中的智能鸟舍业务代码，此处根据上下文推测。
  { label: '加湿器', value: 'humidifier' },
  // 执行 device-meta.js 中的智能鸟舍业务代码，此处根据上下文推测。
  { label: '除湿器', value: 'dehumidifier' }
]

// 声明变量，保存智能鸟舍业务流程中的中间数据。
const deviceTypeLabelMap = Object.fromEntries(deviceTypeOptions.map((item) => [item.value, item.label]))

// 执行 device-meta.js 中的智能鸟舍业务代码，此处根据上下文推测。
export const actuatorTypes = ['air_conditioner', 'fan', 'humidifier', 'dehumidifier']

// 执行 device-meta.js 中的智能鸟舍业务代码，此处根据上下文推测。
export function formatDeviceType(type) {
  // 返回当前函数处理结果，供调用方继续使用。
  return deviceTypeLabelMap[type] || type || '--'
}

// 执行 device-meta.js 中的智能鸟舍业务代码，此处根据上下文推测。
export function isActuatorType(type) {
  // 只有执行器类型才在控制中心显示快捷控制按钮。
  // 返回当前函数处理结果，供调用方继续使用。
  return actuatorTypes.includes(type)
}
