import app from './app.js'
import { addTask } from './model/todo.js'

const port = process.env.PORT ?? 3000 //?? = returnerar 3000 om det vänsta värdet är null


// The list lives in memory and is empty when the server starts, so add a few tasks
addTask('Wash clothes')
addTask('Buy milk')
addTask('Call grandma')


// In Express 5 the function given to app.listen() gets an error if the server could not start, for example when the port is busy. Without the if the program would say "Server listening" even then.
app.listen(port, (error) => {
  if (error) {
    throw error
  }
  console.log(`server listening on http://localhost:${port}`)
})
