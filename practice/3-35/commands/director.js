import { BaseCommand } from '@dbwebb/tui'
import { getDirectors } from '../../3-30/film.js'

export class DirectorCommands extends BaseCommand {
  static descriptions = {
    list: 'list            All directors',
  }

  async list() {
    const directors = await getDirectors()
    let output = ''
    for (const director of directors) {
      output += `${director.id}  ${director.name}, ${director.country}\n`
    }
    return output.trimEnd()
  }
}
