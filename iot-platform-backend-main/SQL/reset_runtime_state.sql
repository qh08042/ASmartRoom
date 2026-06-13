START TRANSACTION;

DELETE FROM `control_logs`;
DELETE FROM `alarms`;
DELETE FROM `telemetry_data`;

UPDATE `devices`
SET
  `status` = 'offline',
  `last_value` = NULL,
  `last_time` = NULL;

COMMIT;
