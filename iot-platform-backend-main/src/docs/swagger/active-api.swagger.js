// 逐行中文学习注释：以下注释仅用于解释智能鸟舍管理系统代码，不改变业务逻辑。
/**
 * @swagger
 * tags:
 *   - name: System
 *     description: Service health endpoints
 *   - name: Auth
 *     description: Authentication endpoints
 *   - name: Dashboard
 *     description: Smart birdhouse dashboard endpoints
 *   - name: Devices
 *     description: Device management endpoints
 *   - name: Telemetry
 *     description: Device telemetry query endpoints
 *   - name: Commands
 *     description: Manual control and control log endpoints
 *   - name: Alarms
 *     description: Alarm query endpoints
 *   - name: Thresholds
 *     description: Auto-control threshold endpoints
 *   - name: Users
 *     description: User management endpoints
 */

/**
 * @swagger
 * /health:
 *   get:
 *     summary: Check backend health
 *     tags: [System]
 *     security: []
 *     responses:
 *       200:
 *         description: Backend health payload
 */

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Login with username and password
 *     tags: [Auth]
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [username, password]
 *             properties:
 *               username:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Login result with token and user profile
 */

/**
 * @swagger
 * /auth/profile:
 *   get:
 *     summary: Get current user profile
 *     tags: [Auth]
 *     responses:
 *       200:
 *         description: Current authenticated user
 */

/**
 * @swagger
 * /dashboard/summary:
 *   get:
 *     summary: Get dashboard summary cards and recent alarms
 *     tags: [Dashboard]
 *     responses:
 *       200:
 *         description: Dashboard summary payload
 */

/**
 * @swagger
 * /devices:
 *   get:
 *     summary: List devices
 *     tags: [Devices]
 *     parameters:
 *       - in: query
 *         name: keyword
 *         schema:
 *           type: string
 *       - in: query
 *         name: device_type
 *         schema:
 *           type: string
 *       - in: query
 *         name: birdhouse_no
 *         schema:
 *           type: integer
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Device list
 *   post:
 *     summary: Create a device
 *     tags: [Devices]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [device_id, device_name, device_type, birdhouse_no]
 *             properties:
 *               device_id:
 *                 type: integer
 *               device_name:
 *                 type: string
 *               device_type:
 *                 type: string
 *               birdhouse_no:
 *                 type: integer
 *               status:
 *                 type: string
 *     responses:
 *       201:
 *         description: Created device
 */

/**
 * @swagger
 * /devices/{deviceId}:
 *   get:
 *     summary: Get device detail by device_id
 *     tags: [Devices]
 *     parameters:
 *       - in: path
 *         name: deviceId
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Device detail
 *   put:
 *     summary: Update device by device_id
 *     tags: [Devices]
 *     parameters:
 *       - in: path
 *         name: deviceId
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: Updated device
 *   delete:
 *     summary: Delete device by device_id
 *     tags: [Devices]
 *     parameters:
 *       - in: path
 *         name: deviceId
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Device deleted
 */

/**
 * @swagger
 * /devices/{deviceId}/status/latest:
 *   get:
 *     summary: Get latest device status
 *     tags: [Devices]
 *     parameters:
 *       - in: path
 *         name: deviceId
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Latest device runtime status
 */

/**
 * @swagger
 * /devices/{deviceId}/telemetry/history:
 *   get:
 *     summary: Get device telemetry history
 *     tags: [Telemetry]
 *     parameters:
 *       - in: path
 *         name: deviceId
 *         required: true
 *         schema:
 *           type: integer
 *       - in: query
 *         name: metric_type
 *         schema:
 *           type: string
 *       - in: query
 *         name: start_time
 *         schema:
 *           type: string
 *           format: date-time
 *       - in: query
 *         name: end_time
 *         schema:
 *           type: string
 *           format: date-time
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Telemetry history list
 */

/**
 * @swagger
 * /commands:
 *   get:
 *     summary: List control logs
 *     tags: [Commands]
 *     responses:
 *       200:
 *         description: Control log list
 */

/**
 * @swagger
 * /commands/logs:
 *   get:
 *     summary: Alias for control log list
 *     tags: [Commands]
 *     responses:
 *       200:
 *         description: Control log list
 */

/**
 * @swagger
 * /commands/auto-mode:
 *   get:
 *     summary: Get global auto-control mode
 *     tags: [Commands]
 *     responses:
 *       200:
 *         description: Auto mode state
 *   post:
 *     summary: Update global auto-control mode
 *     tags: [Commands]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [enabled]
 *             properties:
 *               enabled:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Updated auto mode state
 */

/**
 * @swagger
 * /commands/manual:
 *   post:
 *     summary: Execute manual device control
 *     tags: [Commands]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [target_device_id, control_command]
 *             properties:
 *               target_device_id:
 *                 type: integer
 *               control_command:
 *                 type: string
 *               command_payload:
 *                 type: object
 *     responses:
 *       200:
 *         description: Manual control result
 */

/**
 * @swagger
 * /alarms:
 *   get:
 *     summary: List alarm records
 *     tags: [Alarms]
 *     parameters:
 *       - in: query
 *         name: birdhouse_no
 *         schema:
 *           type: integer
 *       - in: query
 *         name: level
 *         schema:
 *           type: string
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *       - in: query
 *         name: alarm_type
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Alarm list
 */

/**
 * @swagger
 * /thresholds:
 *   get:
 *     summary: List threshold rules
 *     tags: [Thresholds]
 *     parameters:
 *       - in: query
 *         name: metric_type
 *         schema:
 *           type: string
 *       - in: query
 *         name: is_enabled
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Threshold list
 */

/**
 * @swagger
 * /thresholds/{id}:
 *   get:
 *     summary: Get threshold rule detail
 *     tags: [Thresholds]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Threshold detail
 *   put:
 *     summary: Update threshold rule
 *     tags: [Thresholds]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: Updated threshold rule
 */

/**
 * @swagger
 * /users:
 *   get:
 *     summary: List users
 *     tags: [Users]
 *     parameters:
 *       - in: query
 *         name: keyword
 *         schema:
 *           type: string
 *       - in: query
 *         name: role
 *         schema:
 *           type: string
 *       - in: query
 *         name: status
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: User list
 *   post:
 *     summary: Create user
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [username, password]
 *             properties:
 *               username:
 *                 type: string
 *               password:
 *                 type: string
 *               role:
 *                 type: string
 *               nickname:
 *                 type: string
 *               status:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Created user
 */

/**
 * @swagger
 * /users/{id}:
 *   get:
 *     summary: Get user detail
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: User detail
 *   put:
 *     summary: Update user
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: Updated user
 *   delete:
 *     summary: Delete user
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Deleted user
 */

// 导出当前模块能力，供智能鸟舍其他文件复用。
module.exports = {}
