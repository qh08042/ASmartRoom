const WebSocket = require('ws')

const gatewayUrl = process.env.WS_URL || 'ws://127.0.0.1:3000/ws/device'
const deviceId = Number(process.env.DEVICE_ID || 6)
const gatewayId = Number(process.env.GATEWAY_ID || 1)
const intervalMs = Number(process.env.HEARTBEAT_MS || 5000)
let currentStatus = process.env.INITIAL_STATUS || 'on'

function buildStatusMessage() {
  return {
    msg_type: 'status',
    device_id: deviceId,
    gateway_id: gatewayId,
    timestamp: new Date().toISOString(),
    payload: {
      status: currentStatus
    }
  }
}

function applyCommand(message) {
  if (message.command === 'set_power') {
    currentStatus = message.payload?.state || currentStatus
    return
  }

  if (message.command === 'set_mode' || message.command === 'set_state') {
    currentStatus = message.payload?.mode || message.payload?.state || currentStatus
  }
}

const ws = new WebSocket(`${gatewayUrl}?device_id=${deviceId}`)

ws.on('open', () => {
  console.log(`[actuator] connected device=${deviceId}`)
  ws.send(JSON.stringify(buildStatusMessage()))

  setInterval(() => {
    if (ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify(buildStatusMessage()))
      console.log(`[actuator] status=${currentStatus}`)
    }
  }, intervalMs)
})

ws.on('message', (raw) => {
  let message

  try {
    message = JSON.parse(raw.toString())
  } catch (error) {
    console.log(`[gateway] ${raw.toString()}`)
    return
  }

  if (message.msg_type === 'command') {
    applyCommand(message)
    ws.send(JSON.stringify(buildStatusMessage()))
    console.log(`[actuator] command=${message.command} status=${currentStatus}`)
  }
})

ws.on('close', () => {
  console.log('[actuator] disconnected')
})

ws.on('error', (error) => {
  console.error(`[actuator] ${error.message}`)
})
