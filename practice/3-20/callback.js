import { readFile } from 'node:fs'

const path = new URL('films.json', import.meta.url)

console.log('1. Start reading')

readFile(path, 'utf8', (err, text) => {
  if (err) {
    console.error('Could not read the file:', err.message)
    return
  }
  const films = JSON.parse(text)
  console.log(`3. Read ${films.length} films`)
})

console.log('2. The program goes on')
