import express from 'express'
import { getTaskList, getTask } from '../model/todo.js'

const router = express.Router()

// The routes for /api/tasks go here

/** A whole number from the URL, or undefined when it is not one. */
function toId(value) {
  return /^\d+$/.test(value) ? Number(value) : undefined
}


router.get('/', (req, res) => {
    res.json(getTaskList())
})

router.get('/:id', (req, res) => {
    const id = toId(req.params.id) // Ta reda på vilket id klienten vill ha

    // Kontrollera om id:t är giltigt
    if (id === undefined) {
      return res.status(400).json({ error: 'The id must be a whole number' })
    }

    const task = getTask(id)
    if (task === undefined) {
      return res.status(404).json({ error: `Task ${id} not found` })
    }

    res.json(task)
})

export default router