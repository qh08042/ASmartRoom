

CREATE TABLE `users` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '主键ID',
  `username` VARCHAR(50) NOT NULL COMMENT '登录用户名',
  `password` VARCHAR(100) NOT NULL COMMENT '登录密码，演示阶段使用明文',
  `role` ENUM('admin', 'user') NOT NULL DEFAULT 'user' COMMENT '用户角色：admin/user',
  `nickname` VARCHAR(50) DEFAULT NULL COMMENT '昵称',
  `status` TINYINT(1) NOT NULL DEFAULT 1 COMMENT '状态：1启用，0禁用',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_users_username` (`username`),
  KEY `idx_users_role_status` (`role`, `status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='系统用户表';


CREATE TABLE `devices` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '主键ID',
  `device_id` INT UNSIGNED NOT NULL COMMENT 'Packet Tracer 设备ID',
  `device_name` VARCHAR(100) NOT NULL COMMENT '设备名称',
  `device_type` VARCHAR(50) NOT NULL COMMENT '设备类型',
  `birdhouse_no` TINYINT UNSIGNED NOT NULL COMMENT '鸟舍编号，1或2',
  `status` ENUM('online', 'offline') NOT NULL DEFAULT 'offline' COMMENT '设备在线状态',
  `last_value` VARCHAR(50) DEFAULT NULL COMMENT '最近一次值或状态',
  `unit` VARCHAR(20) DEFAULT NULL COMMENT '单位',
  `last_time` DATETIME DEFAULT NULL COMMENT '最近上报时间',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_devices_device_id` (`device_id`),
  KEY `idx_devices_birdhouse_no` (`birdhouse_no`),
  KEY `idx_devices_device_type` (`device_type`),
  KEY `idx_devices_status` (`status`),
  KEY `idx_devices_birdhouse_type` (`birdhouse_no`, `device_type`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='设备信息表';

CREATE TABLE `telemetry_data` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '主键ID',
  `device_id` INT UNSIGNED NOT NULL COMMENT '设备ID，对应 devices.device_id',
  `metric_type` VARCHAR(30) NOT NULL COMMENT '指标类型：temperature/humidity/particle',
  `value` DECIMAL(10, 2) NOT NULL COMMENT '遥测值',
  `unit` VARCHAR(20) DEFAULT NULL COMMENT '单位',
  `record_time` DATETIME NOT NULL COMMENT '数据采集时间',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '入库时间',
  PRIMARY KEY (`id`),
  KEY `idx_telemetry_device_time` (`device_id`, `record_time`),
  KEY `idx_telemetry_metric_time` (`metric_type`, `record_time`),
  CONSTRAINT `fk_telemetry_device`
    FOREIGN KEY (`device_id`) REFERENCES `devices` (`device_id`)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='设备遥测历史数据表';

CREATE TABLE `threshold_config` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '主键ID',
  `rule_code` VARCHAR(50) NOT NULL COMMENT '规则编码',
  `metric_type` VARCHAR(30) NOT NULL COMMENT '指标类型',
  `turn_on_value` DECIMAL(10, 2) NOT NULL COMMENT '开启阈值',
  `turn_off_value` DECIMAL(10, 2) NOT NULL COMMENT '关闭阈值',
  `target_device_type` VARCHAR(50) NOT NULL COMMENT '控制目标设备类型',
  `action_on` VARCHAR(50) NOT NULL COMMENT '开启动作',
  `action_off` VARCHAR(50) NOT NULL COMMENT '关闭动作',
  `is_enabled` TINYINT(1) NOT NULL DEFAULT 1 COMMENT '是否启用：1启用，0禁用',
  `remark` VARCHAR(255) DEFAULT NULL COMMENT '规则说明',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_threshold_rule_code` (`rule_code`),
  KEY `idx_threshold_metric_enabled` (`metric_type`, `is_enabled`),
  KEY `idx_threshold_target_device` (`target_device_type`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='自动控制阈值配置表';


CREATE TABLE `alarms` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '主键ID',
  `device_id` INT UNSIGNED DEFAULT NULL COMMENT '触发告警的设备ID',
  `birdhouse_no` TINYINT UNSIGNED NOT NULL COMMENT '鸟舍编号',
  `alarm_type` VARCHAR(50) NOT NULL COMMENT '告警类型',
  `current_value` DECIMAL(10, 2) NOT NULL COMMENT '当前值',
  `threshold_value` DECIMAL(10, 2) NOT NULL COMMENT '阈值',
  `level` ENUM('info', 'warning', 'critical') NOT NULL DEFAULT 'warning' COMMENT '告警级别',
  `suggested_action` VARCHAR(255) DEFAULT NULL COMMENT '建议动作',
  `status` ENUM('active', 'resolved') NOT NULL DEFAULT 'active' COMMENT '告警状态',
  `alarm_time` DATETIME NOT NULL COMMENT '告警时间',
  PRIMARY KEY (`id`),
  KEY `idx_alarms_alarm_time` (`alarm_time`),
  KEY `idx_alarms_type_level` (`alarm_type`, `level`),
  KEY `idx_alarms_status` (`status`),
  CONSTRAINT `fk_alarms_device`
    FOREIGN KEY (`device_id`) REFERENCES `devices` (`device_id`)
    ON UPDATE CASCADE ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='告警事件表';


CREATE TABLE `control_logs` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '主键ID',
  `target_device_id` INT UNSIGNED NOT NULL COMMENT '目标设备ID',
  `birdhouse_no` TINYINT UNSIGNED NOT NULL COMMENT '鸟舍编号',
  `source` ENUM('manual', 'auto', 'mqtt') NOT NULL COMMENT '控制来源',
  `control_command` VARCHAR(80) NOT NULL COMMENT '控制命令',
  `command_payload` VARCHAR(255) DEFAULT NULL COMMENT '控制参数',
  `execute_result` ENUM('success', 'failed', 'pending') NOT NULL DEFAULT 'success' COMMENT '执行结果',
  `executed_at` DATETIME NOT NULL COMMENT '执行时间',
  PRIMARY KEY (`id`),
  KEY `idx_control_logs_target_time` (`target_device_id`, `executed_at`),
  KEY `idx_control_logs_source_time` (`source`, `executed_at`),
  CONSTRAINT `fk_control_logs_device`
    FOREIGN KEY (`target_device_id`) REFERENCES `devices` (`device_id`)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='设备控制日志表';



INSERT INTO `users` (`username`, `password`, `role`, `nickname`, `status`) VALUES
('admin', '123456', 'admin', '管理员', 1),
('birduser', '123456', 'user', '普通用户', 1);


INSERT INTO `devices` (`device_id`, `device_name`, `device_type`, `birdhouse_no`, `status`, `last_value`, `unit`, `last_time`) VALUES
(1, '鸟舍1温度传感器', 'temperature_sensor', 1, 'offline', NULL, '℃', NULL),
(2, '鸟舍1湿度传感器', 'humidity_sensor', 1, 'offline', NULL, '%', NULL),
(3, '鸟舍1粒子传感器', 'particle_sensor', 1, 'offline', NULL, 'ug/m3', NULL),
(4, '鸟舍1空调', 'air_conditioner', 1, 'offline', NULL, NULL, NULL),
(5, '鸟舍1除湿器', 'dehumidifier', 1, 'offline', NULL, NULL, NULL),
(6, '鸟舍1加湿器', 'humidifier', 1, 'offline', NULL, NULL, NULL),
(7, '鸟舍1FFU风扇', 'fan', 1, 'offline', NULL, NULL, NULL);


INSERT INTO `devices` (`device_id`, `device_name`, `device_type`, `birdhouse_no`, `status`, `last_value`, `unit`, `last_time`) VALUES
(11, '鸟舍2温度传感器', 'temperature_sensor', 2, 'offline', NULL, '℃', NULL),
(12, '鸟舍2湿度传感器', 'humidity_sensor', 2, 'offline', NULL, '%', NULL),
(13, '鸟舍2粒子传感器', 'particle_sensor', 2, 'offline', NULL, 'ug/m3', NULL),
(14, '鸟舍2空调', 'air_conditioner', 2, 'offline', NULL, NULL, NULL),
(15, '鸟舍2除湿器', 'dehumidifier', 2, 'offline', NULL, NULL, NULL),
(16, '鸟舍2加湿器', 'humidifier', 2, 'offline', NULL, NULL, NULL),
(17, '鸟舍2FFU风扇', 'fan', 2, 'offline', NULL, NULL, NULL);

INSERT INTO `threshold_config`
(`rule_code`, `metric_type`, `turn_on_value`, `turn_off_value`, `target_device_type`, `action_on`, `action_off`, `is_enabled`, `remark`) VALUES
('PARTICLE_FAN', 'particle', 40.00, 35.00, 'fan', 'power_on', 'power_off', 1, '粒子浓度超限时控制FFU风扇'),
('TEMP_HEAT', 'temperature', 22.00, 25.00, 'air_conditioner', 'heat_on', 'heat_off', 1, '温度偏低时开启热空调'),
('TEMP_COOL', 'temperature', 28.00, 25.00, 'air_conditioner', 'cool_on', 'cool_off', 1, '温度偏高时开启冷空调'),
('HUMIDITY_HUMIDIFY', 'humidity', 40.00, 50.00, 'humidifier', 'power_on', 'power_off', 1, '湿度偏低时开启加湿器'),
('HUMIDITY_DEHUMIDIFY', 'humidity', 60.00, 50.00, 'dehumidifier', 'power_on', 'power_off', 1, '湿度偏高时开启除湿器');


ALTER TABLE `users`
ADD COLUMN `birdhouse_no` TINYINT UNSIGNED NULL COMMENT '绑定鸟舍编号，普通用户为1或2，管理员可为空'
AFTER `status`;

UPDATE `users` SET `birdhouse_no` = 1 WHERE `username` = 'birduser';
