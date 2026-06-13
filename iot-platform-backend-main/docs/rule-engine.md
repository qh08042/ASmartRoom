# 自动控制规则引擎说明

## 1. 核心规则

- 开风扇：`particle >= 40`
- 关风扇：`particle <= 35`
- 开热空调：`temperature < 22`
- 关热空调：`temperature >= 25`
- 开冷空调：`temperature >= 28`
- 关冷空调：`temperature <= 25`
- 开加湿器：`humidity < 40`
- 关加湿器：`humidity >= 50`
- 开除湿器：`humidity > 60`
- 关除湿器：`humidity <= 50`

以上数值为初始化 SQL 的默认值。运行时规则引擎不使用硬编码阈值，而是在每次处理 PT `telemetry` 上报时按 `metric_type` 查询 MySQL `threshold_config` 表中启用的规则，所以前端修改阈值后不需要重启后端。

## 2. 调用流程

1. Packet Tracer 设备通过 WebSocket 向网关发送 `telemetry`
2. 网关在 [pt-gateway.service.js](../src/services/pt-gateway.service.js) 中完成：
   - 校验消息
   - 遥测入库
   - 更新设备最新值和在线状态
3. 遥测落库成功后，网关调用 [rule-engine.service.js](../src/services/rule-engine.service.js)
4. 规则引擎按 `metric_type` 读取启用中的阈值规则
5. 规则引擎先写入或恢复 `alarms`
6. 如果全局自动模式关闭，则只保留告警，不执行自动控制
7. 如果目标执行器存在手动优先锁，则跳过自动控制
8. 如果需要执行控制，则调用 [control-dispatch.service.js](../src/services/control-dispatch.service.js)
9. 控制分发层会：
   - 生成 PT 下行命令
   - 通过 WebSocket 发送到目标执行器
   - 记录 `control_logs`
   - 成功时更新执行器状态
   - 失败时写入 `failed`

## 3. 手动优先说明

- 用户通过手动控制接口操作执行器后，系统会给该执行器增加一个短期手动优先锁
- 在锁有效期内，规则引擎不会自动覆盖该执行器状态
- 这种做法简单、稳定，适合毕业设计答辩演示

## 4. 示例执行过程

### 示例 1：粒子浓度过高，自动开风扇

传感器上报：

```json
{
  "msg_type": "telemetry",
  "device_id": 13,
  "timestamp": "2026-04-03T10:00:00Z",
  "payload": {
    "value": 42.8,
    "unit": "ug/m3"
  }
}
```

系统处理过程：

1. `device_id = 13` 的粒子数据写入 `telemetry_data`
2. 更新 `devices.device_id = 13` 的最新值和时间
3. 规则引擎判断 `42.8 >= 40`，触发风扇联动
4. 写入一条 `particle_high` 告警
5. 查找同一鸟舍的 `fan` 执行器
6. 生成下行命令：

```json
{
  "msg_type": "command",
  "device_id": 17,
  "timestamp": "2026-04-03T10:00:00Z",
  "command": "set_power",
  "payload": {
    "state": "on"
  }
}
```

7. 如果执行器在线，则 `control_logs` 记录结果为 `success`
8. 如果执行器不在线，则 `control_logs` 记录结果为 `failed`

### 示例 2：用户手动关闭风扇，自动模式暂不覆盖

1. 前端调用手动控制接口，向风扇发送 `set_power off`
2. 系统记录 `source = manual`
3. 系统给该风扇增加手动优先锁
4. 锁有效期内，即使粒子再次超限，规则引擎也只记录告警，不自动重新开风扇

## 5. 关键文件

- [rule-engine.service.js](../src/services/rule-engine.service.js)
- [control-dispatch.service.js](../src/services/control-dispatch.service.js)
- [control-mode.service.js](../src/services/control-mode.service.js)
- [pt-gateway.service.js](../src/services/pt-gateway.service.js)
