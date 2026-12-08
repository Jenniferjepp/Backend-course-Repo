import { BaseCommand } from '@dbwebb/tui'
import { getFilms, getFilm, searchFilms, addFilm } from '../../3-30/film.js'

/** Turn a string from the command line into an id, or undefined if it is not a whole number. */
function toId(value) {
  return /^\d+$/.test(value ?? '') ? Number(value) : undefined
}

export class FilmCommands extends BaseCommand {
  static descriptions = {
    list: 'list            All films, with their director',
    show: 'show <id>       One film',
    search: 'search <text>   Films whose title contains the text',
    add: 'add ...         Add a film: <title> <year> <rating> <director_id>',
  }

  async list() {
    const films = await getFilms()
    let output = ''
    for (const film of films) {
      output += `${film.id}  ${film.year}  ${film.rating}  ${film.title} (${film.director})\n`
    }
    return output.trimEnd()
  }

  async show(value) {
    const id = toId(value)
    if (id === undefined) {
      return this.fail('Usage: film show <id>, where id is a whole number')
    }
    const film = await getFilm(id)
    if (!film) {
      return this.fail(`Film ${id} not found`)
    }
    return `${film.id}  ${film.title}, ${film.year}, rating ${film.rating}, director ${film.director_id}`
  }

  async search(text) {
    if (!text) {
      return this.fail('Usage: film search <text>')
    }
    const films = await searchFilms(text)
    if (films.length === 0) {
      return this.warn(`No film matches "${text}"`)
    }
    let output = ''
    for (const film of films) {
      output += `${film.id}  ${film.title}\n`
    }
    return output.trimEnd()
  }

  async add(title, year, rating, directorId) {
    if (!title || toId(directorId) === undefined) {
      return this.fail('Usage: film add <title> <year> <rating> <director_id>')
    }
    const id = await addFilm({
      title,
      year: Number(year),
      rating: Number(rating),
      director_id: Number(directorId),
    })
    return `Added film ${id}: ${title}`
  }
}
