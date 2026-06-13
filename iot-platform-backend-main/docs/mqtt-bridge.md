# MQTT 桥接说明

## 1. 功能概述

当前后端已经实现最小可运行版本的 MQTT 桥接：

- Node.js 自动连接 Mosquitto
- Packet Tracer 遥测数据自动发布到 `v1/tel`
- 后端自动订阅 `v1/attr`
- 收到 MQTT 控制消息后，按 `device_id` 转发给对应的 PT 执行器
- 控制日志来源记录为 `mqtt`

核心文件：

- [mqtt.service.js](../src/services/mqtt.service.js)
- [pt-gateway.service.js](../src/services/pt-gateway.service.js)
- [control-dispatch.service.js](../src/services/control-dispatch.service.js)

## 2. 环境变量

```env
MQTT_URL=mqtt://127.0.0.1:1883
MQTT_USERNAME=
MQTT_PASSWORD=
MQTT_CLIENT_ID=smart-birdhouse-backend
MQTT_PUB_TOPIC=v1/tel
MQTT_SUB_TOPIC=v1/attr
MQTT_RECONNECT_PERIOD=3000
```

本项目默认不启用复杂认证，适合本地毕业设计演示。

## 3. 遥测发布格式

当 PT 设备上报温度、湿度或粒子浓度后，后端会把消息发布到 `v1/tel`：

```json
{
  "msg_type": "telemetry",
  "source": "pt_gateway",
  "device_id": 1,
  "device_name": "鸟舍1温度传感器",
  "birdhouse_no": 1,
  "metric_type": "temperature",
  "timestamp": "2026-04-03T13:00:00.000Z",
  "payload": {
    "value": 24.6,
    "unit": "℃"
  }
}
```

## 4. 控制订阅格式

向 `v1/attr` 发布以下 JSON，后端会转发给对应 PT 执行器：

```json
{
  "device_id": 7,
  "command": "set_power",
  "payload": {
    "state": "on"
  }
}
```

空调控制示例：

```json
{
  "device_id": 4,
  "command": "set_mode",
  "payload": {
    "mode": "cool"
  }
}
```

## 5. Mosquitto 本地测试

### 启动 Broker

如果 Mosquitto 已加入系统环境变量：

```powershell
mosquitto -v
```

如果没有加入环境变量，可使用默认安装路径：

```powershell
"C:\Program Files\mosquitto\mosquitto.exe" -v
```

### 监听遥测主题

```powershell
mosquitto_sub -h 127.0.0.1 -p 1883 -t v1/tel -v
```

### 发布控制消息

```powershell
mosquitto_pub -h 127.0.0.1 -p 1883 -t v1/attr -m "{\"device_id\":7,\"command\":\"set_power\",\"payload\":{\"state\":\"on\"}}"
```

空调降温示例：

```powershell
mosquitto_pub -h 127.0.0.1 -p 1883 -t v1/attr -m "{\"device_id\":4,\"command\":\"set_mode\",\"payload\":{\"mode\":\"cool\"}}"
```

## 6. 推荐联调流程

1. 启动 MySQL、Mosquitto 和后端服务。
2. 让 PT 传感器和执行器连接 Node.js WebSocket 接入网关。
3. 在 `mosquitto_sub` 终端观察 `v1/tel`。
4. 让 PT 传感器发送一条 telemetry。
5. 确认 `v1/tel` 收到消息。
6. 使用 `mosquitto_pub` 向 `v1/attr` 发送控制命令。
7. 确认 PT 执行器收到命令，且数据库 `control_logs` 记录来源为 `mqtt`。
