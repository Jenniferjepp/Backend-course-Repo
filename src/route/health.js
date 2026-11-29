import express from 'express'
import os from 'node:os'

const router = express.Router()

function nodeInfo() {
  return {
    version: process.version,
    platform: process.platform,
    pid: process.pid,
  }
}

function toMb(bytes) {
  return Math.round(bytes / 1024 / 1024)
}

// answers with the memory the process uses, in megabytes (MB) as whole numbers
function memoryInfo() {
  const memory = process.memoryUsage()
  return {
    heapUsedMb: toMb(memory.heapUsed),
    heapTotalMb: toMb(memory.heapTotal),
    rssMb: toMb(memory.rss),
  }
}

function systemInfo() {
  return {
    hostname: os.hostname(),
    cpus: os.availableParallelism(),
    freeMemoryMb: toMb(os.freemem()),
    totalMemoryMb: toMb(os.totalmem()),
    loadAverage: os.loadavg(),
  }
}

router.get('/', (req, res) => {
  const health = {
    status: 'ok',
    time: new Date().toISOString(),
    uptime: Math.round(process.uptime()), //process.uptime() returns the seconds with decimals. The server restarts each time you save, so uptime starts again from 0.
  }

  if (req.query.details === 'true') {
    health.node = nodeInfo()
    health.memory = memoryInfo()
    health.system = systemInfo()
  }

  res.json(health)
})

router.get('/node', (req, res) => {
  res.json(nodeInfo())
})

router.get('/memory', (req, res) => {
  res.json(memoryInfo())
})

router.get('/system', (req, res) => {
  res.json(systemInfo())
})

// An unknown part gives 404
router.get('/:part', (req, res) => {
  res.status(404).json({ error: `Unknown part: ${req.params.part}` })
})

export default router
