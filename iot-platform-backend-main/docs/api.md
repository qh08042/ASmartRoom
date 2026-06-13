# Smart Birdhouse Backend API

Base URL: `/api/v1`

除 `POST /auth/login` 和 `GET /health` 外，其余接口都需要携带：

```http
Authorization: Bearer <token>
```

统一返回结构：

```json
{
  "code": 0,
  "message": "success",
  "data": {},
  "timestamp": "2026-04-03T12:00:00.000Z"
}
```

## 1. 健康检查

### GET `/health`

返回后端服务运行状态。

## 2. 登录与当前用户

### POST `/auth/login`

请求体：

```json
{
  "username": "admin",
  "password": "123456"
}
```

响应示例：

```json
{
  "code": 0,
  "message": "Login successful",
  "data": {
    "token": "jwt-token",
    "user": {
      "id": 1,
      "username": "admin",
      "role": "admin",
      "nickname": "系统管理员",
      "status": 1,
      "createdAt": "2026-04-03 10:00:00",
      "updatedAt": "2026-04-03 10:00:00"
    }
  },
  "timestamp": "2026-04-03T12:00:00.000Z"
}
```

### GET `/auth/profile`

返回当前登录用户信息。

## 3. 用户管理

### GET `/users`

查询参数：`keyword`、`role`、`status`

### GET `/users/:id`

路径参数：`id`

### POST `/users`

请求体：

```json
{
  "username": "user01",
  "password": "123456",
  "role": "user",
  "nickname": "值班员A",
  "status": 1
}
```

### PUT `/users/:id`

路径参数：`id`  
请求体字段与新增一致，均为可选。

### DELETE `/users/:id`

路径参数：`id`

## 4. Dashboard

### GET `/dashboard/summary`

返回鸟舍首页汇总卡片、当前值、最近告警和统计数据。

## 5. 设备管理

### GET `/devices`

查询参数：`keyword`、`deviceType`、`birdhouseNo`、`status`

### GET `/devices/:deviceId`

路径参数：`deviceId`

### POST `/devices`

请求体：

```json
{
  "device_id": 21,
  "device_name": "鸟舍3温度传感器",
  "device_type": "temperature_sensor",
  "birdhouse_no": 3,
  "status": "offline",
  "last_value": null,
  "unit": "℃",
  "last_time": null
}
```

### PUT `/devices/:deviceId`

路径参数：`deviceId`  
请求体字段与新增一致，均为可选。

### DELETE `/devices/:deviceId`

路径参数：`deviceId`

## 6. 设备最新状态

### GET `/devices/:deviceId/status/latest`

路径参数：`deviceId`

返回设备表里的最新运行状态，以及关联到的最新遥测记录。

## 7. 遥测历史

### GET `/devices/:deviceId/telemetry/history`

路径参数：`deviceId`  
查询参数：`metric_type`、`start_time`、`end_time`、`limit`

响应示例：

```json
{
  "code": 0,
  "message": "Telemetry history fetched successfully",
  "data": {
    "device": {
      "deviceId": 1,
      "deviceName": "鸟舍1温度传感器"
    },
    "items": [
      {
        "id": 1,
        "deviceId": 1,
        "metricType": "temperature",
        "value": 24.6,
        "unit": "℃",
        "recordTime": "2026-04-03 09:00:00",
        "createdAt": "2026-04-03 09:00:01"
      }
    ]
  },
  "timestamp": "2026-04-03T12:00:00.000Z"
}
```

## 8. 告警列表

### GET `/alarms`

查询参数：`birdhouseNo`、`level`、`status`、`alarmType`、`limit`

## 9. 控制日志与自动模式

### GET `/commands`

查询参数：`source`、`birdhouseNo`、`targetDeviceId`、`executeResult`、`limit`

### GET `/commands/logs`

与 `GET /commands` 相同，用于兼容控制日志入口。

### GET `/commands/auto-mode`

获取当前全局自动控制状态。

### POST `/commands/auto-mode`

请求体：

```json
{
  "enabled": true
}
```

## 10. 手动控制

### POST `/commands/manual`

请求体：

```json
{
  "target_device_id": 7,
  "control_command": "set_power",
  "command_payload": {
    "state": "on"
  }
}
```

响应示例：

```json
{
  "code": 0,
  "message": "Manual control executed successfully",
  "data": {
    "operator": {
      "id": 1,
      "username": "admin",
      "role": "admin"
    },
    "device": {
      "deviceId": 7,
      "deviceName": "鸟舍1FFU风扇",
      "lastValue": "on",
      "lastTime": "2026-04-03 12:00:00"
    },
    "log": {
      "id": 10,
      "targetDeviceId": 7,
      "birdhouseNo": 1,
      "source": "manual",
      "controlCommand": "set_power",
      "commandPayload": "{\"state\":\"on\"}",
      "executeResult": "success",
      "executedAt": "2026-04-03 12:00:00"
    }
  },
  "timestamp": "2026-04-03T12:00:00.000Z"
}
```

## 11. 阈值配置

### GET `/thresholds`

查询参数：`metricType`、`isEnabled`

管理员和普通用户均可查看。返回数据来自 MySQL `threshold_config` 表，规则引擎下一次收到 PT 遥测上报时会重新读取启用中的阈值。

### GET `/thresholds/:id`

路径参数：`id`

管理员和普通用户均可查看。

### PUT `/thresholds/:id`

路径参数：`id`

仅管理员可修改，普通用户会返回 `403 Forbidden`。修改成功后不需要重启后端。

请求体示例：

```json
{
  "turn_on_value": 42,
  "turn_off_value": 36,
  "action_on": "power_on",
  "action_off": "power_off",
  "is_enabled": 1,
  "remark": "调整后的风扇联动阈值"
}
```
