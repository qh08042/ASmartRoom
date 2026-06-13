# Packet Tracer WebSocket 对接说明

## 1. WebSocket 地址

推荐直接连接后端接入网关：

```text
ws://<网关IP>:3000/ws/device
```

也支持在连接时把设备号放到查询参数里，便于网关提前建立映射：

```text
ws://<网关IP>:3000/ws/device?device_id=1
```

本地单机调试示例：

```text
ws://127.0.0.1:3000/ws/device?device_id=1
```

## 2. PT 上报 telemetry 消息格式

网关当前默认接收如下 JSON：

```json
{
  "msg_type": "telemetry",
  "device_id": 1,
  "timestamp": "2026-04-03T09:00:00Z",
  "payload": {
    "value": 24.6,
    "unit": "℃"
  }
}
```

字段说明：

- `msg_type`：固定为 `telemetry`
- `device_id`：必须和数据库 `devices.device_id` 对应
- `timestamp`：设备采集时间，推荐 ISO 8601 格式
- `payload.value`：必须是数值
- `payload.unit`：可传 `℃`、`%`、`ug/m3`

兼容建议：

- 如果 PT 端已经能额外带上 `metric_type`，可以一并发送
- 如果不传 `metric_type`，网关会根据 `device_type` 自动推断温度、湿度、粒子三类传感器

## 3. 网关成功返回格式

当 telemetry 被成功接收、写入数据库并更新设备状态后，网关会返回：

```json
{
  "msg_type": "gateway_ack",
  "status": "success",
  "message": "telemetry received",
  "server_time": "2026-04-03T09:00:01.000Z",
  "data": {
    "device_id": 1,
    "metric_type": "temperature",
    "value": 24.6,
    "unit": "℃",
    "record_time": "2026-04-03T09:00:00.000Z"
  }
}
```

## 4. 网关失败返回格式

如果消息格式不正确，网关会返回：

```json
{
  "msg_type": "gateway_ack",
  "status": "error",
  "message": "payload.value must be a number",
  "server_time": "2026-04-03T09:00:01.000Z",
  "data": {
    "device_id": 1
  }
}
```

常见失败原因：

- `device_id` 缺失
- `device_id` 在数据库中不存在
- `payload.value` 不是数值
- `timestamp` 不是合法时间
- `msg_type` 不是 `telemetry`

## 5. 当前网关处理流程

收到 PT telemetry 后，Node.js 网关会依次执行：

1. 校验 JSON 和 `msg_type`
2. 根据 `device_id` 查找设备
3. 打印接入日志
4. 写入 `telemetry_data`
5. 更新 `devices.last_value`
6. 更新 `devices.last_time`
7. 更新 `devices.status = online`
8. 维护内存连接映射 `Map<device_id, ws>`
9. 返回成功或失败 JSON

## 6. 断线重连说明

- 同一 `device_id` 重连时，网关会自动替换旧连接
- 连接关闭后，网关会把该设备状态更新为 `offline`
- 后续手动控制或自动控制可直接使用内存映射查找对应设备连接

## 7. 下行控制命令格式

网关已经支持向 PT 执行器发送标准下行命令：

```json
{
  "msg_type": "command",
  "device_id": 7,
  "timestamp": "2026-04-03T09:05:00Z",
  "command": "set_power",
  "payload": {
    "state": "on"
  }
}
```

空调模式控制示例：

```json
{
  "msg_type": "command",
  "device_id": 4,
  "timestamp": "2026-04-03T09:05:00Z",
  "command": "set_mode",
  "payload": {
    "mode": "heat"
  }
}
```

## 8. 状态回传示例

PT 执行器在收到命令并执行后，需要回传：

```json
{
  "msg_type": "status",
  "device_id": 4,
  "timestamp": "2026-04-03T09:05:01Z",
  "payload": {
    "status": "heat"
  }
}
```

## 9. 执行器持续在线心跳

前端在线状态以 `devices.last_time` 是否新鲜为准。执行器即使一直保持开启或关闭，也必须持续上报 `status` 或 `heartbeat`，否则超过 `DEVICE_OFFLINE_SECONDS` 后会被判定为离线。

推荐空调、加湿器、除湿器、FFU 风扇每 3 到 5 秒发送一次：

```json
{
  "msg_type": "status",
  "device_id": 6,
  "gateway_id": 1,
  "timestamp": "2026-04-03T09:05:01Z",
  "payload": {
    "status": "on"
  }
}
```

`payload.status` 可以是：

- `on`
- `off`
- `heat`
- `cool`

注意：

- `status = off` 表示执行器当前关闭，不表示离线。
- 只要执行器持续上报 `status = off`，并且 `last_time` 未过期，前端应显示在线但关闭。
- 离线只表示长时间没有任何 `telemetry`、`status` 或 `heartbeat` 上报。

也可以发送不带状态的心跳，只刷新在线时间：

```json
{
  "msg_type": "heartbeat",
  "device_id": 6,
  "gateway_id": 1,
  "timestamp": "2026-04-03T09:05:01Z",
  "payload": {}
}
```

Node.js 模拟执行器示例：

```bash
DEVICE_ID=6 INITIAL_STATUS=on HEARTBEAT_MS=5000 node device-simulator/actuator-heartbeat.js
```
