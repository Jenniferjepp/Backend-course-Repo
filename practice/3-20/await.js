import { readFile } from 'node:fs/promises'

const path = new URL('films.json', import.meta.url)

console.log('1. Start reading')
let films = []
try {
  const text = await readFile(path, 'utf8')
  films = JSON.parse(text)
} catch (err) {
  console.error('Could not read the films:', err.message)
}
console.log(`2. Read ${films.length} films`)

for (const film of films) {
  console.log(`${film.year} ${film.title}`)
}
