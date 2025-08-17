import vine from '@vinejs/vine'

export const createMovieValidator = vine.compile(
  vine.object({
    title: vine.string(),
    genre: vine.string().optional(),
    year: vine.number().optional(),
    description: vine.string().optional(),
  })
)

export const updateMovieValidator = vine.compile(
  vine.object({
    title: vine.string().optional(),
    genre: vine.string().optional(),
    year: vine.number().optional(),
    description: vine.string().optional(),
  })
)
export const deleteMovieValidator = vine.compile(
  vine.object({
    id: vine.string().uuid(),
  })
)