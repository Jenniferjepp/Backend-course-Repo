import pool from './database.js'

/**
 * All films, with the name of their director, sorted by year.
 * @returns {Promise<object[]>}
 */
export async function getFilms() {
  const [rows] = await pool.query(`
    SELECT film.id, film.title, film.year, film.rating, director.name AS director
    FROM film
    JOIN director ON film.director_id = director.id
    ORDER BY film.year, film.title
  `)
  return rows
}

/**
 * The film with the id, or undefined if there is none.
 * @param {number} id
 * @returns {Promise<object|undefined>}
 */
export async function getFilm(id) {
  const [rows] = await pool.query('SELECT * FROM film WHERE id = ?', [id])
  return rows[0]
}

/**
 * All directors, sorted by name.
 * @returns {Promise<object[]>}
 */
export async function getDirectors() {
  const [rows] = await pool.query('SELECT * FROM director ORDER BY name')
  return rows
}

/**
 * The films whose title contains the text.
 * @param {string} text
 * @returns {Promise<object[]>}
 */
export async function searchFilms(text) {
  const pattern = `%${text}%`
  const [rows] = await pool.query('SELECT * FROM film WHERE title LIKE ? ORDER BY title', [pattern])
  return rows
}

/**
 * Add a film, and give its new id.
 * @param {object} film with title, year, rating and director_id
 * @returns {Promise<number>}
 */
export async function addFilm({ title, year, rating, director_id }) {
  const [result] = await pool.query(
    'INSERT INTO film (title, year, rating, director_id) VALUES (?, ?, ?, ?)',
    [title, year, rating, director_id]
  )
  return result.insertId
}
