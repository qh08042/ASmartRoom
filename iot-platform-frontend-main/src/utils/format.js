// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
// 执行 format.js 中的智能鸟舍业务代码，此处根据上下文推测。
export function formatDateTime(value) {
  // 将后端返回的时间统一格式化为页面展示的年月日时分秒。
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (!value) {
    // 返回当前函数处理结果，供调用方继续使用。
    return '--'
  }

  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const date = new Date(value)
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (Number.isNaN(date.getTime())) {
    // 返回当前函数处理结果，供调用方继续使用。
    return String(value)
  }

  // 声明变量，保存智能鸟舍业务流程中的中间数据。
  const pad = (num) => String(num).padStart(2, '0')

  // 返回当前函数处理结果，供调用方继续使用。
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`
}

// 执行 format.js 中的智能鸟舍业务代码，此处根据上下文推测。
export function formatValue(value, unit = '') {
  // 实时值为空时统一显示占位符，避免页面出现 undefined/null。
  // 判断当前条件，决定智能鸟舍业务流程是否继续执行。
  if (value === undefined || value === null || value === '') {
    // 返回当前函数处理结果，供调用方继续使用。
    return '--'
  }

  // 返回当前函数处理结果，供调用方继续使用。
  return `${value}${unit || ''}`
}

// 执行 format.js 中的智能鸟舍业务代码，此处根据上下文推测。
export function sortHistoryPoints(items = []) {
  // 图表组件要求时间升序点位，后端历史接口默认按最新时间倒序返回。
  // 返回当前函数处理结果，供调用方继续使用。
  return [...items].sort((a, b) => new Date(a.recordTime || a.ts) - new Date(b.recordTime || b.ts))
}
