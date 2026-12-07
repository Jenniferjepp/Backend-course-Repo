import pool from './database.js'
import { getFilms, getFilm, getDirectors, searchFilms, addFilm } from './film.js'

const films = await getFilms()
console.log(`${films.length} films`)
for (const film of films) {
  console.log(`${film.year}  ${film.rating}  ${film.title} (${film.director})`)
}

console.log(await getFilm(1))
console.log(await getFilm(42))
console.log((await getDirectors()).map((director) => director.name))
console.log((await searchFilms('aw')).map((film) => film.title))

const id = await addFilm({ title: 'Barbie', year: 2023, rating: 6.8, director_id: 2 })
console.log(`Added film ${id}`)

await pool.end()
