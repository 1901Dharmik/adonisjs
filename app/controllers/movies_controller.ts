import type { HttpContext } from '@adonisjs/core/http'
import Movie from '#models/movie'

import { createMovieValidator, updateMovieValidator } from '#validators/movie'

export default class MoviesController {
  // GET /movies
async index({}: HttpContext) {
  return await Movie.query().orderBy('created_at', 'asc')
}


  // GET /movies/:id
  async show({ params, response }: HttpContext) {
    const movie = await Movie.find(params.id)
    if (!movie) return response.notFound({ message: 'Movie not found' })
    return movie
  }

  // POST /movies
  async store({ request, response }: HttpContext) {
    const payload = await request.validateUsing(createMovieValidator)
    const movie = await Movie.create(payload)
    return response.created({ message: 'Movie created', data: movie })
  }

  // PUT /movies/:id
  async update({ params, request, response }: HttpContext) {
    const movie = await Movie.find(params.id)
    if (!movie) return response.notFound({ message: 'Movie not found' })

    const payload = await request.validateUsing(updateMovieValidator)
    movie.merge(payload)
    await movie.save()

    return { message: 'Movie updated', data: movie }
  }

  // PATCH /movies/:id
  async patch({ params, request, response }: HttpContext) {
    const movie = await Movie.find(params.id)
    if (!movie) return response.notFound({ message: 'Movie not found' })

    const payload = request.only(['title', 'genre', 'year', 'description'])
    movie.merge(payload)
    await movie.save()

    return { message: 'Movie partially updated', data: movie }
  }

  // DELETE /movies/:id
  async destroy({ params, response }: HttpContext) {
    const movie = await Movie.find(params.id)
    if (!movie) return response.notFound({ message: 'Movie not found' })

    await movie.delete()
    return response.ok({ message: 'Movie deleted' })
  }
}
